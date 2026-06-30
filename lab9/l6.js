let name = prompt("enter your name:");
console.log(name);
let marks = prompt("enter your marks:");
console.log(marks);
if (marks >= 90) {
    console.log(name,"you got grade A");
}
else if (marks >= 80) {
    console.log(name,"you got grade B");
}
else if (marks >= 70) {
    console.log(name,"you got grade C");
}
else if (marks >= 60) {
    console.log(name,"you got grade D");
}
else if (marks < 0) {
    console.log(name,"Invalid input");
}
else {
    console.log(name,"Student Failed");
}

