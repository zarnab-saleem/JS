let a = prompt("enter num of rows limit ");
let b = prompt("enter num cols limits:")
let c = 1;
for(let i = 0; i < b;i++)
{
         num = " ";
       for(let z = 1;z <= a;z++)
       {
        num = num + c + "\t";
             c++
       }
       console.log(num , " ") 
}