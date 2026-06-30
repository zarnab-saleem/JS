const promis1 = Promise.resolve('promise 1 resolved');
const promis2 = new Promise((_, reject) =>
{
       setTimeout(() =>
    {
            reject('promise 2 rejected')
    } , 1000);
})
Promise.all([promis1 , promis2])
.then(result => console.log('all promises resolved:') , result)
.catch(error => ('at least one promise rejected .'),error
);