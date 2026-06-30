let parentdiv = document.getElementById('parent');

parentdiv.style.width = '100%';
parentdiv.style.height = '50px';
// parentdiv.style.backgroundColor = 'lightgray'
parentdiv.style.display = 'flex';
parentdiv.style.alignItems = 'center';
parentdiv.style.justifyContent = 'center';
parentdiv.style.columnGap = '1%'

let btn1 = document.getElementById('alert');
btn1.style.width = '5%';
btn1.style.height = '33px';
btn1.style.backgroundColor = '#e5504bff';
btn1.style.fontFamily = 'Arial';
btn1.style.color = 'white';
btn1.style.fontWeight = 'bold';
btn1.style.border = 'none';
btn1.style.borderRadius = '5px';

let btn2 = document.getElementById('warn');
btn2.style.width = '5%';
btn2.style.height = '33px';
btn2.style.backgroundColor = '#dfa54fff';
btn2.style.fontFamily = 'Arial';
btn2.style.color = 'white';
btn2.style.fontWeight = 'bold';
btn2.style.border = 'none';
btn2.style.borderRadius = '5px';


let btn3 = document.getElementById('info');
btn3.style.width = '4%';
btn3.style.height = '33px';
btn3.style.backgroundColor = '#2222ab';
btn3.style.fontFamily = 'Arial';
btn3.style.color = 'white';
btn3.style.fontWeight = 'bold';
btn3.style.border = 'none';
btn3.style.borderRadius = '5px';


let parentboxgray = document.createElement('div');
document.body.appendChild(parentboxgray);
parentboxgray.style.width = '100%';
parentboxgray.style.height = '300px';
// parentboxgray.style.backgroundColor = 'lightgray';
parentboxgray.style.display = 'flex';
parentboxgray.style.flexDirection = 'row';
parentboxgray.style.justifyContent = 'center';
parentboxgray.style.alignItems = 'center';
parentboxgray.style.columnGap = '15px'


let box1 = document.createElement('div');
box1.style.width = '23%';
box1.style.height = '250px';
box1.style.backgroundColor = 'lightgray';
parentboxgray.appendChild(box1);
// box1.style.display = 'flex';
box1.style.display = 'none';

box1.style.flexDirection = 'row';
box1.style.justifyContent = 'center';
box1.style.alignItems = 'center';


let box1box1 = document.createElement('div');
box1.appendChild(box1box1);
box1box1.style.display = 'flex';
box1box1.style.flexDirection = 'column';
box1box1.style.width = '75%';
box1box1.style.height = '200px';
box1box1.style.backgroundColor = 'pink';
box1box1.style.borderRadius = '6px';
box1box1.style.alignContent = 'center';
box1box1.style.justifyContent = 'center';
box1box1.style.alignItems = 'center';


let c1 = document.createElement('div');
box1box1.appendChild(c1);
c1.style.width = '100%';
c1.style.height = '40px';
// c1.style.backgroundColor = 'black';
c1.textContent = 'Alert';
c1.style.color = 'red';
c1.style.fontFamily = 'Arial';
c1.style.display = 'flex';
c1.style.alignItems = 'center';
c1.style.justifyContent = 'center';
c1.style.fontWeight = 'bold';

let c2 = document.createElement('div');
box1box1.appendChild(c2);
c2.style.width = '100%';
c2.style.height = '50px';
c2.textContent = 'This is a sample alert message .';
c2.style.color = 'red';
c2.style.fontFamily = 'Arial';
c2.style.display = 'flex';
c2.style.alignItems = 'center';
c2.style.justifyContent = 'center';
c2.style.fontSize = '14px';

let c3 = document.createElement('div');
box1box1.appendChild(c3);
c3.style.width = '25%';
c3.style.height = '30px';
c3.textContent = 'Close';
c3.style.color = 'white';
c3.style.fontFamily = 'Arial';
c3.style.display = 'flex';
c3.style.alignItems = 'center';
c3.style.justifyContent = 'center';
c3.style.backgroundColor = 'blue';
c3.style.border = 'none';
c3.style.borderRadius = '3px';
c3.style.backgroundColor = 'red';
c3.style.fontSize = '14px';

c3.onclick = function closebox() {
    box1.style.display = 'none';
     btn1.style.display = 'flex';
    btn1.style.justifyContent = 'center';
    btn1.style.alignItems = 'center';

    btn2.style.display = 'flex';
    btn2.style.justifyContent = 'center';
    btn2.style.alignItems = 'center';

    btn3.style.display = 'flex';
    btn3.style.justifyContent = 'center';
    btn3.style.alignItems = 'center';
   
}


let box2 = document.createElement('div');
box2.style.width = '23%';
box2.style.height = '250px';
box2.style.backgroundColor = 'lightgray';
parentboxgray.appendChild(box2);
box2.style.display = 'none';

box2.style.flexDirection = 'row'
box2.style.justifyContent = 'center';
box2.style.alignItems = 'center';


let box2box1 = document.createElement('div');
box2.appendChild(box2box1);
box2box1.style.display = 'flex';
box2box1.style.flexDirection = 'column';
box2box1.style.width = '75%';
box2box1.style.height = '200px';
box2box1.style.backgroundColor = '#eceda1';
box2box1.style.borderRadius = '6px';
box2box1.style.alignContent = 'center';
box2box1.style.justifyContent = 'center';
box2box1.style.alignItems = 'center';

let c1b2 = document.createElement('div');
box2box1.appendChild(c1b2);
c1b2.style.width = '100%';
c1b2.style.height = '40px';
// c1.style.backgroundColor = 'black';
c1b2.textContent = 'Warn';
c1b2.style.color = 'red';
c1b2.style.fontFamily = 'Arial';
c1b2.style.display = 'flex';
c1b2.style.alignItems = 'center';
c1b2.style.justifyContent = 'center';
c1b2.style.fontWeight = 'bold';


let c2b2 = document.createElement('div');
box2box1.appendChild(c2b2);
c2b2.style.width = '100%';
c2b2.style.height = '50px';
c2b2.textContent = 'This is a sample alert message .';
c2b2.style.color = 'red';
c2b2.style.fontFamily = 'Arial';
c2b2.style.display = 'flex';
c2b2.style.alignItems = 'center';
c2b2.style.justifyContent = 'center';
c2b2.style.fontSize = '14px';

let c3b2 = document.createElement('div');
box2box1.appendChild(c3b2);
c3b2.style.width = '25%';
c3b2.style.height = '30px';
c3b2.textContent = 'Close';
c3b2.style.color = 'white';
c3b2.style.fontFamily = 'Arial';
c3b2.style.display = 'flex';
c3b2.style.alignItems = 'center';
c3b2.style.justifyContent = 'center';
c3b2.style.backgroundColor = 'blue';
c3b2.style.border = 'none';
c3b2.style.borderRadius = '3px';
c3b2.style.backgroundColor = 'red';
c3b2.style.fontSize = '14px';

c3b2.onclick = function closebox() {
    box2.style.display = 'none';

    btn1.style.display = 'flex';
    btn1.style.justifyContent = 'center';
    btn1.style.alignItems = 'center';

    btn2.style.display = 'flex';
    btn2.style.justifyContent = 'center';
    btn2.style.alignItems = 'center';

    btn3.style.display = 'flex';
    btn3.style.justifyContent = 'center';
    btn3.style.alignItems = 'center';
}



let box3 = document.createElement('div');
box3.style.width = '23%';
box3.style.height = '250px';
box3.style.backgroundColor = 'lightgray';
parentboxgray.appendChild(box3);
// box3.style.display = 'flex';
box3.style.display = 'none';

box3.style.flexDirection = 'row'
box3.style.justifyContent = 'center';
box3.style.alignItems = 'center';


let box3box1 = document.createElement('div');
box3.appendChild(box3box1);
box3box1.style.display = 'flex';
box3box1.style.flexDirection = 'column';
box3box1.style.width = '75%';
box3box1.style.height = '200px';
box3box1.style.backgroundColor = '#a1eced';
box3box1.style.borderRadius = '6px';
box3box1.style.alignContent = 'center';
box3box1.style.justifyContent = 'center';
box3box1.style.alignItems = 'center';

let c1b3 = document.createElement('div');
box3box1.appendChild(c1b3);
c1b3.style.width = '100%';
c1b3.style.height = '40px';
// c1.style.backgroundColor = 'black';
c1b3.textContent = 'Info';
c1b3.style.color = 'red';
c1b3.style.fontFamily = 'Arial';
c1b3.style.display = 'flex';
c1b3.style.alignItems = 'center';
c1b3.style.justifyContent = 'center';
c1b3.style.fontWeight = 'bold';


let c2b3 = document.createElement('div');
box3box1.appendChild(c2b3);
c2b3.style.width = '100%';
c2b3.style.height = '50px';
c2b3.textContent = 'This is a sample alert message .';
c2b3.style.color = 'red';
c2b2.style.fontFamily = 'Arial';
c2b3.style.display = 'flex';
c2b3.style.alignItems = 'center';
c2b3.style.justifyContent = 'center';
c2b3.style.fontSize = '14px';

let c3b3 = document.createElement('div');
box3box1.appendChild(c3b3);
c3b3.style.width = '25%';
c3b3.style.height = '30px';
c3b3.textContent = 'Close';
c3b3.style.color = 'white';
c3b3.style.fontFamily = 'Arial';
c3b3.style.display = 'flex';
c3b3.style.alignItems = 'center';
c3b3.style.justifyContent = 'center';
c3b3.style.backgroundColor = 'blue';
c3b3.style.border = 'none';
c3b3.style.borderRadius = '3px';
c3b3.style.backgroundColor = 'red';
c3b3.style.fontSize = '14px';

c3b3.onclick = function closebox() {
    box3.style.display = 'none';
    
    btn1.style.display = 'flex';
    btn1.style.justifyContent = 'center';
    btn1.style.alignItems = 'center';

    btn2.style.display = 'flex';
    btn2.style.justifyContent = 'center';
    btn2.style.alignItems = 'center';

    btn3.style.display = 'flex';
    btn3.style.justifyContent = 'center';
    btn3.style.alignItems = 'center';
}


btn1.onclick = function hiden() {
    box1.style.display = 'flex';
    box2.style.display = 'none';
    box3.style.display = 'none';
    btn1.style.display = 'none';
    btn2.style.display = 'none';
    btn3.style.display = 'none';
}


btn2.onclick = function hiden() {

    box1.style.display = 'none';
    box2.style.display = 'flex';
    box3.style.display = 'none';
    btn1.style.display = 'none';
    btn2.style.display = 'none';
    btn3.style.display = 'none';

}

btn3.onclick = function hiden() {
    box1.style.display = 'none';
    box2.style.display = 'none';
    box3.style.display = 'flex';
    btn1.style.display = 'none';
    btn2.style.display = 'none';
    btn3.style.display = 'none';

}
