const allsettledpromise1 = Promise.resolve('all setteled 1 resolved ');
const allsettledpromise2 = new Promise((_, reject) =>
setTimeout( ()=>
reject('all setteled 2 rejected') , 1000));

Promise.allSettled([allsettledpromise1 , allsettledpromise2])
.then(result => console.log('all promises setteled' , result))
.catch(error=> console.log('error in settling promises:' , error))