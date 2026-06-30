function replace(specificelement, wr, arrays) 
{
    let newstr;
    let c = prompt("enter any string :");


    for (let i = 0; i < c.length; i++) 
    {

        arrays.push(c[i]);
    }
    console.log("before replacement str :", arrays);

    for (let a = 0; a < arrays.length; a++) 
    {
        if (arrays[a] === specificelement) 
        {
            arrays[a] = wr;
        }
    }
    console.log( "the specific element replace successfully ." , arrays)
}

let array = [];

let sp = prompt("enter specific element");
let withreplace = prompt("enter any char which replace with specific num :")
replace(sp, withreplace, array);         
