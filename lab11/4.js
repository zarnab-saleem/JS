
let array = [];
let divaddbtn = document.createElement('div');
document.body.appendChild(divaddbtn);
divaddbtn.style.width = '300px';
divaddbtn.style.height = '280px';
divaddbtn.style.backgroundColor = 'white';

let addbtn = document.getElementById('add');
addbtn.onclick = function addinput() {


    let newinput = document.createElement('input');
    newinput.setAttribute('class', 'interest-input');
    let oldint = document.getElementById('userinterest');
    newinput.value = oldint.value;
    array.push(oldint.value);
    console.log(array);
    newinput.setAttribute('type', 'text');

    newinput.setAttribute('placeholder', 'Enter Your Interest');
    divaddbtn.appendChild(newinput);
    let breaktag = document.createElement('br');
    let breaktag2 = document.createElement('br');
    document.body.appendChild(breaktag);
    document.body.appendChild(breaktag2);
    let breaktagdiv = document.createElement('br');
    divaddbtn.appendChild(breaktagdiv);
}

let submitbtn = document.createElement('button');
document.body.appendChild(submitbtn);
submitbtn.textContent = 'submit';
submitbtn.type = 'submit'
let breaktag3 = document.createElement('br');
document.body.appendChild(breaktag3);
let breaktag4 = document.createElement('br');
document.body.appendChild(breaktag4);

submitbtn.onclick = function datastorage() {
    divaddbtn.innerHTML = ''

    let h1 = document.createElement('h2');
    h1.textContent = "My Name:";
    divaddbtn.appendChild(h1);

    let getname = document.getElementById('username');

    let displayname = document.createElement('div');
    displayname.style.width = '220px';
        displayname.style.height = '20px';

    divaddbtn.appendChild(displayname);
    displayname.textContent = getname.value;

    let h = document.createElement('h2');
    h.textContent = "My Interests:";
    divaddbtn.appendChild(h);

    let createlist = document.createElement('ul');
    divaddbtn.appendChild(createlist);
    createlist.style.paddingLeft = '30px';
    createlist.style.listStyleType = 'circle'; 

    for (let a = 0; a < array.length; a++) 
    {
        let listtag = document.createElement('li');
        createlist.appendChild(listtag);
        listtag.textContent = array[a];
    }
}