const fs = require("fs");
const { exit } = require("process");
const readline = require("readline");
const rl = readline.createInterface({
    input:process.stdin,
    output:process.stdout
});
let tasks = {
    "id":"",
    "title":"",
    "completed":""
}

async function writeTasks() {
        rl.question('Enter your task:',async (input)=>{
            try{
                // reading the existing json
                const data = await fs.readFile('task.json','utf-8')

                //converting it into js value
                let data_coming = JSON.parse(data);

                //pushing the data
                data_coming.push(input);

                await fs.writeFile('task.json',JSON.stringify(data_coming,null,2))
            }
            catch(err){
                console.log(err);
            }
        })
    }   


async function viewTasks() {
    try{
        const data = await fs.readFile('task.json','utf-8')
        let data_coming = JSON.parse(data);
        console.log(data_coming);
    }
    catch(err){
        console.log(err);
    }
}



function showMenu() {
    console.log("===== TASK MANAGER ===== \n 1. Add Task \n 2. View Tasks \n 3. Exit");

    rl.question("Enter your choice: ", (value) => {
        if(value == 1){
            writeTasks();
        }
        else if( value == 2){
            viewTasks();
        }
        else if( value == 3){
            rl.close();
        }
        else{
            console.log("Enter a valid choice");
            showMenu();
        }
        
    });
}
showMenu();