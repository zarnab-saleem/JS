
// let activepersonalinfo; let activeeducation; let activeauthsystem;

// if (activepersonalinfo) {
//     localStorage.setItem('activepersonalinfo', 'false');
//     maketab1();
// }
// else {
//     setdata;
// }


// let box = document.createElement('div');
// document.body.appendChild(box);

// box.style.width = '100%';
// box.style.height = '30px';
// box.style.display = 'flex';
// box.style.flexDirection = 'row';


let box1 = document.createElement('div');
document.body.appendChild(box1);
box1.style.width = '100%';
box1.style.height = '550px';
box1.style.backgroundColor = 'blue';
box1.style.backgroundColor = 'white';
box1.style.display = 'flex';
box1.style.flexDirection = 'column';
box1.style.justifyItems = 'center';
box1.style.justifyContent = 'center';
box1.style.rowGap = '5%'
box1.style.alignItems = 'center';
// box1.style.backgroundColor = 'black';

let tab1 = document.createElement('h1');
box1.appendChild(tab1);
tab1.style.width = '25%';
tab1.style.height = '30px';
// tab1.style.backgroundColor = 'lightgray';
tab1.style.display = 'flex';
tab1.style.flexDirection = 'row';
tab1.style.justifyContent = 'center';
tab1.style.alignItems = 'center';
tab1.textContent = 'Personal Information';
tab1.style.borderRadius = '7px';
tab1.style.color = 'green';

let namevalue; let emailvalue; let agevalue;

let nameinput = document.createElement('input');
box1.appendChild(nameinput);
nameinput.placeholder = 'Enter your name';
nameinput.required = 'true';
// nameinput.style.padding = '10px';
nameinput.style.width = '20%';
nameinput.style.height = '30px';
nameinput.setAttribute('pattern' , '^[a-zA-Z0-9]{5,7}$');

nameinput.addEventListener('input', function () 
{
    nameinput.style.outline = 'none'

    namevalue = nameinput.value
    if(nameinput.checkValidity())
    { 
              nameinput.style.border = '2px solid green';
    }
    else
    {
             nameinput.style.border = '2px solid red';
    }
})

let emailinput = document.createElement('input');
box1.appendChild(emailinput);
emailinput.placeholder = 'Enter your Email';
emailinput.style.width = '20%';
emailinput.style.height = '30px';
emailinput.setAttribute('pattern', '^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,}$');
emailinput.addEventListener('input', function () 
{
    emailinput.style.outline = 'none'

    emailvalue = emailinput.value
    if(emailinput.checkValidity())
    { 
            emailinput.style.border = '2px solid green';
    }
    else
    {
             emailinput.style.border = '2px solid red';
    }
})

let ageinput = document.createElement('input');
box1.appendChild(ageinput);
ageinput.placeholder = 'Enter your age';
ageinput.style.width = '20%';
ageinput.style.height = '30px';

ageinput.addEventListener('input', function () 
{
    agevalue = ageinput.value
})

let next1 = document.createElement('button');
box1.appendChild(next1);
next1.style.width = '5%';
next1.style.height = '39px';
next1.style.backgroundColor = 'green';
next1.style.borderRadius = '20px';
next1.style.color = 'white';
next1.textContent = 'Next';
next1.style.display ='flex';
next1.style.justifyContent = 'center';
next1.style.alignItems = 'center';
next1.style.fontFamily = 'Arial';
next1.type = 'submit';
next1.style.border = 'none';
next1.style.cursor = 'pointer';

next1.onclick = () =>
{
    box1.style.display = 'none'
    box2.style.display = 'block';
    box3.style.display = 'none';
    box2.style.display = 'flex';
    box2.style.flexDirection = 'column';
    box2.style.justifyContent = 'center';
    box2.style.rowGap = '5%'
    box2.style.alignItems = 'center';

     let data1 =
    {
        ni1: namevalue,
        ei1: emailvalue,
        ai1: agevalue
    }

    localStorage.setItem('data1obj', JSON.stringify(data1));
    localStorage.setItem('activepersonalinfo', 'true');

    let objget = localStorage.getItem('data1obj');
    let parseddata = JSON.parse(objget);

    console.log(parseddata, 'array come fron json')

    nameinput.value = parseddata.ni1;
    emailinput.value = parseddata.ei1;
    ageinput.value = parseddata.ai1;
}


let box2 = document.createElement('div');
document.body.appendChild(box2);
box2.style.width = '100%';
box2.style.height = '550px';
box2.style.backgroundColor = 'white';
box2.style.display = 'flex';
box2.style.flexDirection = 'column';
box2.style.justifyContent = 'center';
box2.style.rowGap = '5%'
box2.style.alignItems = 'center';
box2.style.display = 'none';
box2.style.alignItems = 'center';

let tab2 = document.createElement('h1');
box2.appendChild(tab2);
tab2.style.width = '25%';
tab2.style.height = '30px';
tab2.style.display = 'flex';
tab2.style.flexDirection = 'row';
tab2.style.justifyContent = 'center';
tab2.style.alignItems = 'center';
tab2.textContent = 'Education'
tab2.style.borderRadius = '7px';
tab2.style.color = 'green'

let namevalue2; let emailvalue2; let agevalue2;

let nameinput2 = document.createElement('input');
box2.appendChild(nameinput2);
nameinput2.placeholder = 'Enter your Institute name';
nameinput2.style.width = '20%';
nameinput2.style.height = '30px';

nameinput2.addEventListener('input', function () {
    namevalue2 = nameinput2.value
})

let emailinput2 = document.createElement('input');
box2.appendChild(emailinput2);
emailinput2.placeholder = 'Enter your Passing Year';
emailinput2.style.width = '20%';
emailinput2.style.height = '30px';

emailinput2.addEventListener('input', function () {
    emailvalue2 = emailinput2.value;
})

let ageinput2 = document.createElement('input');
box2.appendChild(ageinput2);
ageinput2.placeholder = 'Enter your Marks';
ageinput2.style.width = '20%';
ageinput2.style.height = '30px';

ageinput2.addEventListener('input', function () {
    agevalue2 = ageinput2.value
})


let btnbox = document.createElement('div');
box2.appendChild(btnbox);
btnbox.style.width = '100%';
btnbox.style.height = '50px';
btnbox.style.display = 'flex';
btnbox.style.flexDirection = 'row';
btnbox.style.justifyContent = 'center';
btnbox.style.alignItems = 'center';
btnbox.style.columnGap = '3%'


let back2 = document.createElement('div');
btnbox.appendChild(back2);
back2.style.width = '8%';
back2.style.height = '39px';
back2.style.backgroundColor = 'lightblue';
back2.style.borderRadius = '20px';
back2.style.color = 'black';
back2.textContent = 'Back';
back2.style.display ='flex';
back2.style.justifyContent = 'center';
back2.style.alignItems = 'center';
back2.style.fontFamily = 'Arial';
back2.style.cursor = 'pointer';

back2.onclick = () =>
{
    box1.style.display = 'block'
    box2.style.display = 'none';
    box3.style.display = 'none';
    box1.style.display = 'flex';
    box1.style.flexDirection = 'column';
    box1.style.justifyContent = 'center';
    box1.style.rowGap = '5%'
    box1.style.alignItems = 'center';
}



let next2 = document.createElement('div');
btnbox.appendChild(next2);
next2.style.width = '8%';
next2.style.height = '39px';
next2.style.backgroundColor = 'green';
next2.style.borderRadius = '20px';
next2.style.color = 'white';
next2.textContent = 'Next';
next2.style.display ='flex';
next2.style.justifyContent = 'center';
next2.style.alignItems = 'center';
next2.style.fontFamily = 'Arial';
next2.style.cursor = 'pointer';


next2.onclick = function setdata() {

     box1.style.display = 'none'
    box2.style.display = 'none';
    box3.style.display = 'block';
    box3.style.display = 'flex';
    box3.style.flexDirection = 'column';
    box3.style.justifyContent = 'center';
    box3.style.rowGap = '5%'
    box3.style.alignItems = 'center';

    let data2 =
    {
        ni1: namevalue2,
        ei1: emailvalue2,
        ai1: agevalue2
    }
    localStorage.setItem('data2obj', JSON.stringify(data2));
    localStorage.setItem('activeducationinfo', 'true');

    let objget2 = localStorage.getItem('data2obj');
    let parseddata2 = JSON.parse(objget2);

    console.log(parseddata2, 'array come fron json');

    nameinput2.value = parseddata2.ni1;
    emailinput2.value = parseddata2.ei1;
    ageinput2.value = parseddata2.ai1;
}


let box3 = document.createElement('div');
document.body.appendChild(box3);
box3.style.width = '100%';
box3.style.height = '550px';
box3.style.backgroundColor = 'blue';
box3.style.backgroundColor = 'white';
box3.style.display = 'flex';
box3.style.flexDirection = 'column';
box3.style.justifyContent = 'center';
box3.style.rowGap = '5%'
box3.style.alignItems = 'center';
box3.style.display = 'none'

let tab3 = document.createElement('h1');
box3.appendChild(tab3);

tab3.style.width = '25%';
tab3.style.height = '30px';
// tab3.style.backgroundColor = 'lightgray';
tab3.style.display = 'flex';
tab3.style.flexDirection = 'row';
tab3.style.justifyContent = 'center';
tab3.style.alignItems = 'center';
tab3.textContent = 'Auth system';
tab3.style.borderRadius = '7px';
tab3.style.color = 'green'


let namevalue3; let passvalue3;

let nameinput3 = document.createElement('input');
box3.appendChild(nameinput3);
nameinput3.placeholder = 'Enter your name';
nameinput3.style.width = '20%';
nameinput3.style.height = '30px'
nameinput3.setAttribute('pattern' , '^[a-zA-Z0-9]{5,7}$');

nameinput3.addEventListener('input', function () 
{
    nameinput3.style.outline = 'none'

    namevalue3 = nameinput3.value
    if(nameinput3.checkValidity())
    { 
              nameinput3.style.border = '2px solid green';
    }
    else
    {
             nameinput3.style.border = '2px solid red';
    }
})

let passinput3 = document.createElement('input');
box3.appendChild(passinput3);
passinput3.placeholder = 'Enter your password';
passinput3.style.width = '20%';
passinput3.style.height = '30px';
passinput3.setAttribute('pattern' , '^[a-z0-9._%+-]+@[a-z0-9.-]+\\.{2,}$');

passinput3.addEventListener('input', function () 
{
    passinput3.style.outline = 'none'

    passvalue3 = passinput3.value
    if(passinput3.checkValidity())
    { 
              passinput3.style.border = '2px solid green';
    }
    else
    {
             passinput3.style.border = '2px solid red';
    }
})


let back3 = document.createElement('div');
box3.appendChild(back3);
back3.style.width = '8%';
back3.style.height = '39px';
back3.style.backgroundColor = 'lightblue';
back3.style.borderRadius = '20px';
back3.style.color = 'purple';
back3.textContent = 'Back';
back3.style.display ='flex';
back3.style.justifyContent = 'center';
back3.style.alignItems = 'center';
back3.style.fontFamily = 'Arial';
back3.style.cursor = 'pointer';



back3.onclick = function setdata() {

    box1.style.display = 'none'
    box2.style.display = 'block';
    box3.style.display = 'none';
    box2.style.display = 'flex';
    box2.style.flexDirection = 'column';
    box2.style.justifyContent = 'center';
    box2.style.rowGap = '5%'
    box2.style.alignItems = 'center';

    let data3 =
    {
        ni1: namevalue3,
        pi1: passvalue3
    }
    localStorage.setItem('data3obj', JSON.stringify(data3));
    localStorage.setItem('activepersonalinfo', 'true');

    let objget3 = localStorage.getItem('data3obj');
    let parseddata3 = JSON.parse(objget3);

    console.log(parseddata3, 'array come fron json')

    nameinput3.value = parseddata3.ni1;
    passinput3.value = parseddata3.pi1;
}
