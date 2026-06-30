function primenum(a)
{
    for(let i = 2; i < a;i++)
    {
      if(a % i == 0) 
      {
            return a+"the num is prime not num .";
      }
    
    }
    return a+"prime num .";
}

let a = parseInt(prompt("enter any num :"));
console.log(a);

console.log(primenum(a));