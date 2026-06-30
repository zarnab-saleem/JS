function combination(array1 ,array2 , size1 , size2 , size3)
{
        for(let i = 0;i < size1;i++)
        {
                 let num1 = parseInt(prompt("enter any num :"));
                 array1.push(num1);

        }
         for(let i = 0;i < size2;i++)
        {
                 let num1 = parseInt(prompt("enter any num :"));
                 array2.push(num1);

        }
             let newarray = array1.concat(array2);
             console.log("concatenate of both arrays :" ,newarray);

}
let array1 = [];
let array2 = [];
let s1 = parseInt(prompt("enter size of array1 :")
);
let s2 = parseInt(prompt("enter size of array2 :"));
size3 = s1 + s2;

combination(array1 , array2 , s1 , s2 , size3);