
let draggedItem = null;

function doDragStart(e) {
    draggedItem = this;
    this.style.opacity = "0.3";
}

function doDragEnd(e) {
    this.style.opacity = "1.0";
}

function doDragOver(e) {
    e.preventDefault();
}

function doDragDrop(e) {
    e.preventDefault();

    if (draggedItem) {
        this.appendChild(draggedItem);
    }
}

let maincard = document.createElement('div');
document.body.appendChild(maincard);
maincard.style.width = '100%';
maincard.style.height = '450px';
maincard.style.backgroundColor = 'black';
maincard.style.display = 'flex';
maincard.style.flexDirection = 'row';
maincard.style.columnGap = '5%';
maincard.style.alignItems = 'center';
maincard.style.justifyContent = 'center';

let arrayjson = [];

let firstcard = document.createElement('div');
maincard.appendChild(firstcard);
firstcard.style.width = '25%';
firstcard.style.height = '340px';
firstcard.style.backgroundColor = '#8a6b60';
firstcard.style.display = 'flex';
firstcard.style.flexDirection = 'column';
firstcard.style.rowGap = '2%';
firstcard.style.borderRadius = '20px';
firstcard.style.display = 'flex';
firstcard.style.flexDirection = 'column';
firstcard.style.rowGap = '2%';
firstcard.style.alignItems = 'center';

let seccard = document.createElement('div');
maincard.appendChild(seccard);
seccard.style.width = '25%';
seccard.style.height = '340px';
seccard.style.borderRadius = '20px';
seccard.style.backgroundColor = '#63527a';
seccard.style.display = 'flex';
seccard.style.flexDirection = 'column';
seccard.style.rowGap = '2%';
seccard.style.alignItems = 'center';


let thirdcard = document.createElement('div');
maincard.appendChild(thirdcard);
thirdcard.style.width = '25%';
thirdcard.style.height = '340px';
thirdcard.style.borderRadius = '20px';
thirdcard.style.backgroundColor = '#6d8a60';
thirdcard.style.display = 'flex';
thirdcard.style.flexDirection = 'column';
thirdcard.style.rowGap = '2%';
thirdcard.style.alignItems = 'center';

firstcard.ondragover = doDragOver;
firstcard.ondrop = doDragDrop;

seccard.ondragover = doDragOver;
seccard.ondrop = doDragDrop;

thirdcard.ondragover = doDragOver;
thirdcard.ondrop = doDragDrop;

let taskinput = document.createElement('input');
firstcard.appendChild(taskinput);
taskinput.placeholder = 'Enter Your Task:';
taskinput.style.height = '39px';
taskinput.style.width = '75%';
taskinput.style.marginTop = '20px';
taskinput.style.outline = 'none';
taskinput.style.borderRadius = '10px';
taskinput.style.backgroundColor = '#c49a8a';

taskinput.addEventListener('focus' , function(event)
{
          taskinput.style.border = '2px solid #58cde8';
});

let add = document.createElement('button');
firstcard.appendChild(add);
add.type = 'button';
add.innerHTML = 'Add Card';
add.style.width = '28%';
add.style.height = '29px';
add.style.backgroundColor = '#c49a8a'
document.body.style.backgroundColor = 'black';
add.onclick = function () {
    let valuetask = taskinput.value;
    let taskdataobj =
    {
        taskvalue: valuetask,
    }
          taskinput.style.border = 'none';

    arrayjson.push(taskdataobj);
    localStorage.setItem('taskdata', JSON.stringify(arrayjson));
    let getarrayfromjson = JSON.parse(localStorage.getItem('taskdata'));
    let lastindex = arrayjson.length - 1;
    let newinputdiv = document.createElement('div');
    firstcard.appendChild(newinputdiv);

    newinputdiv.draggable = true;
    newinputdiv.addEventListener('dragstart', doDragStart);
    newinputdiv.addEventListener('dragend', doDragEnd);

    newinputdiv.style.width = '80%';
    newinputdiv.style.height = '29px';
    newinputdiv.style.backgroundColor = '#c49a8a';
    newinputdiv.style.borderRadius = '5px';


    // newinput.style.backgroundColor = '#8a6b60';
    // let newinput = document.createElement('input');
    // newinputdiv.appendChild(newinput);
    // newinput.style.width = '90%';
    // newinput.style.height = '23px';
    newinputdiv.innerHTML = getarrayfromjson[lastindex].taskvalue;
    console.log(getarrayfromjson);
}


let seccol1 = document.createElement('div');
seccard.appendChild(seccol1);
seccol1.style.width = '70%';
seccol1.style.height = '30px';
seccol1.style.backgroundColor = '#63527a';
seccol1.textContent = 'In Progress :';
seccol1.style.fontFamily = 'Arial';
seccol1.style.fontWeight = 'bold';
seccol1.style.color = 'white';
seccol1.style.marginTop = '20px'
seccol1.style.paddingLeft = '90px';
seccol1.style.fontSize = '20px';

// let addcardbtn1 = document.createElement('button');
// seccard.appendChild(addcardbtn1);
// addcardbtn1.textContent = 'Add Card +';
// addcardbtn1.onclick = function createnewinput() {
//     let dynamicinput = document.createElement('input');
//     seccard.appendChild(dynamicinput);
//     dynamicinput.placeholder = 'Enter Your Task :';
//     let inputvaluefromtask;
//     dynamicinput.addEventListener('input', function (event) {
//         inputvaluefromtask = dynamicinput.value;
//     });
//     addcardbtn1.textContent = 'Save Card';
//     console.log("dynamic ki value ", dynamicinput.value, "ab dosry ki ", inputvaluefromtask)
//     // inputvaluefromtask = dynamicinput.value;
//     addcardbtn1.onclick = function () {
//         if (dynamicinput.value !== '') {
//             addcardbtn1.textContent = 'Add Card +';
//             let inputdiv = document.createElement('div');
//             seccard.appendChild(inputdiv);

//             inputdiv.draggable = true;
//             inputdiv.addEventListener('dragstart', doDragStart);
//             inputdiv.addEventListener('dragend', doDragEnd);

//             inputdiv.innerText = inputvaluefromtask;
//             inputdiv.style.display = 'block';
//             inputdiv.style.width = '80%';
//             inputdiv.style.height = '30px';
//             inputdiv.style.borderRadius = '10px';
//             inputdiv.style.paddingLeft = '5px';
//             inputdiv.style.backgroundColor = '#776292';
//             console.log(inputdiv.textContent, " text")
//             seccard.removeChild(dynamicinput);
//             addcardbtn1.onclick = createnewinput;
//         }
//     }
// }



let thicol1 = document.createElement('div');
thirdcard.appendChild(thicol1);
thicol1.style.width = '70%';
thicol1.style.height = '30px';
thicol1.style.backgroundColor = '#6d8a60';
thicol1.textContent = 'Done .';
thicol1.style.fontFamily = 'Arial';
thicol1.style.fontWeight = 'bold';
thicol1.style.color = 'white';
thicol1.style.fontSize = '20px';
thicol1.style.marginTop = '20px'
thicol1.style.display = 'flex';
thicol1.style.rowGap = '2%';
thicol1.style.alignContent = 'center';
thicol1.style.justifyContent = 'center';


// let addcardbtn2 = document.createElement('button');
// thirdcard.appendChild(addcardbtn2);
// addcardbtn2.textContent = 'Add Card +';
// addcardbtn2.onclick = function createnewinput2() {
//     let dynamicinput2 = document.createElement('input');
//     thirdcard.appendChild(dynamicinput2);
//     dynamicinput2.placeholder = 'Enter Your Task :';
//     let inputvaluefromtask2;
//     dynamicinput2.addEventListener('input', function (event) {
//         inputvaluefromtask2 = dynamicinput2.value;
//     });
//     addcardbtn2.textContent = 'Save Card';
//     addcardbtn2.onclick = function () {
//         if (dynamicinput2.value !== '') {
//             addcardbtn2.textContent = 'Add Card +';
//             let inputdiv2 = document.createElement('div');
//             thirdcard.appendChild(inputdiv2);

//             inputdiv2.draggable = true;
//             inputdiv2.addEventListener('dragstart', doDragStart);
//             inputdiv2.addEventListener('dragend', doDragEnd);

//             inputdiv2.innerText = inputvaluefromtask2;
//             inputdiv2.style.display = 'block';
//             inputdiv2.style.width = '73%';
//             inputdiv2.style.height = '29px';
//             inputdiv2.style.borderRadius = '10px';
//             inputdiv2.style.paddingLeft = '5px';
//             inputdiv2.style.backgroundColor = '#88aa78';
//             console.log(inputdiv2.textContent, " text")
//             thirdcard.removeChild(dynamicinput2);
//             addcardbtn2.onclick = createnewinput2;
//         }
//     }
// }

