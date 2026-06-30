let sum = 0;
let i = 1;
while(i < 100)
{
    let b = prompt("enter num")
    if(b < 0)
    {
        break;
    }
      console.log(b)
      sum = sum + b;
      i++;
}
console.log(sum);