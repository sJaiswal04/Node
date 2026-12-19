
const fs = require("fs/promises");
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

async function writeTasks() {
    rl.question('Enter your task: ', async (input) => {
        try {
            let data_coming = [];

            // Try reading the existing JSON file
            try {
                const data = await fs.readFile('task.json', 'utf-8');
                data_coming = JSON.parse(data);
            } 
            catch (err) {
                if (err.code !== 'ENOENT') {
                    throw err;
                }
                // If file doesn't exist, keep the empty array
            }

            // Create new task
            const newTask = {
                id: data_coming.length + 1,
                title: input,
                completed: false
            };

            // Add task to array
            data_coming.push(newTask);

            // Save updated array
            await fs.writeFile(
                'task.json',
                JSON.stringify(data_coming, null, 2)
            );

            console.log("Task added successfully!");

        } 
        catch (err) {
            console.log(err);
        }

        showMenu();
    });
}

async function viewTasks() {
    try {
        const data = await fs.readFile('task.json', 'utf-8');
        const data_coming = JSON.parse(data);

        data_coming.forEach((task) => {
            console.log(
                `${task.id}. ${task.title} - ${task.completed ? "Completed" : "Pending"}`
            );
        });
    } 
    catch (err) {
        if (err.code === 'ENOENT') {
            console.log("No tasks found!");
        } else {
            console.log(err);
        }
    }

    showMenu();
}

function showMenu() {
    console.log("===== TASK MANAGER ===== \n 1. Add Task \n 2. View Tasks \n 3. Exit");

    rl.question("Enter your choice: ", (value) => {
        if (value == 1) {
            writeTasks();
        }
        else if (value == 2) {
            viewTasks();
        }
        else if (value == 3) {
            rl.close();
        }
        else {
            console.log("Enter a valid choice");
            showMenu();
        }
    });
}

showMenu();
