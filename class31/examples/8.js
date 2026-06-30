function handlefocus()
{
       console.log('input focused');
}

function handleblur()
{
       console.log('input blurred');
            
}

function blurtextinput()
{
       var textinput = document.getElementById('textinput');
       textinput.blur();
}
