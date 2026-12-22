const fs = require("fs");
const readline = require("readline");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter your name: ", (name) => {
    console.log("Hello " + name);
    fs.writeFile('student.txt' ,`My name is ${name}` , err =>{
    if(err){ 
        console.log("Failed to create read");
    }
    else {
        console.log("Successfully created the file")

        rl.question("Enter your marks also: ", (marks)=>{
            console.log("Marks"+marks);
            fs.appendFile('student.txt' ,`and i got ${marks} in maths` , err=>{
                if(err){
                    console.log("Failed to append");
                }
                else{
                    console.log("Appended Successfully");
                }
                 rl.close();
            })
        })
        
    }})

   
});

