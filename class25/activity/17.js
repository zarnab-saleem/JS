
function arrayreverse(array ,size)
{
        for(let a = 0;a < size;a++)
        {
            let num = parseInt(prompt("enter any num :"));
            array.push(num);     
        }
           for(let a = array.length;a >= 0;a--)
        {
                console.log(array[a]);        
        }
}
let array = [];
let s = 3;
arrayreverse(array , s);