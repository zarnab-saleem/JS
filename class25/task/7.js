function removeduplicate(arr, s) {
    let newarr = [];
    let a;
    for (let a = 0; a < s; a++) {
        let b = parseInt(prompt("enter any num :"));
        arr.push(b);
    }
    for (let a = 0; a < arr.length; a++) {

        for (let b = a + 1; b <arr.length ; b++) {
            
            if (arr[a] !== arr[b]) {
               
                console.log("data is unique",arr[a])
                newarr[a]=arr[a];
                console.log(newarr[a],"data transferrred"); 
            }
        }
    }
}
let array = [];
let size = parseInt(prompt("enter any size of the array :"));
removeduplicate(array, size);         