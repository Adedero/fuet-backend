import express from "express";
import errorHandler from "./middleware/error-handler";
import corsConfig from "./config/cors.config";
import path from "node:path";
import { generateRoutes } from "./lib/api/route-gen";
import parseRequestQuery from "./middleware/parse-request-query";
import { routeConfig } from "./config/routes.config";
import logger from "./middleware/logger";
import { toNodeHandler } from "better-auth/node";
import { auth } from "./lib/auth";

export const app = express();

async function main() {
  // Middleware
  app.use(corsConfig);

  // Better auth
  app.all("/api/auth/{*any}", toNodeHandler(auth));

  // Middleware contd.
  app.use(express.json());
  app.use(express.urlencoded({ extended: false }));
  app.use(express.static(path.resolve("public")));
  app.use(logger);

  /**
   * API Documentation
   */
  app.get("/docs", (req, res) => {
    const filePath = path.resolve("public/api.html");
    res.sendFile(filePath);
  });

  app.use(parseRequestQuery);
  await generateRoutes(app, routeConfig);
  app.use(errorHandler);
}

main();
