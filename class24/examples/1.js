function square(num)
{
      num = num * num;
      console.log("inside the function: " + num);
}
let number = 10;
square(number);
console.log("outside the function :" + number);