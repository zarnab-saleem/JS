const container = document.getElementById('container');

let newparagraph = document.createElement('p');
newparagraph.textContent = 'evaluate your skills';
newparagraph.classList = 'success';
newparagraph.style.background = 'lightgreen';
newparagraph.style.color = 'black';
const replacechild = container.children[1];


      container.replaceChild(newparagraph , replacechild);   
