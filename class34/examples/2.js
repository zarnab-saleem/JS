function setCookie(name, value, option = {}) 
{
    let stringcookie = `${encodeURIComponent(name)}=${encodeURIComponent(value)}`;
    if (option.expires) {
        stringcookie += `; expires=${option.expires.toUTCString()}`;
    }
    if (option.path) {
        stringcookie += `; path=${option.path}`;
    }
    if (option.domain) {
        stringcookie += `; domain=${option.domain}`;       
    }
    if (option.secure) {
        stringcookie += `; secure`;
    }
    if (option.sameSite) {
        stringcookie += `httponly`;
    }
    document.cookie = stringcookie;
}

function getCookie(name) 
{
    let cookies = document.cookie.split(';');

    for (let index = 0; index < cookies.length; index++) {
        let cookie = cookies[index].trim().split('=');

        if (cookie[0] === name) {
            return decodeURIComponent(cookie[1]);
        }
    }
    return null;
}

let days = 7;
let expiry = new Date();
console.log(expiry);
expiry.setDate(expiry.getDate() + days);

let cookiesettings = {
    expires: expiry,
    path: '/',
    domain: '',
    secure: true,
    sameSite: 'strict',
    httponly: true
    
}

setCookie('aaa' , '111' , cookiesettings)

let cookiedata = getCookie('aaa');
 console.log(cookiedata);