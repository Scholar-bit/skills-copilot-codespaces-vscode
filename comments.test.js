const { test, describe, after } = require("node:test");
const assert = require("node:assert/strict");
const http = require("http");
const { createServer, parseRequestBody, ServerError } = require("./comments");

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
});
