function square()
{
       return function(a)
       {
             let r =  a * a;
              return r;
       }
}


let a = parseInt(prompt(" enter any num : "));
console.log(a);

let res = square();
console.log(  " result is :", res(a));
