let array = [];
for(let i = 0; i < 10;i++)
{
   let num  = prompt("enter any num :");
    array.push(num);
}
console.log(array);
let sq = 0;

for(let i = 0; i < array.length;i++)
{
      sq =  i * 2;
      console.log("square of first num is  :",sq);
      sq = 0;
}
