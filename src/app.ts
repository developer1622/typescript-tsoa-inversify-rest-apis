import express, { Request as ExRequest, Response as ExResponse } from "express";
import "reflect-metadata";
import swaggerUi from "swagger-ui-express";
import { RegisterRoutes } from "../build/routes";

export const app = express();

// Use body parser to read sent json payloads
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// This serves the interactive documentation page
app.use("/docs", swaggerUi.serve, async (_req: ExRequest, res: ExResponse) => {
    return res.send(
        swaggerUi.generateHTML(await import("../build/swagger.json"))
    );
});

// This is the crucial part:
// It registers all the routes we defined in our Controller
RegisterRoutes(app);