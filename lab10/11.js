function printASCII() {
    console.log("ASCII Code Character");

    for (let i = 0; i <= 225; i++) 
    {
        let char = String.fromCharCode(i);
        
        console.log(i + " : " + char);
    }
}
printASCII();