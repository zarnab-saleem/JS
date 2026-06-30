const mybutton = document.getElementById('mybutton');

mybutton.addEventListener('click' , handleclick);

function handleclick(event)
{
        console.log('Button clicked!' , event);
}
