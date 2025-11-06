const fs = require('fs')

fs.writeFileSync('./test.txt', 'Helloworld this is a contact folder created,\n Kushagra: 1234129098\n Ankit: 9876543210')

console.log("1")

// console.log(fs.statSync('./test.txt'));
//asynchronous file read
fs.readFile('./test.txt', 'utf-8', (err, res) => {
    if(err) throw err;
    else console.log(res);
})

console.log("2")
