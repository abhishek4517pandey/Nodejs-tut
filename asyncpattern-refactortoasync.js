const { readFile,writeFile} = require('fs');
const util = require('util');
const readFilePromise = util.promisify(readFile);
const writeFilePromise = util.promisify(writeFile);
console.log('Starting async operation...');
const start= async () => {
    try {
        const data = await readFilePromise('./content/first.txt', 'utf8');
        console.log(data);
    } catch (err) {
        console.log(err);
    }
};
start()

