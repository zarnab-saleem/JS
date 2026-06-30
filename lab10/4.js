
function findfirstlastdigit(num) 
{
      let fd = num;
      while (num >= 10) 
      {
            num = num / 10;
      }
     
            console.log("first digit::", num);
             num = fd;
             num = num % 10;
            console.log("last digit :", num);
}

let num = parseInt(prompt("enter any num::"));
console.log(num);
console.log(findfirstlastdigit(num));
