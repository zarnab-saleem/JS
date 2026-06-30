age = prompt("enter any age:")

if(age <= 12 || age  > 0)
{
       console.log("you are chiled")
}
else if(age < 13 ||  age > 17)
    {
    console.log("you are teenager")
}

else if(age < 18 ||  age > 64)
    {
    console.log("you are adult")
}
else if(age < 65)
    {
    console.log("you are senior")
}
else{
    console.log("invalid input")
}