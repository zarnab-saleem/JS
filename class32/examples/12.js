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

fetchuserdata(1).then((result) =>
{
      console.log(result);
})
fetchpostdata(101).then((result) =>
{
      console.log(result);
})