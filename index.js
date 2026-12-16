let fs = require("fs");

// let content = fs.readFileSync("a.txt","utf-8");
// console.log(content)

/*function write(err){
    if(err){
        console.log("Failed to create File")
    }
    else{
        console.log("Successfully created the file");
    }
}

function wr(err){
    if(err){
        console.log("Failed to append the File")
    }
    else{
        console.log("Successfully appended the file");
    }
}

fs.writeFile('student.txt' , "My name - Shubham Jaiswal , College Name - JUET" , err =>{
    if(err){ 
        console.log("Failed to create read");
    }
    else {
        console.log("Successfully created the file")

        fs.appendFile('student.txt' , "My Branch - CSE , Year - 4th Year" , err =>{ if(err) {
            console.log("Failed to append read");
        }
        else {
            console.log("Successfully appended the file")


            fs.readFile('student.txt', 'utf-8', (err, data) => {
                if (err) {
                    console.log("Failed to read");
                } else {
                    console.log("Successfully read the file");
                    console.log(data);
                }
            });

        }
    })
}
});

*/

function add (a,b){
    return a+b;
}


function sub (a,b){
    return a-b;
}

function div (a,b){
    return a/b;
}


function mult (a,b){
    return a*b;
}

function calculate( a, b, op){
    let answer = op(a,b)
    console.log(answer);
}


calculate(12,3,add);

