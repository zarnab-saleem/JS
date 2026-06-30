let array = [];
for(let i = 0; i < 10;i++)
{
   let num  = prompt("enter any num :");
    array.push(num);
}
console.log(array);
let sum = 0;

for(let i = 0; i < array.length;i++)
{
      sum =  i * 2 ;
}
console.log("total sum of squares of 10 num :",sum);