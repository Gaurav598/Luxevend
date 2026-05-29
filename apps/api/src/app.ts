import express from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";
import productRoutes from "./routes/products";
import aiRoutes from "./routes/ai";

dotenv.config();

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "ok", service: "LuxeVend API" });
});

app.use("/api/products", productRoutes);
app.use("/api/ai", aiRoutes);

export default app;
