let myinput = document.getElementById('myinput');

myinput.addEventListener('keydown', handlekeydown);
function handlekeydown(event) {
    console.log('event type:', event.type);
    console.log('event type:', event.key);
    console.log('event type:', event.keyCode);
    console.log('event type:' , event.target);
    
    if(event.key === 'ArowUp' || event.key === 'ArowDown')
    {
             event.preventDefault();
             console.log ('default behaviour prevent to submit the form .')
    }

}