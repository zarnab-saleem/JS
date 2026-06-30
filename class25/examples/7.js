let fruits = ['apple' , 'grapes' , 'mango'];

let data = fruits.map(function(value , index)
{
    console.log("index " , index , "value" , value)

            return index + "-" + value;
});

console.log(data)