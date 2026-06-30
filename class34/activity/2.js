// Aik dafa rules ka object bana liya
const myDefaultSettings = 
{
    path: '/',
    secure: true,
    expires: 7 // 7 din baad expire ho
};

// Function jo sab kuch jorr kar cookie banaye ga
function setCookie(name, data, settings) 
{
    let expiry = new Date();
    expiry.setDate(expiry.getDate() + settings.expires);
    
    // 1. Data ko string banaya (Pack kiya)
    let dataString = JSON.stringify(data);
    
    // 2. Sari settings ko jorr kar aik lambi instruction line banayi
    let cookieString = `${name}=${dataString}; expires=${expiry.toUTCString()}; path=${settings.path}; ${settings.secure ? 'secure' : ''}; SameSite=Strict`;
    
    // 3. Browser ko bhej diya
    document.cookie = cookieString;
}

// --- ISTEMAAL ---
let userData = { user: "Zarnab", id: 101 };

// Ab aap ko bar-bar path aur secure likhnay ki zaroorat nahi!
setCookie('userdatareg', userData, myDefaultSettings);

function getMyCookie(name) 
{
    // 1. Saari cookies ko split kar ke array bana lo
    let cookies = document.cookie.split(';');

    // 2. Array mein loop chalao
    for (let i = 0; i < cookies.length; i++) 
    {
        let cookie = cookies[i].trim(); // Faltu spaces khatam karo

        // 3. Check karo ke kya yeh hamara wala naam hai?
        if (cookie.startsWith(name + '=')) {
            // Naam ke agay wala sara maal (value) nikaal lo
            let cookieValue = cookie.substring(name.length + 1);
            
            // 4. String ko wapas Object mein convert karo
            return JSON.parse(decodeURIComponent(cookieValue));
        }
    }
    return null; // Agar cookie na milay
}

let savedData = getMyCookie('userdatareg');

if (savedData) {
    console.log("Welcome " + savedData.usern); 
    console.log("Email: " + savedData.usere);
} else {
    console.log("Oops! Koi data nahi mila.");
}