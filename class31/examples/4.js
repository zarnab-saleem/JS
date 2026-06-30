let loginform = document.getElementById('myform');
console.log(loginform);

function submitForm()
{
     if(loginform.checkValidity())
     {
           loginform.submit();
     }
     else{
        console.log('verify all form rules')
     }
}

