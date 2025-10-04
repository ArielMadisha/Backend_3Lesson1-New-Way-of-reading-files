// console.log("START")

// setTimeout(() => {
//     console.log("Inside of set time out...gonna take 2 whole seconds")
// }, 2000)

// console.log("END")

// File System - A module through which you can handle files


// 1-Importing using the latest Javascript(ES)
    // Import {} from "something"

// 2-IN Node.js we prefer the old js as demostrated below

const fs = require('fs');

// fs.readFile("sample.txt", 'utf-8', (err, data) =>{
//     if(err){
//         console.error("Error reading file: ", err)
//     }
//     else {
//         console.log("FIle contains: ", data)
//     }
// })


// 3 This is the new way of reading files

try{
    const data = fs.readFileSync("sample.txt", 'utf8')
    console.log(data)
}
catch (err){
    console.log(err)
}


