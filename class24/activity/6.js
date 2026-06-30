function double(a )
{
       let result = a * 2;
       return result;
}
function triple(a )
{
       let result = a * 3;
       return result;
}
function multiple3(a)
{
       let result = a * 3;
       return result;
}

let a = parseInt(prompt("enter any num:"));
console.log(a);


let finalresult = multiple3(triple(double(a)));
console.log("result of final multples :" , finalresult)