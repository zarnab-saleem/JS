let array = [];
for(let i = 0; i < 10;i++)
{
   let num  = parseInt(prompt("enter any num :"));
    array.push(num);
}
console.log(array);
let sum = 0;

for(let i = 0; i < array.length;i++)
{
         sum = sum + array[i];
}
let average = sum / 10;
console.log("average is :" , average);