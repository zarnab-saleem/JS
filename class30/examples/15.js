let target = document.getElementById('ssib');
let nextsibling = target.nextElementSibling;

let previoussibling = target.previousElementSibling;

if(nextsibling)
{
       nextsibling.style.color = 'blue';
}


if(previoussibling)
{
       previoussibling.style.color = 'lightgreen';
}