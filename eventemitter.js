const EventEmitter=require('events');

const customEmitter=new EventEmitter();

//on - listen for an event
const name='Abhishek Pandey'
customEmitter.on('greet',(name)=>{
    console.log(`Hello, ${name}`);
});

//emit - emit an event

customEmitter.emit('greet',name);
