import express from "express";
import cors from "cors";
import tasksRouter from "./routes/tasks";

// ساخت اپلیکیشن Express (بدون listen) تا هم سرور و هم تست‌ها از آن استفاده کنند
export const app = express();

// میدلورها
app.use(cors());
app.use(express.json());

// Health check
app.get("/health", (_req, res) => {
    res.json({ ok: true, timestamp: new Date().toISOString() });
});

// روت‌ها
app.use("/api/tasks", tasksRouter);

// 404
app.use((_req, res) => {
    res.status(404).json({ message: "مسیر پیدا نشد" });
});

export default app;
