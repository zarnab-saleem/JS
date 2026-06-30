function uniquenum(str) {
    let found = false
    for (let a = 0; a < str.length; a++) 
    {
        for(let b = a + 1; b < str.length; b++) 
        {
               if (str[a] !== str[b]) 
                {
                      console.log("the first uniqe elemnt is :" , str[a]);
                         found = true;
                }
              else{
                break;
              }
        }

    }
}

let string = prompt("enter any word :");      
uniquenum(string);