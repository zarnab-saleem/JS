const double = (x) => x * 2;
const add = (x) => x + 5;
const square = (x) => x * x;

const processnumber = (...functions) => 
{
       let num = 2;
       for(let a = 0;a < functions.length;a++)
       {
             console.log(functions[a](num));
       }
}

processnumber(double,add,square);