







let registerpage = document.createElement('div');
document.body.appendChild(registerpage);
document.body.style.backgroundColor = 'black';
registerpage.style.width = '100%';
registerpage.style.height = '580px';
registerpage.style.backgroundColor = 'lightblue';
registerpage.style.display = 'flex';
registerpage.style.display = 'none';
registerpage.style.flexDirection = 'column';
registerpage.style.justifyContent = 'center';
registerpage.style.alignItems = 'center';

let heading = document.createElement('h1');
registerpage.appendChild(heading);
heading.textContent = 'Registration Page';
heading.style.color = 'green'

let formtag = document.createElement('form');
registerpage.appendChild(formtag);
formtag.style.display = 'flex';
formtag.style.flexDirection = 'column';
formtag.style.justifyContent = 'center';
formtag.style.alignItems = 'center';
formtag.style.rowGap = '10%'
formtag.style.width = '100%';
formtag.style.height = '300px'

let nameinput = document.createElement('input');
formtag.appendChild(nameinput);
nameinput.style.width = '190px';
nameinput.style.outline = 'none';
nameinput.style.height = '29px';
nameinput.required = true;
nameinput.placeholder = 'Enter Your Nmae'
nameinput.setAttribute('pattern', '^[a-zA-Z0-9]{5,8}$');

nameinput.addEventListener('input', () => {
    if (nameinput.checkValidity()) {
        nameinput.style.border = '2px solid green';
    }
    else {
        nameinput.style.border = '2px solid red';
    }
})

let emailinput = document.createElement('input');
formtag.appendChild(emailinput);
emailinput.style.width = '190px';
emailinput.style.outline = 'none';
emailinput.style.height = '29px';
emailinput.style.outline = 'none';
emailinput.style.height = '29px';
emailinput.required = true;
emailinput.placeholder = 'Enter Your Email'
emailinput.setAttribute('pattern', '^[a-zA-Z0-9]{5,13}@.{4,6}\.[a-z]{3}$');

emailinput.addEventListener('input', () => {
    if (emailinput.checkValidity()) {
        emailinput.style.border = '2px solid green';
    }
    else {
        emailinput.style.border = '2px solid red';
    }

})

let passinput = document.createElement('input');
formtag.appendChild(passinput);
passinput.style.width = '190px';
passinput.style.outline = 'none';
passinput.style.height = '29px';
passinput.style.outline = 'none';
passinput.style.height = '29px';
passinput.required = true;
passinput.placeholder = 'Enter Your Password'
passinput.setAttribute('pattern', '^[a-zA-Z0-9]{5,13}[@#$%].{2,3}$');

passinput.addEventListener('input', () => {
    if (passinput.checkValidity()) {
        passinput.style.border = '2px solid green';
    }
    else {
        passinput.style.border = '2px solid red';
    }
})

let registration = document.createElement('button');
formtag.appendChild(registration)
registration.type = 'submit';
registration.textContent = 'Registration';
registration.style.width = '120px';
registration.style.height = '40px';
registration.style.color = 'white';
registration.style.fontFamily = 'Arial';
registration.style.display = 'flex';
registration.style.flexDirection = 'column';
registration.style.justifyContent = 'center';
registration.style.alignItems = 'center';
registration.style.backgroundColor = 'green'
// registration.style.outline = 'none';
registration.style.borderRadius = '22px';


let loginpage = document.createElement('div');
document.body.appendChild(loginpage);

loginpage.style.width = '100%';
loginpage.style.height = '580px';
loginpage.style.backgroundColor = 'lightblue'
loginpage.style.display = 'flex';
loginpage.style.display = 'none';
loginpage.style.flexDirection = 'column';
loginpage.style.justifyContent = 'center';
loginpage.style.alignItems = 'center';
loginpage.style.rowGap = '1%'

let heading2 = document.createElement('h1');
loginpage.appendChild(heading2);

heading2.textContent = 'Login Page';
heading2.style.color = 'green';


let formtag2 = document.createElement('form');
loginpage.appendChild(formtag2);
formtag2.style.display = 'flex';
formtag2.style.flexDirection = 'column';
formtag2.style.justifyContent = 'center';
formtag2.style.alignItems = 'center';
formtag2.style.rowGap = '10%'
formtag2.style.width = '100%';
formtag2.style.height = '290px'


let nameinput2 = document.createElement('input');
formtag2.appendChild(nameinput2);
nameinput2.style.width = '190px';
nameinput2.style.outline = 'none';
nameinput2.style.height = '29px';
nameinput2.required = true;
nameinput2.placeholder = 'Enter Your Nmae'
nameinput2.setAttribute('pattern', '^[a-zA-Z0-9]{5,8}$');

nameinput2.addEventListener('input', () => {
    if (nameinput2.checkValidity()) {
        nameinput2.style.border = '2px solid green';
    }
    else {
        nameinput2.style.border = '2px solid red';
    }

})

let emailinput2 = document.createElement('input');
formtag2.appendChild(emailinput2);
emailinput2.style.width = '190px';
emailinput2.style.outline = 'none';
emailinput2.style.height = '29px';
emailinput2.style.outline = 'none';
emailinput2.style.height = '29px';
emailinput2.required = true;
emailinput2.placeholder = 'Enter Your Email'
emailinput2.setAttribute('pattern', '^[a-zA-Z0-9]{5,13}@.{4,6}\.[a-z]{3}$');

emailinput2.addEventListener('input', () => {
    if (emailinput2.checkValidity()) {
        emailinput2.style.border = '2px solid green';
    }
    else {
        emailinput2.style.border = '2px solid red';
    }

})

let passinput2 = document.createElement('input');
formtag2.appendChild(passinput2);
passinput2.style.width = '190px';
passinput2.style.outline = 'none';
passinput2.style.height = '29px';
passinput2.style.outline = 'none';
passinput2.style.height = '29px';
passinput2.required = true;
passinput2.placeholder = 'Enter Your Password'
passinput2.setAttribute('pattern', '^[a-zA-Z0-9]{5,13}[@#$%].{2,3}$');

passinput2.addEventListener('input', () => {
    if (passinput2.checkValidity()) {
        passinput2.style.border = '2px solid green';
    }
    else {
        passinput2.style.border = '2px solid red';
    }
})

let login = document.createElement('button');
formtag2.appendChild(login)
login.type = 'submit';
login.textContent = 'Login';
login.style.width = '120px';
login.style.height = '40px';
login.style.color = 'white';
login.style.fontFamily = 'Arial';
login.style.display = 'flex';
login.style.flexDirection = 'column';
login.style.justifyContent = 'center';
login.style.alignItems = 'center';
login.style.backgroundColor = 'green'
login.style.borderRadius = '22px';

formtag.onsubmit = (event) => 
{
    event.preventDefault();

    document.cookie = `username=${nameinput.value}; expires=Sat, 09 May 2026 12:00:00 UTC; path='/'; domain= ; secure; sameSite=strict;`
    console.log(document.cookie + 'my dta')
    registerpage.style.display = 'none';
    loginpage.style.display = 'block';
    loginpage.style.display = 'flex';
    loginpage.style.flexDirection = 'column';
    loginpage.style.justifyContent = 'center';
    loginpage.style.alignItems = 'center';
}

formtag2.onsubmit = (ev) => 
{
    ev.preventDefault();

    let cookies = document.cookie;

    let name = cookies.split('=');
    console.log(name[0], "Retrived data ", name[1]);

    if (name[1] === nameinput2.value) {
        let welcomepage = document.createElement('div');
        loginpage.style.display = 'none'
        document.body.appendChild(welcomepage);
        welcomepage.style.display = 'flex';
        welcomepage.style.flexDirection = 'column';
        welcomepage.style.justifyContent = 'center';
        welcomepage.style.alignItems = 'center';

        let heading3 = document.createElement('h1');
        welcomepage.appendChild(heading3);
        heading3.textContent = 'Welcome' + ' ' + name[1] + '!';
        heading3.style.color = '#23fb60ff';
        heading3.style.fontSize = '43px'
        welcomepage.style.width = '100%';
        welcomepage.style.height = '580px';
        welcomepage.style.borderRadius = '20px';
        welcomepage.style.backgroundImage = "url('im.jpg')";
        welcomepage.style.backgroundPosition = 'center';
        welcomepage.style.backgroundSize = 'cover';
        welcomepage.style.backgroundRepeat = 'no-repeat';

    }
    else {
        let msg = document.createElement('div');
        formtag2.appendChild(msg);
        msg.style.width = '29%';
        msg.style.height = '40px';
        msg.style.borderRadius = '10px';
        msg.textContent = 'This person is not Registered. Please try Again.';
        msg.style.color = 'red';
        msg.style.fontFamily = 'Arial';
        msg.style.fontSize = '16px';
        msg.style.backgroundColor = 'white';
        msg.style.display = 'flex';
        msg.style.flexDirection = 'column';
        msg.style.justifyContent = 'center';
        msg.style.alignItems = 'center';
        msg.style.border = '2px solid red'
        msg.style.transition = 'opacity 2s ease';
        msg.style.opacity = '1';

        setTimeout(() => {
            msg.style.opacity = '0';
        }, 3000)

    }

}

let cookiestring = document.cookie;

if (cookiestring.includes('username=')) {


    loginpage.style.display = 'block';
    loginpage.style.display = 'flex';
    loginpage.style.flexDirection = 'column';
    loginpage.style.justifyContent = 'center';
    loginpage.style.alignItems = 'center';

    let cookies = document.cookie;

    let name = cookies.split('=');
    console.log(name[0], "Retrived data ", name[1]);

    if (name[1] === nameinput2.value) {
        let welcomepage = document.createElement('div');
        loginpage.style.display = 'none';
        document.body.appendChild(welcomepage);
        welcomepage.style.display = 'flex';
        welcomepage.style.flexDirection = 'column';
        welcomepage.style.justifyContent = 'center';
        welcomepage.style.alignItems = 'center';

        let heading3 = document.createElement('h1');
        welcomepage.appendChild(heading3);
        heading3.textContent = 'Welcome' + ' ' + name[1] + '!';
        heading3.style.fontSize = '43px'

        heading3.style.color = '#23fb60ff';
        welcomepage.style.backgroundImage = "url('im.jpg')";
        welcomepage.style.width = '100%';
        welcomepage.style.height = '580px';
        welcomepage.style.borderRadius = '20px';
        welcomepage.style.backgroundPosition = 'center';
        welcomepage.style.backgroundSize = 'cover';
        welcomepage.style.backgroundRepeat = 'no-repeat';
    }


}
else {
    registerpage.style.display = 'block';
    registerpage.style.display = 'flex';
    registerpage.style.flexDirection = 'column';
    registerpage.style.justifyContent = 'center';
    registerpage.style.alignItems = 'center';
}