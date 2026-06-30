function checkpatternvalidity()
{
       let username = document.getElementById('username');
       if(username.validity.patternMismatch)
       {
           console.log('this name is correct .');
       }
       else
       {
           console.log('this name is incorrect .')
       }
}