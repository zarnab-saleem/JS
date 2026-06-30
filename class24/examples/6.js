function performoperations(opeartion , a , b)
{
        return opeartion( a , b)
}

function add(a , b)
{
      return a + b;
}

function multiply(a , b)
{
      return a * b;
}

const res1 = performoperations(add, 3 , 5);
const res2 = performoperations(multiply, 3 , 5);

console.log(res1);
console.log(res2);