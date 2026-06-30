let container = document.getElementById('container');

let newparagraph = document.createElement('p');
newparagraph.textContent = 'evaluate your skills';
newparagraph.classList = 'success';
newparagraph.style.background = 'lightgreen';
newparagraph.style.color = 'black';

container.appendChild(newparagraph);