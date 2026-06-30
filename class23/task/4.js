let word = prompt("enter any string : ");
console.log(word);
function palindrome()
{
    let inverse = "";
         for(let a = word.length -1; a >= 0;a--)
         {
                inverse =  inverse + word[a] ;
         }
         console.log(inverse);
         if(word == inverse)
         {
               console.log("string is palindrome .")
         }
         else 
         {
               console.log("string is not palindrome .")
 
         }
}
palindrome();