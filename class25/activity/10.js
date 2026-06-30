let array = [];
let count = 0;
function countchar(c) 
{
    array.push(c);
   
        for(let i = 0;i < c.length;i++)
        {
               
                count++;
        }
        console.log("total char is :" , count)
    }

let a = prompt("enter your name :");
console.log(a);


countchar(a);