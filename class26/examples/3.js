let array = [1,2,3,4,5];
console.log(array);

let firstelement = array.find(function(num)
{
     return num % 2 === 0;
}
);
console.log(firstelement);