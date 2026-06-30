function Reverse(sen) {
    sen = sen + ' '; 
    let rev = ""; 
    let word = ""; 

    for (let a = 0; a < sen.length; a++) 
    {
        if (sen[a] !== ' ') 
        {
           
            word = word + sen[a];
        } 
        else 
        {
           
            if (word !== "") 
            {
                rev = word + " " + rev;
                word = ""; 
            }
        }
    }
    return rev;             
}

let inputSen = prompt("Enter any sentence:");
console.log("Original: " + inputSen);
console.log("Reversed Words: " + Reverse(inputSen));