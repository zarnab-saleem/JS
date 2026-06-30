function numoccurence(a) 
{
    for (let i = 0; i < a.length; i++) 
    {
        let duplicateHoneKaSaboot = 0; 

        for (let j = 0; j < i; j++) {
            if (a[i] === a[j]) {
                duplicateHoneKaSaboot = 1; 
                break;
            }
        }

        if (duplicateHoneKaSaboot === 0) {
            let count = 0;
            for (let k = 0; k < a.length; k++) {
                if (a[i] === a[k]) {
                    count++;
                }
            }
            console.log(a[i] + " occurs " + count + " times");
        }
    }
}

let a = prompt("enter any string")
numoccurence(a);