import { app } from "./app";
import { env } from "./config/env";

async function bootstrap() {
  try {
    await app.listen({
      port: env.PORT,
      host: "0.0.0.0",
    });

    console.log(`🚀 HTTP Server running on port ${env.PORT}`);
  } catch (error) {
    app.log.error(error);

    process.exit(1);
  }
}

bootstrap();
