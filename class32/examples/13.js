async function fetchuserdata(userid) 
{
    return new Promise((resolve , reject) =>
    {
             setTimeout(()=>
            {
                      const success = true;

                      if(success)
                      {
                            resolve(`data successfully fetched . ${userid}`)
                      }
                      else
                      {
                              reject('data failed to fetch .')
                      }
            } ,1500)
    })
}
async function fetchpostdata(postid) 
{
    return new Promise((resolve , reject) =>
    {
             setTimeout(()=>
            {
                      const success = false;

                      if(success)
                      {
                            resolve(`data successfully fetched . ${postid}`)
                      }
                      else
                      {
                              reject('data failed to fetch .')
                      }
            } ,1000)
    })
}


async function displaydata() {
      try
      {
             const userdata = await fetchuserdata(1);
             console.log(userdata);

             const postdata = await fetchpostdata(101);
             console.log(postdata);
      }
      catch(error)
      {
              console.error('error' , error);
      }
}

displaydata();