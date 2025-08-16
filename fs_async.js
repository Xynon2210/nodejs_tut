const { readFile, writeFile } = require('fs')


console.log('start')
readFile('./content/first.txt','utf8', (err,result) => {
    if(err) {
        console.log(err)
        return
    }
    const first = result
    readFile('./content/second.txt', 'utf8',(err, result) => {
        if(err) {
            console.log(err)
            return
        }
        const second = result
        writeFile(
            './content/result.txt',
            `Here is the result (async):\n${first}\n${second}\n`,
            (err, result) => {
                if(err) {
                    console.log(err)
                    return
                }
                console.log('done with this task(async)')
            }
        )
    })
})  

console.log('moving on to another task!')