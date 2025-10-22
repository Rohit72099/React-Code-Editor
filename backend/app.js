import express from "express";
import cors from "cors";
import morgan from "morgan";
import bodyParser from "body-parser";
import projectRoutes from "./routes/projectRoutes.js";
import fileRoutes from "./routes/fileRoutes.js";
import { errorHandler, notFound } from "./middleware/errorMiddleware.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(morgan("dev"));

// Routes
app.use("/api/projects", projectRoutes);
app.use("/api/files", fileRoutes);

// Error handling
app.use(notFound);
app.use(errorHandler);

export default app;
