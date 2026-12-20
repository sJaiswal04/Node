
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

            //id generation
            const newId = data_coming.length>0? Math.max(...data_coming.map(task=>task.id))+1:1;

            // Create new task
            const newTask = {
                id: newId,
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
        console.log("\n");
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
    console.log("\n")
    showMenu();
}

async function completeTask() {
    rl.question("Enter the task number :" , async (input)=>{
        try{
            let data = await fs.readFile('task.json' ,'utf-8')
            let data_modelling = JSON.parse(data);

            // for (let index = 0; index < data_modelling.length; index++) {
            //     if(Number(input) == data_modelling[index].id){
            //         data_modelling[index].completed = true;
            //         found = true;
            //         break;
            //     }
            // }

            const task = data_modelling.find(
                (task)=> task.id === Number(input)
            );
            if(task){
                task.completed = true;
                await fs.writeFile('task.json', JSON.stringify(data_modelling, null, 2));
                console.log("Task marked as completed!");
            }
            else{
                console.log("Enter a valid task id")
            }
            
        }
        catch(err){
            console.log(err);
        }
        console.log("\n")
        showMenu();
    })
}


async function deleteTask() {
    rl.question("Enter the task id you want to delete :" , async (input)=>{
        try{
            const data = await fs.readFile('task.json' , 'utf-8')
            let data_coming = JSON.parse(data);

            const updateTasks = data_coming.filter((task)=>{
                return task.id !== Number(input);
            })

            await fs.writeFile('task.json', JSON.stringify(updateTasks, null, 2));
                console.log("updation of list is completed!");
        }
        catch(err){
            console.log(err);
        }

        showMenu();
    })
}

async function updateTask() {
    rl.question("Enter the task id to update it :" , async(input)=>{
        try{
            const data = await fs.readFile('task.json' , 'utf-8')
            let data_coming = JSON.parse(data);

            const updateId = data_coming.find((task)=>{
                return task.id === Number(input);
            })

            if (updateId) {
                rl.question("Enter the updated task: ", async (updatedInput) => {
                    try {
                        updateId.title = updatedInput;
                        await fs.writeFile(
                            'task.json',
                            JSON.stringify(data_coming, null, 2)
                        );
                        console.log("Task updated successfully!");
                    }
                    catch (err) {
                        console.log(err);
                    }
                    showMenu();
                });

                return;
            }
            else {
                console.log("Enter a valid ID");
            }
        }
        catch (err) {
            console.log(err);
        }

        showMenu();
    });
}


function showMenu() {
    console.log("===== TASK MANAGER ===== \n 1. Add Task \n 2. View Tasks \n 3. Compete Task \n 4. Delete Task \n 5. Update Task \n 6. Exit");

    rl.question("Enter your choice: ", (value) => {
        if (value == 1) {
            writeTasks();
        }
        else if (value == 2) {
            viewTasks();
        }
        else if (value == 3){
            completeTask();
        }
        else if( value == 4){
            deleteTask();
        }
        else if (value == 5){
            updateTask();
        }
        else if (value == 6) {
            rl.close();
        }
        else {
            console.log("Enter a valid choice");
            console.log("============================")
            showMenu();
        }
    });
}

showMenu();
