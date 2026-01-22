const os = require('os');
console.log('Operating System Info:');


//some properties of os module------------------->>>>>>>>>>>>>>>>>>>>>>>>>>>


const currentOs={
    userInfo:os.userInfo(),
    name:os.type(),
    release:os.release(),
    totalMem:os.totalmem(),
    freeMem:os.freemem(),
    uptime:os.uptime()
}
console.log(currentOs);
