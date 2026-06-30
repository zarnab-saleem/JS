function fabonacci(num) 
{
    let a = 0;
    let b = 1;
    let z = 2;
    console.log(a , b , z);
    while(z < num)
    {
        let res = (z + b);
        console.log(res);
        b = z;
        z = res;
    }
}
let num = parseInt(prompt("enter nany num :"));
console.log(num);
fabonacci(num);

