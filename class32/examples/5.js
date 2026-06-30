const fetchdata = () => 
{
    return new Promise((resolve , reject) =>
    {
          setTimeout(()=>
        {
                 let success = false;
           if(success)
           {
               resolve('fetch data successfully .');
           }
           else
           {
                reject('error in fetching data .');
           } 
        } ,2000)
    });
}

fetchdata().then((res) =>
{
    console.log(res);
}).catch((error) =>
{
       console.log(error);
}).finally(() =>
{
      console.log('task completed .');
})