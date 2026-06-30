function input() 
{
    let input = parseInt(prompt("enter any number of table :"));
    console.log(input);
    return input;
}
function table(a) 
{
    for (let i = 0; i < 10; i++) {
        console.log(a, "X", i, "=", a * i)
    }
}
let tablename = input();

console.log(table(tablename));