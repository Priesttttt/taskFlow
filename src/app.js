import express from "express";
import authRoutes from "./Routes/auth.routes.js";
import taskRoutes from "./Routes/task.routes.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/auth', authRoutes);
app.use("/api/tasks", taskRoutes);

export default app;


