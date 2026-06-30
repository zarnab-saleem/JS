fetch('')
    .then(response => 
    {
        if (!response.ok) 
        {
                  throw Error('network response was not ok');
        }
        return response.json();
    }
    ).then(data =>
    {
             console.log(data);
    }
    ).catch(error =>
    { 
              console.log('there was a problem with the fetch data ', error)
    }
    );