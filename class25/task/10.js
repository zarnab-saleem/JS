function primenum(arr, s) {
    for (let a = 0; a < s; a++) {
        let c = parseInt(prompt("enter any num :"));
        console.log(c);
        arr.push(c);

    }


    for (let a = 0; a < arr.length; a++) 
    {
        for (let b = 2; b < arr[a]; b++) 
        {
            if (arr[a] % b !== 0) 
            {
                 console.log(" prim num ", arr[a]);
            }
        }
    }
   
}

let array = [];
let size = parseInt(prompt("entr any size of the array ."));
console.log(primenum(array, size));