let arraystudents = [];
let size = parseInt(prompt("enter the size of the array ."));

function addstudent() {
    if (arraystudents.length === size) {
        console.log(" Array is Full . No more book can store in it .");
    }
    else {
        let arraystudent = [];
        let studenname = prompt("ener student  name :");
        let studentgrade = prompt("ener student grade :");
        let studentage = parseInt(prompt("ener student age :"));
        let contactinfo = parseInt(prompt("ener your contact num :"));
        arraystudent.push(studenname, studentgrade, studentage, contactinfo);
        arraystudents.push(arraystudent);
    }
}
function displaystudents() {
    if (arraystudents.length === 0) {
        console.log("Currently, no one student are stored in the array and the array is empty. To store student data in the array,Please press 1.");
    }
    for (let a = 0; a < arraystudents.length; a++) {
        console.log(a + 1, " Student is :", arraystudents[a]);
    }
}

function concatarray() {
    let newarray = [];
    let concatarray = [];
    for (let a = 0; a < 2; a++) {
        let nstudenname = prompt("ener student  name :");
        let nstudentgrade = prompt("ener student grade :");
        let nstudentage = parseInt(prompt("ener student age :"));
        let ncontactinfo = parseInt(prompt("ener your contact num :"));
        newarray.push([nstudenname, nstudentgrade, nstudentage, ncontactinfo]);
        concatarray = arraystudents.concat(newarray)
    }
            console.log("array concat successfully .")

}

function extractarray() 
{
    let extractarray = [];
    extractarray = arraystudents.slice(1, 3);
    console.log(extractarray, "extract array successfuly .");
}

function menu() 
{
    let a = "";
    console.log("press 1 to add student info :");
    console.log("press 2 to  displayall student info : ");
    console.log("press 3 to add new student info : ");
    console.log("press 4 to extract array : ");
    while (a !== 0) {
        a = parseInt(prompt("enter any num : , press 1 to add book info : , press 2 to  display book info :, press 3 to delete book info : , press 4 to update book info : press 0 to exit progrma  :"));
        if (a === 1) {
            addstudent();
        }
        else if (a === 2) {
            displaystudents();
        }
        else if (a === 3) {
            concatarray();
        }
        else if (a === 4) {
            extractarray();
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