let array = []
    ;
let i = 0;
let newarray = [];
for (let a = 0; a < 5; a++) {
    let marks = parseInt(prompt("enter your marks "));
    array.push(marks);
}
console.log(array);

function asending() 
{
    for (let a = 0; a < array.length; a++) 
        {
        for (let b = a + 1;b < array.length;b++) 
        {
            if (array[a] > array[b]) 
            {
                i = array[a];
                array[a] = array[b];
               array[b] = i;
            }
        }
    }
                    console.log("asending Array: ", array);

}
function desending() 
{
        for (let a = 0; a < array.length; a++) 
        {
        for (let b = a + 1; b < array.length; b++) 
        {
            if (array[a] < array[b]) 
            {
                i = array[a];
                array[a] = array[b];
                array[b] = i;
            }
        }
    }
                    console.log("desending Array: ", array);

}

function menu() {

    let a = "";
    console.log("Press 1 to sort arry for asending order .");
    console.log("Press 2 to sort arry for desending order .");
    console.log("Press 0 to exit program .");

    while (a !== 0) {
         a = parseInt(prompt("enter any num : , Press 1 to sort arry for asending order . , Press 2 to sort arry for desending order . , Press 0 to exit program ."));
        if (a === 1) {
            asending();
        }
        else if
            (a === 2) {
            desending();
        }
        else if (a === 0) {
            break;
        }
        else {
            console.log("invalid input . ")
        }
    }
}
menu();