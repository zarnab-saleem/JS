let arraybooks = [];

function addbook() {
    if (arraybooks.length === 10) {
        console.log("Array is Full . No more book can store in it.");
    }
    else {
        let arraybook = [];
        let newbookname = prompt("ener book name :");
        let newbookauthorname = prompt("ener book author name :");
        let newbookpublishdate = parseInt(prompt("ener book publish date :"));
        let newbookisbnnum = parseInt(prompt("ener bookisbn num :"));
        let newbooknumofcopies = parseInt(prompt("ener num of copies of book :"));
        arraybook.push(newbookname, newbookauthorname, newbookpublishdate, newbookisbnnum, newbooknumofcopies);
        arraybooks.push(arraybook);
    }
}
function displaybook() {
    if (arraybooks.length === 0) {
        console.log("Currently, no books are stored in the library and the array is empty. To store book data in the array,Please press 1.");
    }
    for (let a = 0; a < arraybooks.length; a++) {
        console.log("First book is :", a + 1, arraybooks[a]);
    }
}

function deletebook() {
    if (arraybooks.length === 0) {
        console.log("Currently, no books are stored in the library and the array is empty. To store book data in the array,Please press 1.");
    }
    else {
        arraybooks.pop();
        console.log("Last book is deleteted : ");
        displaybook();
    }

}

function updatebook() {
    let booknamename = prompt("enter name of book  : ");


    for (let a = 0; a < arraybooks.length; a++) {

        let found = false;
        if(arraybooks[a] === booknamename) {
           
          let updatenamebook = prompt("enter new name to update book ");
                  arraybooks[a] = updatenamebook; 
                  console.log("Your book is updated Successfully . ")
                  found = true;
        }
    }
    if(!found)
    {
         console.log("this book is not exist .")
    }
    
}

function menu() {
    let a = "";
    console.log("press 1 to add book info :");
    console.log("press 2 to  display book info : ");
    console.log("press 3 to delete book info : ");
    console.log("press 4 to update book info : ");
    while (a !== 0) {
        a = parseInt(prompt("enter any num : , press 1 to add book info : , press 2 to  display book info :, press 3 to delete book info : , press 4 to update book info : press 0 to exit progrma  :"));


        if (a === 1) {
            addbook();
        }
        else if (a === 2) {
            displaybook();
        }
        else if (a === 3) {
            deletebook();
        }
        else if (a === 4) {
            updatebook();
        }
        else if (a === 0) {
            console.log(" exit program .");
            break;
        }
        else {
            console.log("your input is invalid .");
        }
    }

}

menu();