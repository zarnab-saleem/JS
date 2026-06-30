let secA = [];
let secB = [];

for(let a = 0;a < 10;a++)
{
    if(a < 5)
    {
        let marks = parseInt(prompt("enter your marks "));
       secA.push(marks);
    }
    else
    {
                let marks = parseInt(prompt("enter your marks "));

       secB.push(marks);
    }
}

console.log(secA , "sec A ");
console.log(secB , "sec B ");