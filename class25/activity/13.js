function sum(array , size)
{
                let s = 0;
        for(let a = 0;a < size;a++)
        {

               let b = parseInt(prompt("enter any num :"));
               array.push(b);
               s = s + array[a];
        }
            return s;
}

let array = [];
let size = parseInt(prompt("enter any size of the array :"));
console.log("the sum of total lelemnt of array " , sum(array , size));