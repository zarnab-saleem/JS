const anypromise1 = new Promise(resolve => setTimeout(()=> resolve('any 1 wins')));
const anypromise2 = new Promise(resolve => setTimeout(()=> resolve('any 1 wins')));

Promise.any([anypromise1 , anypromise2])
.then(result => console.log('any promise resolved' , result))
.catch(error => console.error('all promises rejected' , error));
