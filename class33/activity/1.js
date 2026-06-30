let totalitems = document.createElement('div');

let isincreament = localStorage.getItem('isincreament'); 

if (isincreament === 'true') {
    let saveddata = localStorage.getItem('totalitems');
    totalitems.textContent = saveddata;
    localStorage.setItem('isincreament' , 'false'); 
}

let card = document.createElement('div');
document.body.appendChild(card);

card.style.width = '30%';
card.style.height = '260px';
card.style.backgroundColor = 'lightblue';
card.style.borderRadius = '30px';
card.style.display = 'flex';
card.style.flexDirection = 'column';
card.style.rowGap = '5%';
card.style.alignItems = 'center'; 
card.style.justifyContent = 'center';

let heading = document.createElement('div');
card.appendChild(heading);
heading.textContent = 'Shopping Card';
heading.style.color = '#cd7b0fff';
heading.style.fontFamily = 'Arial';
heading.style.fontSize = '23px';

card.appendChild(totalitems);
totalitems.style.width = '30%';
totalitems.style.height = '40px';
totalitems.style.backgroundColor = '#209c75ff';
totalitems.style.display = 'flex';
totalitems.style.justifyContent = 'center';
totalitems.style.alignItems = 'center';
totalitems.style.borderRadius = '20px'

if (localStorage.getItem('totalitems') === null) {
    localStorage.setItem('totalitems', '45');
    totalitems.textContent = '45';
} else {
    totalitems.textContent = localStorage.getItem('totalitems');
}

let btnplus = document.createElement('div');
card.appendChild(btnplus);
btnplus.textContent = '+';
btnplus.style.width = '10%';
btnplus.style.backgroundColor = '#e9f2aa';
btnplus.style.cursor = 'pointer';
btnplus.style.display = 'flex';
btnplus.style.justifyContent = 'center';
btnplus.style.alignItems = 'center';
btnplus.style.borderRadius = '5px'


btnplus.onclick = () => 
{
    let data = parseInt(localStorage.getItem('totalitems'));
    let newValue = data + 1;
    totalitems.textContent = newValue;
    localStorage.setItem('totalitems', newValue);
    localStorage.setItem('isincreament', 'true'); 
}

let btnm = document.createElement('div');
card.appendChild(btnm);
btnm.textContent = '-';
btnm.style.width = '10%';
btnm.style.backgroundColor = '#e9f2aa';
btnm.style.cursor = 'pointer';
btnm.style.display = 'flex';
btnm.style.justifyContent = 'center';
btnm.style.alignItems = 'center';
btnm.style.borderRadius = '5px'

btnm.onclick = () => {
    let data = parseInt(localStorage.getItem('totalitems'));
    let newValue = data - 1;
    totalitems.textContent = newValue;
    localStorage.setItem('totalitems', newValue);
    localStorage.setItem('isincreament', 'true');
}