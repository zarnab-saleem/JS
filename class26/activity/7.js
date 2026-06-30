let newarray = [];
function newarrayeven(array, size) 
{
    for (let i = 0; i < size; i++)
    {
           if(array[i] %2 === 0)
           {
                newarray.push(array[i]);
           }
    }
    console.log(newarray, "total even num is in new array :");
}

let s = parseInt(prompt("enter any size "));
let arr = [];
for (let i = 0; i < s; i++) {
    let num = parseInt(prompt("enter any num : "));
    arr.push(num);
}
console.log(arr);
newarrayeven(arr, s);
