let firstele = document.getElementById('first');
let secstele = document.getElementById('sec');
let thirdele = document.getElementById('third');

let lis1  = document.getElementsByTagName('li');

lis1[0].style.width = '200px';
lis1[1].style.width = '200px';
lis1[2].style.width = '200px';
lis1[0].style.height = '30px';
lis1[1].style.height = '30px';
lis1[2].style.height = '30px';
firstele.style.backgroundColor = 'white';
firstele.style.color = 'black';
firstele.style.paddingTop = '10px';
firstele.style.paddingLeft = '5px';

secstele.style.backgroundColor = 'white';
secstele.style.color = 'black';
secstele.style.paddingTop = '10px';
secstele.style.paddingLeft = '5px';

thirdele.style.backgroundColor = 'white';
thirdele.style.color = 'black';
thirdele.style.paddingTop = '10px';
thirdele.style.paddingLeft = '5px';

firstele.onmouseover = function() 
{
    firstele.style.backgroundColor = 'lightgray'; 
}

firstele.onclick = function removeclass()
{
        firstele.style.backgroundColor = 'white'; 
}

secstele.onmouseover = function() 
{
    secstele.style.backgroundColor = 'lightgray'; 
}

secstele.onclick = function removeclass()
{
        secstele.style.backgroundColor = 'white'; 
}

thirdele.onmouseover = function() 
{
    thirdele.style.backgroundColor = 'lightgray'; 
}

thirdele.onclick = function removeclass()
{
        thirdele.style.backgroundColor = 'white'; 
}