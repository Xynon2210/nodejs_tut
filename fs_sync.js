const { readFileSync, writeFileSync } = require('fs')
console.log("start")
const first = readFileSync('./content/first.txt', 'utf8')
const second = readFileSync('./content/second.txt', 'utf8')

writeFileSync(
    './content/result.txt', 
    `Here is the result (sync): \n${first}\n${second}\n`,
    {flag: 'a'}
)

console.log('done with this task(sync)')
console.log('starting with the next task')