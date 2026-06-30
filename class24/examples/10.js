function performoperations(operation, x, y)
{
      return operation(x, y);
}
function add(x, y)
{
    return x + y;
}
function multiply(x, y)
{
     return x * y;
}
let result1 = performoperations(add , 5, 3)
let result2 = performoperations(multiply , 4, 2)
console.log(result1);
console.log(result2);