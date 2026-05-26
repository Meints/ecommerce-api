import Fastify from "fastify";
import helmet from "./shared/plugins/helmet";
import cors from "./shared/plugins/cors";
import rateLimit from "./shared/plugins/rate-limit";
import swagger from "./shared/plugins/swagger";
import jwt from "./shared/plugins/jwt";

import { errorHandler } from "./shared/errors/error-handler";

export const app = Fastify({
  logger: {
    transport: {
      target: "pino-pretty",
    },

    redact: {
      paths: [
        "req.headers.authorization",
        "req.body.password",
        "req.body.passwordHhash",
      ],

      censor: "[REDACTED]",
    },
  },

  trustProxy: true,

  bodyLimit: 1048576, // 1MB
});

await app.register(helmet);
await app.register(cors);
await app.register(rateLimit);
await app.register(swagger);
await app.register(jwt);

app.setErrorHandler(errorHandler);

app.get("/health", async () => {
  return {
    status: "ok",
  };
});
