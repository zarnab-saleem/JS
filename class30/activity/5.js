let mybutton = document.getElementById('mybutton');
mybutton.onclick = function removeitem()
{
         let box = document.getElementById('box');
           let lastitem = box.children[2];
           box.removeChild(lastitem);
}     
 let mybtn = document.getElementById('mybtn');
mybtn.onclick = function replaceitem()
{
         let box = document.getElementById('box');
           let newitem = document.createElement('li');
           newitem.textContent = 'my name is zarnab';
            let replaceitem = box.children[1];
           box.replaceChild(newitem , replaceitem);
}