
const fs = require("fs/promises");

const tasks = [
    {
        id: 1,
        task: "Learn JavaScript",
        completed: false
    },
    {
        id: 2,
        task: "Learn Node.js",
        completed: false
    }
];

async function saveTasks() {
    try{
        await fs.writeFile('file.json' , JSON.stringify(tasks,null,2))}
    catch(err){
        console.log(err);
    }
}

async function readTasks() {
    try{
        const data = await fs.readFile('file.json' , 'utf-8')
        let data_coming = JSON.parse(data);
        console.log(data_coming)
    }
    catch(err){
        console.log(err);
    }   
}

async function addTasks(value) {
    try {
        const data = await fs.readFile('file.json' , 'utf-8')
        let data_coming = JSON.parse(data);
        data_coming.push(value);

        await fs.writeFile('file.json',JSON.stringify(data_coming,null,2));
    }catch(err){
        console.log(err);
    }
    
}
async function main() {
    await saveTasks();
    await readTasks();
    await addTasks({
        id: 3,
        task: "Learn Express.js",
        completed: false
    });
}

main();
