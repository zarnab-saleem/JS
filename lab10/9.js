function mode(a, b, c, d, e) {
    let count = 0;
    let i = 0, j = 0, k = 0, l = 0, m = 0;
    if (a === b) { i++; } if (a === c) { i++; } if (a === d) { i++; } if (a === e) { i++; }
    if (b === a) { j++; } if (b === c) { j++; } if (b === d) { j++; } if (b === e) { j++; }
    if (c === a) { k++; } if (c === b) { k++; } if (c === d) { k++; } if (c === e) { k++; }
    if (d === a) { l++; } if (d === b) { l++; } if (d === c) { l++; } if (d === e) { l++; }
    if (e === a)  { m++;}  if(e === b)  { m++;} if (e === c)  { m++;}  if(e === d)  { m++;}


    
    if (i >= j && i >= k && i >= l && i >= m) {
        return "i is the mode ." + a;
    }
    else if (j >= i && j >= k && j >= l && j >= m) {
        return "j is the mode ." + b;
    }
    else if (k >= i && k >= j && k >= l && k >= m) {
        return "k is the mode ." + c;
    }
    else if (l >= i && l >= j && l >= k && l >= m) {
        return "l is the mode ." + d;
    }
    else {
        return "m is the mode ." + e;
    }
}


let a = parseInt(prompt("Enter 1st num:"));
let b = parseInt(prompt("Enter 2nd num:"));
let c = parseInt(prompt("Enter 3rd num:"));
let d = parseInt(prompt("Enter 4th num:"));
let e = parseInt(prompt("Enter 5th num:"));


console.log(a, b, c, d, e);
console.log(mode(a, b, c, d, e));