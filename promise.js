// function setTimeoutPromisified(ms){
//     return new Promise(resolve=> setTimeout(resolve,ms));
// }


// let p = setTimeoutPromisified(3000);
// console.log(p);

const fs = require("fs");

function main(){
    console.log("Done hai main bhi");
}

function writeFileContent(fileName, fileContent){
    return new Promise((resolve,reject)=>{
        fs.writeFile(fileName,fileContent , err =>{
            if(err){
                reject(err);
            }
            else{
                resolve("File written successfuly");
            }
        })
    })
}

writeFileContent('promise.txt' , "Successfully done hai bhai").then((message)=>{
    console.log(message);
}).catch((err)=>{
    console.log(err);
})