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
      if(array[i] > 0)
      {
        console.log("pos num is" , array[i])
      }
}

for(let i = 0; i < array.length;i++)
{
      if(array[i] < 0)
      {
        console.log("neg num is" , array[i])
      }
}

for(let i = 0; i < array.length;i++)
{
      if(array[i] == 0)
      {
        console.log("num is zero" , array[i])
      }
}