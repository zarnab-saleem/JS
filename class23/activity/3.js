let power = parseInt(prompt("enter power of the number:"));
console.log(power);
let base = parseInt(prompt("enter power of the number:"));
console.log(base);

let result = 0;

function raiseTopower()
{
    for(let a = 0; a < power;a++)
    {
             result = base * a;
    }
      return result;
}
console.log(raiseTopower());