import express from "express";
import taskRoutes from "./routes/taskRoutes.js";
import logger from "../task_management_api/middleware/loggers.js";

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(logger);

// Routes
app.get("/", (req, res) => {
    res.send("Task Management API is running");
});

app.use("/api/tasks", taskRoutes);

// Unknown routes
app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});

// Global error handler
app.use((err, req, res, next) => {
    console.error(err.message);

    res.status(err.status || 500).json({
        message: err.status === 400
            ? "Invalid JSON request body"
            : "Internal server error"
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});