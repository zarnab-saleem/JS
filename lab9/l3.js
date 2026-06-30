let num =
prompt("enter any num::")
console.log(num)
let x = num;
while (num >= 10) {
    num /= 10;
}
console.log(" first digit:: ", num)
console.log(" last digit::", x % 10)
