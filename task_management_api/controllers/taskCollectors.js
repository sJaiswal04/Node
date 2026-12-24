import fs from "fs/promises";

const filePath = new URL("../data/tasks.json", import.meta.url);

// Read tasks from JSON file
async function readTasks() {
    const data = await fs.readFile(filePath, "utf-8");
    return JSON.parse(data);
}

// Save tasks to JSON file
async function saveTasks(tasks) {
    await fs.writeFile(
        filePath,
        JSON.stringify(tasks, null, 2)
    );
}

// GET all tasks
export async function getTasks(req, res, next) {
    try {
        const tasks = await readTasks();

        res.status(200).json(tasks);
    } catch (error) {
        next(error);
    }
}

// GET a single task
export async function getTaskById(req, res, next) {
    try {
        const tasks = await readTasks();
        const id = Number(req.params.id);

        const task = tasks.find(task => task.id === id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json(task);
    } catch (error) {
        next(error);
    }
}

// POST a new task
export async function createTask(req, res, next) {
    try {
        const { title } = req.body || {};

        if (typeof title !== "string" || !title.trim()) {
            return res.status(400).json({
                message: "Valid title is required"
            });
        }

        const tasks = await readTasks();

        const newTask = {
            id: tasks.length
                ? Math.max(...tasks.map(task => task.id)) + 1
                : 1,
            title: title.trim(),
            completed: false
        };

        tasks.push(newTask);
        await saveTasks(tasks);

        res.status(201).json({
            message: "Task created successfully",
            task: newTask
        });
    } catch (error) {
        next(error);
    }
}

// PUT — update an existing task
export async function updateTask(req, res, next) {
    try {
        const tasks = await readTasks();
        const id = Number(req.params.id);

        const task = tasks.find(task => task.id === id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        const { title, completed } = req.body || {};

        if (
            (title !== undefined &&
                (typeof title !== "string" || !title.trim())) ||
            (completed !== undefined &&
                typeof completed !== "boolean") ||
            (title === undefined && completed === undefined)
        ) {
            return res.status(400).json({
                message: "Provide a valid title or completed status"
            });
        }

        if (title !== undefined) {
            task.title = title.trim();
        }

        if (completed !== undefined) {
            task.completed = completed;
        }

        await saveTasks(tasks);

        res.status(200).json({
            message: "Task updated successfully",
            task
        });
    } catch (error) {
        next(error);
    }
}

// DELETE a task
export async function deleteTask(req, res, next) {
    try {
        const tasks = await readTasks();
        const id = Number(req.params.id);

        const task = tasks.find(task => task.id === id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        const updatedTasks = tasks.filter(
            task => task.id !== id
        );

        await saveTasks(updatedTasks);

        res.status(200).json({
            message: "Task deleted successfully"
        });
    } catch (error) {
        next(error);
    }
}