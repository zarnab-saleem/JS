let array = [];

for(let i = 0; i < 5;i++)
{
    array.push(i);
}
console.log(array);
let sum =0;
for(let i = 0; i < array.length;i++)
{
    sum = sum + i;
}

console.log(sum ," total sum of arry elements");