let num1 = 0;
let sum = 0;
let num = parseInt(prompt("enter any number :"));     
while(num > 0)
{
    while(num /= 10)
    {
            num1++;  
          
            sum = sum + num1;  
    }
}
 console.log(sum, "total num are in :" , num)