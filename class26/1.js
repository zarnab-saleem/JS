let array = [];
let add = "";
for (let i = 0; i < 5; i++) {
    let num = parseInt(prompt("enter any num :"));
    array.push(num);
}
console.log(array);

function increament() 
{
    for(let i = 0; i < array.length;i++) 
    {           
           add = 1 + array[i];
           array[i] = add;
           add = "";
    }
    console.log(array , " after increment in books:")
}
function decrement() 
{
    for(let i = 0; i < array.length;i++) 
    {           
        add = "";
           add =  array[i] - 1;
           array[i] = add;
           add = "";
    }
        console.log(array , " after deccrement in books:")

}
function display()
{
      for(let i = 0; i < array.length;i++) 
    {           
           console.log(array[i]);
    }
}
increament();
decrement();
console.log("display all books : ");
display();