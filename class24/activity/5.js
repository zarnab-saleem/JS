import {add ,subtract, multiply,division} from './export5.js';

let a = parseInt(prompt("enter  num :"));
let b = parseInt(prompt("enter  num :"));

let result1 = add(a , b);
console.log(result1);

let result2 = subtract(a , b);
console.log(result2);

let result3 = multiply(a , b);
console.log(result3);

let result4 = division(a , b);
console.log(result4);