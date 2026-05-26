import fp from "fastify-plugin";
import helmet from "@fastify/helmet";

export default fp(async (app) => {
  await app.register(helmet, {
    global: true,

    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        imgSrc: ["'self'", "data:", "https:"],
        scriptSrc: ["'self'"],
      },
    },
  });
});
