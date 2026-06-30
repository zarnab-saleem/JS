const racepromise1 = new Promise(resolve => setTimeout(() => {
resolve('promise 1 wins')    
}, 500));

const racepromise2 = new Promise(resolve => setTimeout(() => {
resolve('promise 2 wins')    
}, 500));

Promise.race([racepromise1 , racepromise2])
.then(result => console.log('winnwe:' , result) )
.catch(error => console.error('error in the winning promise:' , error));