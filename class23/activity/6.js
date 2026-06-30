function multiplication() 
{
    let result = 1;
    for (let a = 1; a <= 6; a++) 
    {
        let num = parseInt(prompt("enter any num : "))
           result = result * a;
    }
    return result;
}
console.log(multiplication());