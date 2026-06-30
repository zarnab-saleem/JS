let mybutton = document.getElementById('mybutton');

mybutton.onclick = function addtext()
{
      let newparagraph = document.createElement('p');
      let container = document.getElementById('container');
      newparagraph.textContent = 'hi . how are you.';
      container.appendChild(newparagraph);
}
