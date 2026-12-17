const fs = require("fs");
const { exit } = require("process");
const readline = require("readline");
const rl = readline.createInterface({
    input:process.stdin,
    output:process.stdout
});


function showMenu() {
    console.log("===== TASK MANAGER ===== \n 1. Add Task \n 2. View Tasks \n 3. Exit");

    rl.question("Enter your choice: ", (value) => {

        if (value == 1) {
            rl.question('Enter your task:',(input)=>{
                fs.appendFile('task.txt',`${input}\n`,err=>{
                    if(err){
                        console.log("Error");
                    }
                    else{
                        console.log("Success");
                        showMenu();
                    }
                })
            })

            // Ask for task
            // Append task to file
            // Call showMenu() again

        }

        else if (value == 2) {
            fs.readFile('task.txt','utf-8',(err,data)=>{
                if(err){
                    console.log("Error");
                }
                else{
                    console.log(data);
                    showMenu();
                }
            })
        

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