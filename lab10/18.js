function capitalize(sen) {
    let word = "";
    sen = sen + " ";
    for (let a = 0; a < sen.length; a++) {
        if (sen[a] !== " ") {
            word = word + sen[a];
        }
        else 
        {
            if (word.length > 0) 
            {
                let capword = "";
                capword = word[0].toUpperCase();

                for (let b = 1; b < word.length; b++) {
                    capword = capword + word[b]
                }
                console.log(capword);
            }
            word = "";
        }
    }
}


let sen = prompt("ener any sen :");
console.log(sen);
let res = capitalize(sen);
console.log(res);
 

