async function fetchdata() 
{
    return new Promise((resolve , reject) =>
    {
             setTimeout(()=>
            {
                      const success = false;

                      if(success)
                      {
                            resolve('data successfully fetched .')
                      }
                      else
                      {
                              reject('data failed to fetch .')
                      }
            } ,2000)
    })
}

async function fetchdatahandler() 
{
         try
         {
                  const data = await fetchdata();
                  console.log('success' , data);
                  console.log('change ui ' ,);
         }
         catch (error)
         {
                console.error('error' , error);
                console.log('change ui.')
         }
}

fetchdatahandler();