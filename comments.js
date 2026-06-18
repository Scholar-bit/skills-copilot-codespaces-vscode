/**
 * Skills exercise: Create web server with proper error handling.
 * Demonstrates HTTP error handling, graceful shutdown, and request validation.
 */

const http = require("http");

class ServerError extends Error {
  constructor(message, { statusCode = 500, cause, code } = {}) {
    super(message);
    this.name = "ServerError";
    this.statusCode = statusCode;
    this.code = code;
    this.cause = cause;
  }
}

/**
 * Parses JSON request body with size limits and error handling.
 * @param {http.IncomingMessage} req
 * @param {{ maxSize?: number }} options
 * @returns {Promise<object>}
 */
function parseRequestBody(req, { maxSize = 1024 * 1024 } = {}) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let totalSize = 0;

    req.on("data", (chunk) => {
      totalSize += chunk.length;
      if (totalSize > maxSize) {
        req.destroy();
        reject(
          new ServerError("Request body too large", {
            statusCode: 413,
            code: "BODY_TOO_LARGE",
          })
        );
        return;
      }
      chunks.push(chunk);
    });

    req.on("error", (err) => {
      reject(
        new ServerError("Failed to read request body", {
          statusCode: 400,
          cause: err,
          code: "READ_ERROR",
        })
      );
    });

    req.on("end", () => {
      const raw = Buffer.concat(chunks).toString("utf-8");
      if (!raw) {
        resolve(null);
        return;
      }
      try {
        resolve(JSON.parse(raw));
      } catch (err) {
        reject(
          new ServerError("Invalid JSON in request body", {
            statusCode: 400,
            cause: err,
            code: "INVALID_JSON",
          })
        );
      }
    });
  });
}

/**
 * Sends a structured error response.
 * @param {http.ServerResponse} res
 * @param {ServerError|Error} error
 */
function sendErrorResponse(res, error) {
  const statusCode = error.statusCode || 500;
  const body = JSON.stringify({
    error: {
      message: error.message,
      code: error.code || "INTERNAL_ERROR",
    },
  });

  res.writeHead(statusCode, { "Content-Type": "application/json" });
  res.end(body);
}

/**
 * Request handler with centralized error handling.
 * @param {http.IncomingMessage} req
 * @param {http.ServerResponse} res
 */
async function handleRequest(req, res) {
  try {
    if (req.method === "POST") {
      const body = await parseRequestBody(req);
      if (!body) {
        throw new ServerError("Request body is required", {
          statusCode: 400,
          code: "EMPTY_BODY",
        });
      }
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ success: true, received: body }));
    } else if (req.method === "GET") {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ status: "healthy", uptime: process.uptime() }));
    } else {
      throw new ServerError(`Method ${req.method} not allowed`, {
        statusCode: 405,
        code: "METHOD_NOT_ALLOWED",
      });
    }
  } catch (error) {
    if (error instanceof ServerError) {
      sendErrorResponse(res, error);
    } else {
      console.error("Unhandled error in request handler:", error);
      sendErrorResponse(
        res,
        new ServerError("Internal server error", {
          statusCode: 500,
          cause: error,
          code: "UNHANDLED_ERROR",
        })
      );
    }
  }
}

/**
 * Creates and starts the HTTP server with proper error handling and graceful shutdown.
 * @param {{ port?: number, host?: string }} options
 * @returns {Promise<http.Server>}
 */
function createServer({ port = 3000, host = "127.0.0.1" } = {}) {
  return new Promise((resolve, reject) => {
    const server = http.createServer(handleRequest);

    server.on("error", (err) => {
      if (err.code === "EADDRINUSE") {
        reject(
          new ServerError(`Port ${port} is already in use`, {
            cause: err,
            code: "PORT_IN_USE",
          })
        );
      } else {
        reject(
          new ServerError("Server failed to start", {
            cause: err,
            code: "START_FAILED",
          })
        );
      }
    });

    server.listen(port, host, () => {
      console.log(`Server listening on ${host}:${port}`);
      resolve(server);
    });

    function gracefulShutdown(signal) {
      console.log(`\nReceived ${signal}. Shutting down gracefully...`);
      server.close((err) => {
        if (err) {
          console.error("Error during shutdown:", err.message);
          process.exit(1);
        }
        console.log("Server closed successfully.");
        process.exit(0);
      });

      setTimeout(() => {
        console.error("Shutdown timed out. Forcing exit.");
        process.exit(1);
      }, 10000);
    }

    process.on("SIGTERM", () => gracefulShutdown("SIGTERM"));
    process.on("SIGINT", () => gracefulShutdown("SIGINT"));

    process.on("uncaughtException", (err) => {
      console.error("Uncaught exception:", err);
      gracefulShutdown("uncaughtException");
    });

    process.on("unhandledRejection", (reason) => {
      console.error("Unhandled promise rejection:", reason);
      gracefulShutdown("unhandledRejection");
    });
  });
}

// Start the server when run directly
if (require.main === module) {
  const port = parseInt(process.env.PORT, 10) || 3000;
  if (Number.isNaN(port) || port < 0 || port > 65535) {
    console.error(`Invalid port: ${process.env.PORT}`);
    process.exit(1);
  }
  createServer({ port }).catch((err) => {
    console.error("Failed to start server:", err.message);
    process.exit(1);
  });
}

module.exports = {
  createServer,
  handleRequest,
  parseRequestBody,
  sendErrorResponse,
  ServerError,
};
