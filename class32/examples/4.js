console.log('start');

const mypromise = new Promise((resolve , reject) =>
{
           success = false;
           for(let a = 0;a < 10;a++)
           {
                    success = true;
           }
           if(success)
           {
                  resolve('promis completed');
           }
           else
           {
                reject('promise rejected:');
           }
}
);

mypromise.then((result) =>
{
      console.log (result);
}).catch((error) =>
{
       console.log (error);
}).finally(() =>
{
    console.log('either way, welcome .');
});


console.log('end')