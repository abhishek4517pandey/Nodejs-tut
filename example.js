const { writeFileSync } = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'content', 'big.txt');

for (let i = 0; i < 100; i++) {
    writeFileSync(filePath, `hello world ${i}\n`, { flag: 'a' });
}

console.log('Done writing!');
