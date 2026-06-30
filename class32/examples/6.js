const resolverdpromise = Promise.resolve('Resolved value ');
const rejectedpromise = Promise.reject('Reason for rejection  ');

resolverdpromise.then(result => console.log('resolved' , result));
resolverdpromise.catch(error => console.log('resolved' , error));


rejectedpromise.then(result => console.log('resolved' , result));
rejectedpromise.catch(error => console.log('resolved' , error));

