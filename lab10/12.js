function factorial(num)
{
     let res =1;
       for(let a = num ;a >= 1;a--)
       {
            res = a * res;
            
       }
       return res;
}

let num = parseInt(prompt("enter any num "));
console.log(num);

console.log(factorial(num));