// console.log("File Handling in Node.js");
// const fs = require('fs');
// const path = require('path');
// const filePath = path.join(__dirname, 'test.txt');

// // Writing to a file
// fs.writeFile(filePath, 'Hello, Node.js File Handling!', (err) => {
//     if (err) throw err; 
//     console.log('File has been written successfully.');
//     // Reading from the file
//     fs.readFile(filePath, 'utf8', (err, data) => {
//         if (err) throw err; 
//         console.log('File content:', data);    
//         // Appending to the file
//         fs.appendFile(filePath, '\nAppended text.', (err) => {
//             if (err) throw err; 
//             console.log('Text has been appended successfully.');
//             // Reading the updated file
//             fs.readFile(filePath, 'utf8', (err, data) => {
//                 if (err) throw err; 
//                 console.log('Updated file content:', data); 
//                 // Deleting the file
//                 fs.unlink(filePath, (err) => {
//                     if (err) throw err; 
//                     console.log('File has been deleted successfully.');
//                 });
//             });
//         });
//     });
// });    

const math = require('./math.js')
const fs = require('fs')

console.log("Addition:", math.add(4, 7))
