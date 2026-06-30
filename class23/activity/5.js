let num1 = parseInt(prompt("enter any num :"));
console.log(num1);
let num2 = parseInt(prompt("enter any num :"));
console.log(num2);
let operator = prompt("enter any operator /,+,-,* :");
console.log(operator);
let result = 0;
    function divisionoperator()
    {
          result = num1 / num2;
           return result;
    }
    function plusoperator()
    {
          result = num1 + num2;
           return result;
    }
      
      function minusoperator()
    {
          result = num1 - num2;
           return result;
    }
      
      function multiplicationoperator()
    {
          result = num1 * num2;
           return result;
    }
    if(operator === "+")
    {
            console.log(plusoperator());
    }
     else if(operator === "-")
    {
            console.log(minusoperator());
    }
     else if(operator === "/")
    {
            console.log(divisionoperator());
    }
     else if(operator === "*")
    {
            console.log(multiplicationoperator());
    }
    else{
        console.log("invalid input .")
    }
     
