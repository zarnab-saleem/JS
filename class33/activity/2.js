// let saveddata = localStorage.getItem('color');
// if (saveddata) {
//     console.log(saveddata)
//     document.body.style.backgroundColor = saveddata
// }

let btn = document.createElement('div');
document.body.appendChild(btn);

btn.style.width = '8%';
btn.style.height = '50px';
btn.style.backgroundColor = '#4d4b4c';
btn.style.display = 'flex';
btn.style.flexDirection = 'row';
btn.style.alignItems = 'center';
btn.style.borderRadius = '10px';
btn.style.gap = '12%';
btn.style.cursor = 'pointer';

let toggle = document.createElement('div');
btn.appendChild(toggle);
toggle.style.width = '35%';
toggle.style.height = '32px';
toggle.style.backgroundColor = 'white';
toggle.style.marginLeft = '9%';
toggle.style.borderRadius = '5px';


       document.body.style.backgroundColor = 'black';
       localStorage.setItem('color' , 'black');
       toggle.style.backgroundImage = "url('night.jfif')";
       toggle.style.backgroundPosition = 'center';
       toggle.style.background = 'cover';

toggle.onclick = () => 
{
    if(localStorage.getItem('color') === 'black')
    {
        document.body.style.backgroundColor = '#e7ed7b';
        toggle.style.backgroundImage = "url('day2.jfif')";
        toggle.style.backgroundPosition = 'center';
        toggle.style.background = 'cover';
        localStorage.setItem('color', '#e7ed7b');
    }
    else
    {          
        document.body.style.backgroundColor = 'black';     
        toggle.style.backgroundImage = "url('night.jfif')";    
        localStorage.setItem('color' , 'black');   
         toggle.style.backgroundPosition = 'center';
        toggle.style.background = 'cover';
    }         
}
