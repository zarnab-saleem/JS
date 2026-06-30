function palindrome(arr )
{
        let c = prompt("enetr any string : ")
        arr.push(c);
        let newstr = "";
        for (let a = c.length - 1; a >= 0;a--)
       {
               newstr =  newstr + c[a];
       }
       if(newstr === c)
       {
              console.log("Array is palindrome . " , );
       }
       else
       {
                console.log("Array is not palindrome . " , );
       }
       console.log(newstr);
              console.log(c);

}

let array =[];
palindrome(array);