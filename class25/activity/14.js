function largest(array , size)
{
        let s = 0;
        for(let a = 0;a < size;a++)
        {
               let b = parseInt(prompt("enter any num :"));
               array.push(b);
               if(s < array[a])
               {
                     s = array[a];
               }
        }
                console.log(s)      ;
}

let array = [];
let size = parseInt(prompt("enter any size of the array :"));
console.log("the sum of total lelemnt of array " , largest(array , size));