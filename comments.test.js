const { test, describe, after } = require("node:test");
const assert = require("node:assert/strict");
const http = require("http");
const { Readable } = require("stream");
const {
  createServer,
  handleRequest,
  parseRequestBody,
  sendErrorResponse,
  ServerError,
} = require("./comments");

function makeRequest(server, { method = "GET", path = "/", body = null } = {}) {
  return new Promise((resolve, reject) => {
    const addr = server.address();
    const options = {
      hostname: addr.address,
      port: addr.port,
      path,
      method,
      headers: { "Content-Type": "application/json" },
    };

    const req = http.request(options, (res) => {
      const chunks = [];
      res.on("data", (chunk) => chunks.push(chunk));
      res.on("end", () => {
        const data = Buffer.concat(chunks).toString();
        resolve({ statusCode: res.statusCode, body: data ? JSON.parse(data) : null });
      });
    });

    req.on("error", reject);

    if (body) {
      req.write(JSON.stringify(body));
    }
    req.end();
  });
}

describe("HTTP Server error handling", () => {
  let server;

  test("server starts successfully", async () => {
    server = await createServer({ port: 0 }); // random available port
    assert(server.listening);
  });

  test("GET / returns health status", async () => {
    const res = await makeRequest(server, { method: "GET" });
    assert.equal(res.statusCode, 200);
    assert.equal(res.body.status, "healthy");
  });

  test("POST / with valid JSON returns success", async () => {
    const res = await makeRequest(server, {
      method: "POST",
      body: { hello: "world" },
    });
    assert.equal(res.statusCode, 200);
    assert.equal(res.body.success, true);
  });

  test("POST / without body returns 400", async () => {
    const res = await makeRequest(server, { method: "POST" });
    assert.equal(res.statusCode, 400);
    assert.equal(res.body.error.code, "EMPTY_BODY");
  });

  test("unsupported method returns 405", async () => {
    const res = await makeRequest(server, { method: "DELETE" });
    assert.equal(res.statusCode, 405);
    assert.equal(res.body.error.code, "METHOD_NOT_ALLOWED");
  });

  after(() => {
    if (server) server.close();
  });
});

describe("ServerError", () => {
  test("includes statusCode and code", () => {
    const err = new ServerError("test", { statusCode: 404, code: "NOT_FOUND" });
    assert.equal(err.statusCode, 404);
    assert.equal(err.code, "NOT_FOUND");
    assert.equal(err.name, "ServerError");
  });

  test("defaults statusCode to 500", () => {
    const err = new ServerError("test");
    assert.equal(err.statusCode, 500);
  });

  test("stores cause when provided", () => {
    const cause = new Error("root cause");
    const err = new ServerError("wrapper", { cause });
    assert.equal(err.cause, cause);
  });
});

describe("parseRequestBody", () => {
  function createMockRequest(chunks, { destroy = false } = {}) {
    const readable = new Readable({ read() {} });
    // Push chunks asynchronously to simulate real request
    process.nextTick(() => {
      for (const chunk of chunks) {
        readable.push(typeof chunk === "string" ? Buffer.from(chunk) : chunk);
      }
      if (!destroy) {
        readable.push(null); // end stream
      }
    });
    readable.destroy = readable.destroy || (() => {});
    return readable;
  }

  test("rejects with BODY_TOO_LARGE when body exceeds maxSize", async () => {
    const largeChunk = Buffer.alloc(100, "x");
    const req = createMockRequest([largeChunk]);

    await assert.rejects(
      () => parseRequestBody(req, { maxSize: 50 }),
      (err) => {
        assert(err instanceof ServerError);
        assert.equal(err.statusCode, 413);
        assert.equal(err.code, "BODY_TOO_LARGE");
        return true;
      }
    );
  });

  test("rejects with READ_ERROR when request emits error", async () => {
    const readable = new Readable({ read() {} });
    process.nextTick(() => {
      readable.emit("error", new Error("connection reset"));
    });

    await assert.rejects(
      () => parseRequestBody(readable),
      (err) => {
        assert(err instanceof ServerError);
        assert.equal(err.statusCode, 400);
        assert.equal(err.code, "READ_ERROR");
        return true;
      }
    );
  });

  test("rejects with INVALID_JSON for malformed JSON body", async () => {
    const req = createMockRequest(["not valid json {"]);

    await assert.rejects(
      () => parseRequestBody(req),
      (err) => {
        assert(err instanceof ServerError);
        assert.equal(err.statusCode, 400);
        assert.equal(err.code, "INVALID_JSON");
        return true;
      }
    );
  });

  test("resolves null for empty body", async () => {
    const req = createMockRequest([]);
    const result = await parseRequestBody(req);
    assert.equal(result, null);
  });

  test("resolves parsed JSON for valid body", async () => {
    const req = createMockRequest(['{"key": "value"}']);
    const result = await parseRequestBody(req);
    assert.deepEqual(result, { key: "value" });
  });
});

describe("sendErrorResponse", () => {
  function createMockResponse() {
    let written = "";
    let headStatus = null;
    let headHeaders = null;
    return {
      writeHead(status, headers) {
        headStatus = status;
        headHeaders = headers;
      },
      end(body) {
        written = body;
      },
      getStatus: () => headStatus,
      getHeaders: () => headHeaders,
      getBody: () => written,
    };
  }

  test("sends error response with ServerError properties", () => {
    const res = createMockResponse();
    const err = new ServerError("not found", { statusCode: 404, code: "NOT_FOUND" });
    sendErrorResponse(res, err);

    assert.equal(res.getStatus(), 404);
    const body = JSON.parse(res.getBody());
    assert.equal(body.error.message, "not found");
    assert.equal(body.error.code, "NOT_FOUND");
  });

  test("defaults to 500 and INTERNAL_ERROR for plain Error", () => {
    const res = createMockResponse();
    const err = new Error("something broke");
    sendErrorResponse(res, err);

    assert.equal(res.getStatus(), 500);
    const body = JSON.parse(res.getBody());
    assert.equal(body.error.code, "INTERNAL_ERROR");
  });
});

describe("createServer — error paths", () => {
  test("rejects with PORT_IN_USE when port is occupied", async () => {
    // Start a server on a random port, then try to start another on the same port
    const first = await createServer({ port: 0 });
    const port = first.address().port;

    await assert.rejects(
      () => createServer({ port }),
      (err) => {
        assert(err instanceof ServerError);
        assert.equal(err.code, "PORT_IN_USE");
        assert(err.message.includes(String(port)));
        return true;
      }
    );

    first.close();
  });

  test("rejects with START_FAILED for non-EADDRINUSE server errors", async () => {
    // 192.0.2.1 (TEST-NET) is not assignable, triggering EADDRNOTAVAIL
    await assert.rejects(
      () => createServer({ port: 0, host: "192.0.2.1" }),
      (err) => {
        assert(err instanceof ServerError);
        assert.equal(err.code, "START_FAILED");
        return true;
      }
    );
  });
});

describe("handleRequest — edge cases", () => {
  test("catches non-ServerError and responds with 500 UNHANDLED_ERROR", async () => {
    // Simulate a GET request where res.end throws a plain TypeError
    // by first calling handleRequest with a crafted request/response pair
    // that triggers an unexpected error in the try block.
    const mockReq = { method: "GET" };

    let capturedStatus = null;
    let capturedBody = "";
    const callCount = { writeHead: 0, end: 0 };
    const mockRes = {
      writeHead(status) {
        callCount.writeHead++;
        capturedStatus = status;
        // On the first call (from the happy path), throw a plain Error
        // to simulate an unexpected failure. handleRequest will catch it
        // and call sendErrorResponse, which calls writeHead/end again.
        if (callCount.writeHead === 1) {
          throw new TypeError("unexpected internal failure");
        }
      },
      end(body) {
        callCount.end++;
        capturedBody = body;
      },
    };

    await handleRequest(mockReq, mockRes);
    assert.equal(capturedStatus, 500);
    const body = JSON.parse(capturedBody);
    assert.equal(body.error.code, "UNHANDLED_ERROR");
    assert.equal(body.error.message, "Internal server error");
  });

  test("handles unsupported methods via handleRequest directly", async () => {
    const mockReq = { method: "PATCH" };
    let capturedStatus = null;
    let capturedBody = "";
    const mockRes = {
      writeHead(status) { capturedStatus = status; },
      end(body) { capturedBody = body; },
    };

    await handleRequest(mockReq, mockRes);
    assert.equal(capturedStatus, 405);
    const body = JSON.parse(capturedBody);
    assert.equal(body.error.code, "METHOD_NOT_ALLOWED");
  });

  test("POST with valid body via handleRequest directly", async () => {
    const readable = new Readable({ read() {} });
    process.nextTick(() => {
      readable.push(Buffer.from('{"test": true}'));
      readable.push(null);
    });
    readable.method = "POST";

    let capturedStatus = null;
    let capturedBody = "";
    const mockRes = {
      writeHead(status) { capturedStatus = status; },
      end(body) { capturedBody = body; },
    };

    await handleRequest(readable, mockRes);
    assert.equal(capturedStatus, 200);
    const body = JSON.parse(capturedBody);
    assert.equal(body.success, true);
    assert.deepEqual(body.received, { test: true });
  });
});
