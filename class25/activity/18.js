function evenelements(array , size )
{
        for(let i = 0;i < size;i++)
        {
                 let num1 = parseInt(prompt("enter any num :"));
                 array.push(num1);
        }

        for(let i = 0;i < size;i++)
        {
                if(array[i] % 2 === 0)
                {
                         console.log(array[i]);
                }
        }
}
let array = [];
let s = parseInt(prompt("enter size of array1 :"));

evenelements(array , s);