function add(a)
{
        return a + 10;
}

function square(a)
{
       return a * a;
}

let a = parseInt(prompt("enter any num :"));
console.log(a);

let res = add(square(a));
console.log(res + " result is :");

