function sum(...variables) 
{
    let sum = 0;
    for (let b = 0; b < variables.length; b++) 
        {
        if (b > 3) 
        {
            console.log("try again .");
            break;
        }
        if(variables.length < 4) 
        {
            sum = sum + variables[b];
        }
    }
     return sum;
}
let a = parseInt(prompt("enter any num:"));
console.log(a);
let b = parseInt(prompt("enter any num:"));
console.log(b);
let c = parseInt(prompt("enter any num:"));
console.log(c);
let d = parseInt(prompt("enter any num:"));
console.log(d);

console.log(sum(a, b, c, d));