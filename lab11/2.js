let email = document.getElementById('useremail');

email.setAttribute('type' , 'email');
email.setAttribute('name' , 'email');
email.setAttribute('pattern', '[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,}$');
email.setAttribute('placeholder', 'example@mail.com');
email.setAttribute('required', '');
 email.oninput  = function changeborder()
{
       if(email.checkValidity())
       {
              email.style.border = '2px solid lightgreen';
       }
       else
       {
             email.style.border = '2px solid red';
       }
}

let password = document.getElementById('userpassword');
password.setAttribute('type', 'password');
password.setAttribute('placeholder', 'atleast 1 CapLetter ');
password.setAttribute('pattern', '(?=.*[A-Z]).{1,7}');
password.oninput  = function changeborder()
{
       if(password.checkValidity())
       {
              password.style.border = '2px solid lightgreen';
       }
       else
       {
              password.style.border = '2px solid red';
       }
}