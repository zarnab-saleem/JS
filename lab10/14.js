function increment(a)
{
        return a + 1;
}

function double(a)
{
       return a * 2;
}

let a = parseInt(prompt("enter any num :"));
console.log(a);

let res = double(increment(a));
console.log(res);

