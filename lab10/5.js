function count(x, character) {
    let cont = 0;
    for (let i = 0; i < x.length; i++) {
        if (x[i] == character) 
        {
            
            cont++;
        }
        
       
    }
    return cont;
}

function main() 

{
    let x = prompt("enter sentence : ");
    console.log(x);
    let character = prompt("enter character::");
    let result = count(x, character);   
    console.log(result);
}

console.log(main());
