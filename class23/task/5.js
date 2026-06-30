let word = prompt("enter any string : ");
console.log(word);
   let cleaned="";
function palindrome() {
    let inverse = "";
    for (let a = word.length - 1; a >= 0;a--) 
    {
        inverse = inverse + word[a];
    }        
    console.log(inverse);
    for (let a = 0; a < word.length; a++) 
    {
        if(word[a] != " ")
        {
            
               cleaned =  word[a] + cleaned;
        }
           
    }
     console.log(cleaned);
}
palindrome();