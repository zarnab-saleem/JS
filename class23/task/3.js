let year = parseInt(prompt("enter any year :"));
console.log(year);
function leapyear()
{
       if(year %4 == 0)
       {
             console.log("this year is leap year .")
       }
       else
       {
             console.log("this year is not leap year .")
       }
}
leapyear();