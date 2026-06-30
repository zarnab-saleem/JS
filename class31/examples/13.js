let formelement = document.getElementById('myform');
let inputelemnt = document.getElementById('myinput');

formelement.addEventListener('submit', function (event) 
{
    event.preventDefault();
    console.log('form is submitted .');
});

formelement.addEventListener('reset', function (event) 
{
    event.preventDefault();
    console.log('form is reset .');
});

inputelemnt.addEventListener('focus' , function(event)
{
          console.log('input feild is focused .')
});

inputelemnt.addEventListener('blur' , function(event)
{
         console.log('input feild is blurred');
});


inputelemnt.addEventListener('change' , function(event)
{
         console.log('input feild is changes .');
});


inputelemnt.addEventListener('input' , function(event)
{
         console.log('input is detected.' , event.target.value);
});