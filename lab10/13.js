function Reverse(b)
{
    let rev="";
       for(let a = b.length-1; a >= 0;a--)
       {
            rev = rev + b[a];
       }
       return rev;
}

function Upper(b) 
{
    return b.toUpperCase(); 
}

let b = prompt("enter any sen :");
console.log(Reverse(b));

let res = Reverse(b).toUpperCase(b);
console.log(res);