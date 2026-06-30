function elementappear(array , size , specificelemnt)
{
    let count = 0;
        for(let a = 0;a < size;a++)
        {
            let num = parseInt(prompt("enter any num :"));
            array.push(num);

                if(specificelemnt === array[a])
                {
                       count++;
                }
        }
        console.log("the specific elemnt appears in the arry ", count)
}
let array = [];
let s = 3;
let sp = parseInt(prompt("enter specific element"));
elementappear(array , s , sp)