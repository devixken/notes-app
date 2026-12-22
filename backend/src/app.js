import express from "express";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import { apiRouter } from "./routes/index.js";
import { notFound, errorHandler } from "./middleware/error-handler.js";

export function createApp() {
  const app = express();
  app.disable("x-powered-by");
  app.use(helmet());
  app.use(express.json({ limit: "50kb" }));
  app.use(cookieParser());
  app.use("/api", apiRouter);
  app.use(notFound);
  app.use(errorHandler);
  return app;
}
