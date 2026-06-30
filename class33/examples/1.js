localStorage.setItem('username' , 'zarnab');
localStorage.setItem('age' , 20);


let username = localStorage.getItem('usernam');
let age = parseInt(localStorage.getItem('age'));

console.log(username);
console.log(age);

localStorage.removeItem('age');

let a = localStorage.getItem('username');
let b = localStorage.getItem('age')

console.log(a);
console.log(b)