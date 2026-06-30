let array = [];

function comparison(c, d) {
    array.push(c, d);
   
        if (array[0] === array[1]) {
            console.log("The both are same inputs .")
        }
        else {
            console.log("The both are not same inputs .")
        }
    }

let a = parseInt(prompt("enter any num "));
console.log(a);

let b = parseInt(prompt("enter any num "));
console.log(b);

comparison(a, b);