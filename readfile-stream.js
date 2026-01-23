const fs=require('fs');
const stream= fs.createReadStream('./content/big.txt');
stream.on('data',(result)=>{
    console.log(result);
})
stream.on('error',(err)=>{
    console.log(err);
})
// const http=require('http');