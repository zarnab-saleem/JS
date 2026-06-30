let form = document.getElementById('form');
form.style.width = '100%';
form.style.height = '300px';


let colorfromstorejson = '';
let submitbtn = document.getElementById('submitbutton');

let allnewtaskdiv = document.createElement('div');
form.appendChild(allnewtaskdiv);
allnewtaskdiv.style.width = '100%';
allnewtaskdiv.style.height = '300px';
allnewtaskdiv.style.backgroundColor = 'white';

let array = [];
let jsonarray = [];

submitbtn.onclick = function makenewtask(event) {
    event.preventDefault();
    let taskdiv = document.createElement('div');
    allnewtaskdiv.appendChild(taskdiv);
    taskdiv.style.width = '100%';
    taskdiv.style.height = '60px';

    let jsondatafortask =
    {
        jsontaskvalue: task.value,
        id: jsonarray.length,
    };

    jsonarray.push(jsondatafortask);
    task.value = '';

    localStorage.setItem('taskdata', JSON.stringify(jsonarray));

    let gettaskarray = JSON.parse(localStorage.getItem('taskdata'));

    let lastindex = gettaskarray.length - 1;
    taskdiv.id = gettaskarray[lastindex].id;

    let newtask = document.createElement('input');
    taskdiv.appendChild(newtask);
    newtask.value = gettaskarray[lastindex].jsontaskvalue;

    let colorinput = document.createElement('input');
    taskdiv.appendChild(colorinput);
    colorinput.type = 'color';
    colorinput.style.marginLeft = '5px';

    colorinput.addEventListener('input', function (event) {
        let currentid = taskdiv.id;
        jsonarray[currentid].colorsetjson = colorinput.value;
        localStorage.setItem('taskdata', JSON.stringify(jsonarray));
        let gettaskarrayforcolor = JSON.parse(localStorage.getItem('taskdata'));
        newtask.style.backgroundColor = gettaskarrayforcolor[currentid].colorsetjson
        colorfromstorejson = gettaskarrayforcolor[currentid].colorsetjson
    });

    let date = document.createElement('input');
    taskdiv.appendChild(date);
    date.placeholder = 'Enter Date';
    date.style.width = '70px';
    date.type = 'date';
    date.style.marginLeft = '5px';
    date.addEventListener('input', function (event) {

        let lastindex = jsonarray.length - 1;
        jsonarray[lastindex].datevaluefrominput = date.value;
        localStorage.setItem('taskdata', JSON.stringify(jsonarray));
        let arraygetfordate = JSON.parse(localStorage.getItem('taskdata'));
        let coluronsort = '';

        if (jsonarray[lastindex].colorsetjson === '') {
            coluronsort = colorinput.value;
            jsonarray[lastindex].coluronsort = coluronsort;
            localStorage.setItem('taskdata', JSON.stringify(jsonarray));

        }
        else {
            coluronsort = jsonarray[lastindex].colorsetjson;
        }

        let arraydata =
        {
            taskvalue: newtask.value,
            datevalue: arraygetfordate[lastindex].datevaluefrominput,
            inputbgcolor: jsonarray[lastindex].colorsetjson
        };
        array.push(arraydata);
        console.log(array);
        let tem = 0;
        for (let a = 0; a < array.length; a++) {
            for (let b = a + 1; b < array.length; b++) {
                if (array[a].datevalue > array[b].datevalue) {
                    tem = array[a];
                    array[a] = array[b];
                    array[b] = tem;
                }
            }
        }
    });
    console.log('after sort', array)

    let edit = document.createElement('button');
    taskdiv.appendChild(edit);
    edit.textContent = 'Edit';
    edit.type = 'button';
    edit.style.width = '90px';
    edit.style.marginLeft = '5px';
    edit.onclick = function changetext() {
        // edit.preventDefault();
        task.value = newtask.value;
        newtask.value = '';
    }

    task.onkeydown = function (event) {
        if (event.key === 'Enter') {
            newtask.value = task.value;
            task.value = '';
            event.preventDefault();
        }
    }

    let bold = document.createElement('button');
    taskdiv.appendChild(bold);
    bold.style.marginLeft = '5px';
    bold.innerHTML = 'Bold';
    bold.type = 'button';
    bold.onclick = function bold() {
        newtask.style.fontWeight = 'bold';
    }

    let del = document.createElement('button');
    taskdiv.appendChild(del);
    del.innerHTML = 'Delete';
    del.type = 'button';
    del.onclick = function () {

        let currentid = Number(taskdiv.id);
        taskdiv.innerHTML = '';
        jsonarray[currentid] = '';

        localStorage.setItem('taskdata', JSON.stringify(jsonarray));

        console.log("Task delete ho gaya aur array set ho gayi!");
    };



}


let sortbtn = document.getElementById('sortbtn');
sortbtn.onclick = function showcalender() {
    allnewtaskdiv.innerHTML = '';
    for (let a = 0; a < array.length; a++) {

        let taskdiv = document.createElement('div');
        allnewtaskdiv.appendChild(taskdiv);
        taskdiv.style.width = '100%';
        taskdiv.style.height = '60px';

        let newtask = document.createElement('input');
        taskdiv.appendChild(newtask);

        newtask.value = array[a].taskvalue;
        let colorinput = document.createElement('input');
        taskdiv.appendChild(colorinput);
        colorinput.type = 'color';
        colorinput.style.marginLeft = '5px';
        newtask.style.backgroundColor = array[a].inputbgcolor;


        let date = document.createElement('input');
        taskdiv.appendChild(date);
        date.placeholder = 'Enter Date';
        date.style.width = '70px';
        date.type = 'date';
        date.style.marginLeft = '5px';
        date.value = array[a].datevalue;


        let edit = document.createElement('button');
        taskdiv.appendChild(edit);
        edit.textContent = 'Edit';
        edit.type = 'button';
        edit.style.width = '90px';
        edit.style.marginLeft = '5px';
        edit.onclick = function changetext() {
            // edit.preventDefault();
            task.value = newtask.value;
            newtask.value = '';
        }
        task.onkeydown = function (event) {
            if (event.key === 'Enter') {
                newtask.value = task.value;
                task.value = '';
                event.preventDefault();
            }

        }


        let bold = document.createElement('button');
        taskdiv.appendChild(bold);
        bold.style.marginLeft = '5px';
        bold.innerHTML = 'Bold';
        bold.type = 'button';
        bold.onclick = function bold() 
        {
               newtask.style.fontWeight = 'bold';
        }

        let del = document.createElement('button');
        taskdiv.appendChild(del);
        del.innerHTML = 'Delete';
        del.type = 'button';
        del.onclick = function () 
        {
             taskdiv.innerHTML = '';
        }
    }
}

let clearbtn = document.getElementById('clearbtn');
clearbtn.onclick = function cleardata() {
    allnewtaskdiv.innerHTML = '';
    for (let a = 0; a < jsonarray.length; a++) {
        jsonarray[a].remove();
    }
        localStorage.setItem('taskdata', JSON.stringify(jsonarray));
}
