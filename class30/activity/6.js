let mainparent = document.createElement('div');
document.body.appendChild(mainparent);

mainparent.style.display = 'flex';
mainparent.style.flexDirection = 'column';
mainparent.style.width = '360px';
mainparent.style.height = '625px';
mainparent.style.backgroundColor = 'black';
mainparent.style.borderRadius = '20px';

let col1 = document.createElement('div');
mainparent.appendChild(col1);
col1.style.display = 'flex';
col1.style.flexDirection = 'row';
col1.style.width = '360px';
col1.style.height = '20px';
col1.style.borderTopLeftRadius = '20px';
col1.style.borderTopRightRadius = '20px';
col1.style.marginTop = '6px';
col1.style.position = 'fixed';
col1.style.top = '10px';
col1.style.backgroundColor = 'black';

let col1r1 = document.createElement('div');
col1.appendChild(col1r1);
col1r1.style.display = 'flex';
col1r1.style.alignItems = 'center';
col1r1.style.width = '40px';
col1r1.style.height = '20px';
col1r1.style.backgroundColor = 'black';
col1r1.style.marginLeft = '12px';
let tim = document.createElement('p');
col1r1.appendChild(tim);
tim.textContent = '8:02';
tim.style.fontFamily = 'Arial';
tim.style.fontWeight = 'bold'
tim.style.color = 'white';

let col1r2 = document.createElement('div');
col1.appendChild(col1r2);
col1r2.style.display = 'flex';
col1r2.style.alignItems = 'center';
col1r2.style.justifyContent = 'center';

col1r2.style.width = '24px';
col1r2.style.height = '20px';
// col1r2.style.backgroundColor = 'blue';
col1r2.style.marginLeft = '242px';
let imgwifi = document.createElement('img');
col1r2.appendChild(imgwifi);
imgwifi.src = 'wifi-svgrepo-com.svg';
imgwifi.style.width = '16px';

let col1r3 = document.createElement('div');
col1.appendChild(col1r3);
col1r3.style.display = 'flex';
col1r3.style.alignItems = 'center';
col1r3.style.justifyContent = 'center';

col1r3.style.width = '30px';
col1r3.style.height = '20px';
// col1r3.style.backgroundColor = 'red';
col1r3.style.borderTopRightRadius = '20px'
let battery = document.createElement('img');
col1r3.appendChild(battery);
battery.src = 'battery-full-horizontal-svgrepo-com.svg';
battery.style.width = '28px';
battery.style.height = '36px';

let whatsapp = document.createElement('div');
mainparent.appendChild(whatsapp);
whatsapp.style.display = 'flex';
whatsapp.style.flexDirection = 'column';
whatsapp.style.width = '360px';
whatsapp.style.height = '520px';
// whatsapp.style.backgroundColor = 'blue';
whatsapp.style.marginTop = '10px';

let wc1 = document.createElement('div');
whatsapp.appendChild(wc1);
wc1.style.display = 'flex';
wc1.style.flexDirection = 'row';
wc1.style.alignItems = 'center';
wc1.style.justifyContent = 'center';
// wc1.style.position = 'fixed'
wc1.style.width = '360px';
wc1.style.height = '40px';
wc1.style.position = 'fixed';
wc1.style.top = '40px';
wc1.style.backgroundColor = 'black';


let wc1r1 = document.createElement('div');
wc1.appendChild(wc1r1);
wc1r1.style.display = 'flex';
wc1r1.style.flexDirection = 'row';
wc1r1.style.alignItems = 'center';
wc1r1.style.marginLeft = '7px';
wc1r1.style.width = '190px';
wc1r1.style.height = '40px';
wc1r1.style.backgroundColor = 'black';
let textw = document.createElement('h1');
wc1r1.appendChild(textw);
textw.textContent = 'WhatsApp';
textw.style.fontFamily = 'Arial';
// textw.style.fontWeight = 'bold';
textw.style.fontSize = '23px';
textw.style.color = 'white';

let wc1r2 = document.createElement('div');
wc1.appendChild(wc1r2);
wc1r2.style.display = 'flex';
wc1r2.style.flexDirection = 'row';
wc1r2.style.alignItems = 'center';
wc1r2.style.marginLeft = '82px';
wc1r2.style.width = '40px';
wc1r2.style.height = '40px';
wc1r2.style.backgroundColor = 'black';
let camera = document.createElement('img');
wc1r2.appendChild(camera);
camera.src = 'camera.png';
camera.style.width = '20px';
wc1r2.style.justifyContent = 'center';

let wc1r3 = document.createElement('div');
wc1.appendChild(wc1r3);
wc1r3.style.display = 'flex';
wc1r3.style.flexDirection = 'row';
wc1r3.style.alignItems = 'center';
wc1r3.style.justifyContent = 'center';
// wc1r3.style.marginLeft = '5px';
wc1r3.style.width = '40px';
wc1r3.style.height = '40px';
wc1r3.style.backgroundColor = 'black';
let dots1 = document.createElement('img');
wc1r3.appendChild(dots1);
dots1.src = 'dots.png';
dots1.style.width = '20px';

let wc2 = document.createElement('div');
whatsapp.appendChild(wc2);
wc2.style.width = '360px';
wc2.style.height = '60px';
 wc2.style.backgroundColor = 'black';
wc2.style.position = 'fixed';
wc2.style.top = '73px';


let wc2r1 = document.createElement('div');
wc2.appendChild(wc2r1);
wc2r1.style.width = '335px';
wc2r1.style.display = 'flex';
wc2r1.style.flexDirection = 'row';
// wc2r1.style.justifyContent = 'center';
// wc2r1.style.alignItems = 'center';
wc2r1.style.height = '45px';
wc2r1.style.backgroundColor = '#383735';
wc2r1.style.borderRadius = '23px';
// wc2r1.style.marginLeft = '10px';
wc2r1.style.marginTop = '15px';
wc2r1.style.marginLeft = '7px';

let wc2r1r1 = document.createElement('div');
wc2r1.appendChild(wc2r1r1);
wc2r1r1.style.width = '25px';
wc2r1r1.style.height = '25px';
wc2r1r1.style.backgroundColor = '';
wc2r1r1.style.position = 'relative';
wc2r1r1.style.left = '21px';
wc2r1r1.style.top = '13px';
let sericon = document.createElement('img');
wc2r1r1.appendChild(sericon);
sericon.src = 'loupe.png';
sericon.style.width = '20px';
let search = document.createElement('div');
wc2r1.appendChild(search);
search.textContent = 'Ask Meta AI or Search';
search.style.fontFamily = 'Arial';
search.style.fontSize = '17px';
search.style.color = '#858481ff';
search.style.marginTop = '15px';
search.style.marginLeft = '29px';


let wc3 = document.createElement('div');
whatsapp.appendChild(wc3);
wc3.style.display = 'flex';
wc3.style.flexDirection = 'column';
wc3.style.alignItems = 'center';
wc3.style.justifyContent = 'center';
wc3.style.rowGap = '14px';
wc3.style.height = '495px';
wc3.style.width = '335px';
wc3.style.backgroundColor = 'black';
wc3.style.marginLeft = '15px';
wc3.style.marginTop = '128px';


import users from "./6.json" with { type: "json" };

users.chatsdata.forEach((item) => 
{
    let pphoto = item.profilephoto;
    let pname = item.name;
    let recmsg = item.recentmsg;
    let ltime = item.lasttime;

    let chatsstructure = document.createElement('div');
    wc3.appendChild(chatsstructure);
    chatsstructure.style.display = 'flex';
    chatsstructure.style.flexDirection = 'row';
    chatsstructure.style.columnGap = '5px';

    chatsstructure.style.columnGap = '13px';
    chatsstructure.style.alignItems = 'center';
    chatsstructure.style.width = '100%';
    chatsstructure.style.height = '50px';
    // chatsstructure.style.backgroundColor = 'red';

    let chatr1 = document.createElement('div');
    chatsstructure.appendChild(chatr1);
    chatr1.style.display = 'flex';
    chatr1.style.flexDirection = 'row';
    chatr1.style.justifyContent = 'center';
    chatr1.style.alignItems = 'center';
    chatr1.style.width = '15%';
    chatr1.style.height = '50px';
    // chatr1.style.backgroundColor = 'gray';
    chatr1.style.borderRadius = '40px';
    let profilephoto = document.createElement('img');
    chatr1.appendChild(profilephoto);
    profilephoto.src = pphoto;
    profilephoto.style.width = '100%';
    profilephoto.style.height = '100%';
    profilephoto.style.borderRadius = '50px';

    let chatr2 = document.createElement('div');
    chatsstructure.appendChild(chatr2);
    chatr2.style.display = 'flex';
    chatr2.style.flexDirection = 'column';
    chatr2.style.justifyContent = 'center';
    chatr2.style.alignItems = 'center';
    chatr2.style.width = '55%';
    chatr2.style.height = '39px';
    // chatr2.style.backgroundColor = 'green';

    let personname = document.createElement('div');
    chatr2.appendChild(personname);
    personname.style.display = 'flex';
    // personname.style.flexDirection = 'row';
    // personname.style.justifyContent = 'center';
    personname.style.alignItems = 'center';
    personname.style.width = '100%';
    personname.style.height = '20px';
    // personname.style.backgroundColor = 'blue';
    personname.textContent = pname;
    personname.style.fontFamily = 'Arial';
    personname.style.fontSize = '16px';
    personname.style.color = 'white';
    personname.style.fontWeight = '14px';

    let recentrmsg = document.createElement('div');
    chatr2.appendChild(recentrmsg);
    recentrmsg.style.display = 'flex';
    // personname.style.flexDirection = 'row';
    // recenrmsg.style.justifyContent = 'center';
    recentrmsg.style.alignItems = 'center';
    recentrmsg.style.width = '100%';
    recentrmsg.style.height = '20px';
    // recentrmsg.style.backgroundColor = 'green';
    recentrmsg.textContent = recmsg;
    recentrmsg.style.fontFamily = 'Arial';
    recentrmsg.style.fontSize = '13px';
    recentrmsg.style.color = '#828584';

    let chatr3 = document.createElement('div');
    chatsstructure.appendChild(chatr3);
    chatr3.style.display = 'flex';
    chatr3.style.flexDirection = 'row';
    chatr3.style.justifyContent = 'end';
    // chatr3.style.alignItems = 'center';
    chatr3.style.width = '18%';
    chatr3.style.height = '38px';
    // chatr3.style.backgroundColor = 'yellow';
    chatr3.textContent = ltime;
    chatr3.style.fontFamily = 'Arial';
    chatr3.style.fontSize = '13px';
    chatr3.style.color = '#828584';

});

let updatessec = document.createElement('div');
mainparent.appendChild(updatessec);
updatessec.style.display = 'flex';
updatessec.style.display = 'none';
updatessec.style.flexDirection = 'column';
updatessec.style.alignItems = 'center';
updatessec.style.width = '360px';
updatessec.style.height = '580px';
updatessec.style.marginTop = '40px';
updatessec.style.marginTop = '10px'
updatessec.style.backgroundColor = 'black';
updatessec.style.borderRadius = '20px'

let uc1 = document.createElement('div');
updatessec.appendChild(uc1);
uc1.style.display = 'flex';
uc1.style.flexDirection = 'row';
uc1.style.columnGap = '12px';
uc1.style.justifyContent = 'center';
uc1.style.alignItems = 'center';
uc1.style.width = '340px';
uc1.style.height = '40px';
uc1.style.backgroundColor = 'black';
uc1.style.marginTop = '20px'

let uc1r1 = document.createElement('div');
uc1.appendChild(uc1r1);
uc1r1.style.display = 'flex';
uc1r1.style.flexDirection = 'row';
// uc1r1.style.justifyContent = 'center';
uc1r1.style.alignItems = 'center';
uc1r1.style.width = '264px';
uc1r1.style.height = '30px';
uc1r1.textContent = 'Updates';
uc1r1.style.fontFamily = 'Arial';
uc1r1.style.fontSize = '26px';
uc1r1.style.fontWeight = '23px';
uc1r1.style.color = 'white';

let uc1r2 = document.createElement('div');
uc1.appendChild(uc1r2);
uc1r2.style.display = 'flex';
uc1r2.style.flexDirection = 'row';
uc1r2.style.justifyContent = 'center';
uc1r2.style.alignItems = 'center';
uc1r2.style.width = '30px';
uc1r2.style.height = '30px';
let upsearch = document.createElement('img');
uc1r2.appendChild(upsearch);
upsearch.src = 'search.png';
upsearch.style.width = '23px'

let uc1r3 = document.createElement('div');
uc1.appendChild(uc1r3);
uc1r3.style.display = 'flex';
uc1r3.style.flexDirection = 'row';
uc1r3.style.justifyContent = 'center';
uc1r3.style.alignItems = 'center';
uc1r3.style.width = '30px';
uc1r3.style.height = '30px';
let updots = document.createElement('img');
uc1r3.appendChild(updots);
updots.src = 'dots.png';
updots.style.width = '24px';

let uc2 = document.createElement('div');
updatessec.appendChild(uc2);
uc2.style.display = 'flex';
uc2.style.flexDirection = 'row';
uc2.style.alignItems = 'center';
uc2.style.width = '340px';
uc2.style.height = '40px';
uc2.textContent = 'Status';
uc2.style.fontFamily = 'Arial';
uc2.style.fontSize = '22px';
uc2.style.fontWeight = '19px';
uc2.style.color = 'white';
// uc2.style.marginTop = '10px'

let uc3 = document.createElement('div');
updatessec.appendChild(uc3);
uc3.style.display = 'flex';
uc3.style.columnGap = '3px';

uc3.style.flexDirection = 'row';
uc3.style.alignItems = 'center';
uc3.style.justifyContent = 'center';
uc3.style.width = '350px';
uc3.style.height = '145px';



users.statusdata.forEach((items) => {

    let statusphoto = items.sphoto;
    let statusdp = items.dp;
    let sn = items.stn;
    let statuscard = document.createElement('div');
    uc3.appendChild(statuscard);
    statuscard.style.width = '80px';
    statuscard.style.height = '140px';
    statuscard.style.backgroundColor = 'blue';
    statuscard.style.borderRadius = '18px';
    statuscard.style.backgroundImage = `url(${statusphoto})`;
    statuscard.style.backgroundSize = 'cover';
    statuscard.style.backgroundPosition = 'center';
    statuscard.style.backgroundRepeat = 'no-repeat';

    let stdp = document.createElement('div');
    statuscard.appendChild(stdp);
    stdp.style.width = '40px';
    stdp.style.height = '40px';
    stdp.style.backgroundColor = 'blue';
    stdp.style.borderRadius = '58px';
    stdp.style.position = 'relative';
    stdp.style.top = '5px';
    stdp.style.left = '6px';
    stdp.style.border = '3px solid #4cef80ff'
    stdp.style.backgroundImage = `url(${statusdp})`;
    stdp.style.backgroundSize = 'cover';
    stdp.style.backgroundPosition = 'center';
    stdp.style.backgroundRepeat = 'no-repeat';

    let stname = document.createElement('div');
    statuscard.appendChild(stname);
    stname.style.width = '100%';
    stname.style.height = '30px';
    stname.style.backgroundColor = '';
    stname.style.position = 'relative';
    stname.style.top = '72px';
    stname.style.color = 'white';
    stname.style.fontFamily = 'Arial';
    stname.style.fontWeight = 'bold'
    stname.textContent = sn;

});

let uc4 = document.createElement('div');
updatessec.appendChild(uc4);
uc4.style.display = 'flex';
uc4.style.columnGap = '106px';
uc4.style.flexDirection = 'row';
uc4.style.alignItems = 'center';
uc4.style.width = '350px';
uc4.style.height = '34px';
uc4.style.marginTop = '14px';

let uc4r1 = document.createElement('div');
uc4.appendChild(uc4r1);
uc4r1.style.display = 'flex';
uc4r1.style.flexDirection = 'row';
uc4r1.style.alignItems = 'center';
uc4r1.style.width = '130px';
uc4r1.style.height = '24px';
uc4r1.style.color = 'white';
uc4r1.style.fontFamily = 'Arial';
uc4r1.style.fontWeight = '19px';
uc4r1.style.fontSize = '23px';
uc4r1.textContent = 'Channels';

let uc4r2 = document.createElement('div');
uc4.appendChild(uc4r2);
uc4r2.style.display = 'flex';
uc4r2.style.flexDirection = 'row';
uc4r2.style.alignItems = 'center';
uc4r2.style.justifyContent = 'center';
uc4r2.style.width = '104px';
uc4r2.style.height = '37px';
uc4r2.style.backgroundColor = '#2f2e2eff';
uc4r2.style.color = 'white';
uc4r2.style.fontFamily = 'Arial';
uc4r2.style.fontWeight = '16px';
uc4r2.textContent = 'Explore';
uc4r2.style.borderRadius = '19px';


let uc5 = document.createElement('div');
updatessec.appendChild(uc5);
uc5.style.display = 'flex';
uc5.style.flexDirection = 'column';
uc5.style.rowGap = '10px';
uc5.style.alignItems = 'center';
uc5.style.justifyContent = 'center';

uc5.style.width = '350px';
uc5.style.height = '279px';
uc5.style.marginTop = '6px';
uc5.style.backgroundColor = 'black';

users.updatesdata.forEach((item) => {

    let upprofilephoto = item.uprofilephoto;
    let upname = item.uname;
    let uprecentmsg = item.urecentmsg;
    let uplasttime = item.ulasttime;


    let updatechat = document.createElement('div');
    uc5.appendChild(updatechat);
    updatechat.style.display = 'flex';
    updatechat.style.flexDirection = 'row';
    updatechat.style.columnGap = '10px';
    updatechat.style.alignItems = 'center';
    updatechat.style.width = '100%';
    updatechat.style.height = '59px';

    let uchatr1 = document.createElement('div');
    updatechat.appendChild(uchatr1);
    uchatr1.style.display = 'flex';
    uchatr1.style.flexDirection = 'row';
    uchatr1.style.justifyContent = 'center';
    uchatr1.style.alignItems = 'center';
    uchatr1.style.width = '15%';
    uchatr1.style.height = '50px';
    uchatr1.style.borderRadius = '40px';
    let uprofilephoto = document.createElement('img');
    uchatr1.appendChild(uprofilephoto);
    uprofilephoto.src = upprofilephoto;
    uprofilephoto.style.width = '100%';
    uprofilephoto.style.height = '100%';
    uprofilephoto.style.borderRadius = '50px';


    let uchatr2 = document.createElement('div');
    updatechat.appendChild(uchatr2);
    uchatr2.style.display = 'flex';
    uchatr2.style.flexDirection = 'column';
    uchatr2.style.justifyContent = 'center';
    uchatr2.style.alignItems = 'center';
    uchatr2.style.width = '55%';
    uchatr2.style.height = '39px';

    let upersonname = document.createElement('div');
    uchatr2.appendChild(upersonname);
    upersonname.style.display = 'flex';
    upersonname.style.alignItems = 'center';
    upersonname.style.width = '100%';
    upersonname.style.height = '20px';
    upersonname.textContent = upname;
    upersonname.style.fontFamily = 'Arial';
    upersonname.style.fontSize = '16px';
    upersonname.style.color = 'white';
    upersonname.style.fontWeight = '14px';

    let urecentrmsg = document.createElement('div');
    uchatr2.appendChild(urecentrmsg);
    urecentrmsg.style.display = 'flex';
    urecentrmsg.style.alignItems = 'center';
    urecentrmsg.style.width = '100%';
    urecentrmsg.style.height = '20px';
    urecentrmsg.textContent = uprecentmsg;
    urecentrmsg.style.fontFamily = 'Arial';
    urecentrmsg.style.fontSize = '13px';
    urecentrmsg.style.color = '#828584';

    let uchatr3 = document.createElement('div');
    updatechat.appendChild(uchatr3);
    uchatr3.style.display = 'flex';
    uchatr3.style.flexDirection = 'row';
    uchatr3.style.justifyContent = 'end';
    uchatr3.style.width = '20%';
    uchatr3.style.height = '38px';
    uchatr3.textContent = uplasttime;
    uchatr3.style.fontFamily = 'Arial';
    uchatr3.style.fontSize = '13px';
    uchatr3.style.color = '#828584';

});

let community = document.createElement('div');
mainparent.appendChild(community)
community.style.display = 'flex';
community.style.display = 'none';
community.style.flexDirection = 'column';
community.style.alignItems = 'center';
community.style.width = '360px';
community.style.height = '500px';
community.style.marginTop = '70px';
community.style.backgroundColor = 'black';

let comc1 = document.createElement('div');
community.appendChild(comc1);
comc1.style.display = 'flex';
comc1.style.flexDirection = 'row';
comc1.style.columnGap = '58px';
comc1.style.alignItems = 'center';
comc1.style.justifyContent = 'center';
comc1.style.width = '360px';
comc1.style.height = '40px';
comc1.style.position = 'fixed';
comc1.style.top = '25px';
comc1.style.backgroundColor = 'black';
comc1.style.marginTop = '20px'

let comc1r1 = document.createElement('div');
comc1.appendChild(comc1r1);
comc1r1.style.display = 'flex';
comc1r1.style.flexDirection = 'row';
comc1r1.style.alignItems = 'center';
// comc1r1.style.justifyContent = 'center';
comc1r1.style.width = '70%';
comc1r1.style.height = '24px';
comc1r1.textContent = 'Communities';
comc1r1.style.fontFamily = 'Arial';
comc1r1.style.fontSize = '24px';
comc1r1.style.color = 'white';

let comc1r2 = document.createElement('div');
comc1.appendChild(comc1r2);
comc1r2.style.display = 'flex';
comc1r2.style.flexDirection = 'row';
comc1r2.style.alignItems = 'center';
comc1r2.style.justifyContent = 'center';
comc1r2.style.width = '10%';
comc1r2.style.height = '24px';
let comdots = document.createElement('img');
comc1r2.appendChild(comdots);
comdots.src = 'dots.png';
comdots.style.width = '23px';

let comc2 = document.createElement('div');
community.appendChild(comc2);
comc2.style.display = 'flex';
comc2.style.flexDirection = 'row';
comc2.style.columnGap = '6px';
comc2.style.alignItems = 'center';
comc2.style.justifyContent = 'center';
comc2.style.width = '360px';
comc2.style.height = '80px';


let comc2r1 = document.createElement('div');
comc2.appendChild(comc2r1);
comc2r1.style.display = 'flex';
comc2r1.style.flexDirection = 'row';
comc2r1.style.alignItems = 'center';
comc2r1.style.justifyContent = 'center';
comc2r1.style.width = '16%';
comc2r1.style.height = '54px';
comc2r1.style.borderRadius = '10px';
// comc2r1.style.marginLeft = '1px';

let comiconpeople = document.createElement('img');
comc2r1.appendChild(comiconpeople);
comiconpeople.src = 'people.png';
comiconpeople.style.width = '20px';
comiconpeople.style.width = '34px';
comc2r1.style.backgroundColor = 'gray';


let comc2r2 = document.createElement('div');
comc2.appendChild(comc2r2);
comc2r2.style.display = 'flex';
comc2r2.style.flexDirection = 'row';
comc2r2.style.alignItems = 'center';
// comc2r2.style.justifyContent = 'center';
comc2r2.style.width = '69%';
comc2r2.style.height = '24px';
comc2r2.textContent = 'New Community';
comc2r2.style.fontFamily = 'Arial';
comc2r2.style.fontSize = '20px';
comc2r2.style.color = 'white';

let comc2r3 = document.createElement('div');
comc2.appendChild(comc2r3);
comc2r3.style.position = 'relative';
comc2r3.style.top = '17px';
comc2r3.style.right = '282px';
comc2r3.style.width = '23px';
comc2r3.style.height = '23px';
comc2r3.style.borderRadius = '50px';
comc2r3.style.border = '2px solid black';
comc2r3.style.backgroundColor = 'lightgreen';
comc2r3.style.display = 'flex';
comc2r3.style.flexDirection = 'row';

comc2r3.style.alignItems = 'center';
comc2r3.style.justifyContent = 'center';
let plus = document.createElement('img');
comc2r3.appendChild(plus);
plus.style.width = '15px';
plus.src = 'add.png';

let comc3 = document.createElement('div');
community.appendChild(comc3);
comc3.style.display = 'flex';
comc3.style.flexDirection = 'row';
comc3.style.columnGap = '6px';
comc3.style.alignItems = 'center';
comc3.style.justifyContent = 'center';
comc3.style.width = '360px';
comc3.style.height = '80px';


let comc3r1 = document.createElement('div');
comc3.appendChild(comc3r1);
comc3r1.style.display = 'flex';
comc3r1.style.flexDirection = 'row';
comc3r1.style.alignItems = 'center';
comc3r1.style.justifyContent = 'center';
comc3r1.style.width = '15%';
comc3r1.style.height = '54px';
comc3r1.style.borderRadius = '10px';
// comc2r1.style.marginLeft = '1px';
let comimg = document.createElement('img');
comc3r1.appendChild(comimg);
comimg.src = 'handsom.jfif';
comimg.style.width = '100%';
comimg.style.height = '100%';
comimg.style.borderRadius = '10px'

let comc3r2 = document.createElement('div');
comc3.appendChild(comc3r2);
comc3r2.style.display = 'flex';
comc3r2.style.flexDirection = 'row';
comc3r2.style.alignItems = 'center';
// comc2r2.style.justifyContent = 'center';
comc3r2.style.width = '79%';
comc3r2.style.height = '24px';
comc3r2.textContent = 'VU 2026 Admission Info ,Study...';
comc3r2.style.fontFamily = 'Arial';
comc3r2.style.fontSize = '19px';
comc3r2.style.color = 'white';


let comc4 = document.createElement('div');
community.appendChild(comc4);
comc4.style.display = 'flex';
comc4.style.flexDirection = 'row';
comc4.style.columnGap = '6px';
comc4.style.alignItems = 'center';
comc4.style.justifyContent = 'center';
comc4.style.width = '360px';
comc4.style.height = '80px';
comc4.style.borderTop = '1px solid gray '


let comc4r1 = document.createElement('div');
comc4.appendChild(comc4r1);
comc4r1.style.display = 'flex';
comc4r1.style.flexDirection = 'row';
comc4r1.style.alignItems = 'center';
comc4r1.style.justifyContent = 'center';
comc4r1.style.width = '14%';
comc4r1.style.height = '50px';
comc4r1.style.borderRadius = '10px';
// comc2r1.style.marginLeft = '1px';
let comannousment = document.createElement('img');
comc4r1.appendChild(comannousment);
comannousment.src = 'announcement.png';
comannousment.style.width = '30px';
comc4r1.style.backgroundColor = '#69e3e1ff';

let comc4r2 = document.createElement('div');
comc4.appendChild(comc4r2);
comc4r2.style.display = 'flex';
comc4r2.style.flexDirection = 'column';
comc4r2.style.alignItems = 'center';
comc4r2.style.justifyContent = 'center';
comc4r2.style.width = '74%';
comc4r2.style.height = '50px';

let annuc = document.createElement('div');
comc4r2.appendChild(annuc);
annuc.style.width = '100%';
annuc.style.height = '25px';
annuc.style.display = 'flex';
annuc.style.flexDirection = 'row';
// annuc.style.justifyContent = 'center';
annuc.style.alignItems = 'center';
annuc.style.columnGap = '45px'

let annucr1 = document.createElement('div');
annuc.appendChild(annucr1);
annucr1.style.width = '60%';
annucr1.style.height = '25px';
annucr1.style.display = 'flex';
annucr1.style.flexDirection = 'row';
annucr1.style.alignItems = 'center';
annucr1.textContent = 'Annoucements';
annucr1.style.fontFamily = ' Arial';
annucr1.style.fontSize = '20px';
annucr1.style.color = 'white';


let annucr2 = document.createElement('div');
annuc.appendChild(annucr2);
annucr2.style.width = '20%';
annucr2.style.height = '25px';
annucr2.style.display = 'flex';
annucr2.style.flexDirection = 'row';
annucr2.style.alignItems = 'center';
annucr2.textContent = '08:20 am';
annucr2.style.fontFamily = ' Arial';
annucr2.style.fontSize = '12px';
annucr2.style.color = '#b0b7b7ff';

let commsg = document.createElement('div');
comc4r2.appendChild(commsg);
commsg.style.width = '100%';
commsg.style.height = '25px';
commsg.style.display = 'flex';
commsg.style.flexDirection = 'row';
// annuc.style.justifyContent = 'center';
commsg.style.alignItems = 'center';
commsg.style.columnGap = '45px'
commsg.textContent = 'hi hoow are you plz focus on studies';
commsg.style.fontFamily = ' Arial';
commsg.style.fontSize = '14px';
commsg.style.color = '#b0b7b7ff';


let calls = document.createElement('div');
mainparent.appendChild(calls);
calls.style.display = 'flex';
calls.style.display = 'none';
calls.style.flexDirection = 'column';
calls.style.alignItems = 'center';
calls.style.justifyContent = 'center';

calls.style.rowGap = '10px';
calls.style.width = '360px';
calls.style.height = '500px';
calls.style.marginTop = '60px';
calls.style.backgroundColor = 'black';

let cc1 = document.createElement('div');
calls.appendChild(cc1);
cc1.style.display = 'flex';
cc1.style.flexDirection = 'row';
cc1.style.alignItems = 'center';
cc1.style.columnGap = '9px';
cc1.style.width = '360px';
cc1.style.height = '28px';
cc1.style.position = 'fixed';
cc1.style.top = '26px';
cc1.style.backgroundColor = 'black';
cc1.style.marginTop = '18px';

let cc1r1 = document.createElement('div');
cc1.appendChild(cc1r1);
cc1r1.style.display = 'flex';
cc1r1.style.flexDirection = 'row';
cc1r1.style.alignItems = 'center';
cc1r1.style.width = '270px';
cc1r1.style.height = '25px';
cc1r1.textContent = 'Calls';
cc1r1.style.fontFamily = 'Arial';
cc1r1.style.color = 'white';
cc1r1.style.fontWeight = '26px';
cc1r1.style.fontSize = '26px';
cc1r1.style.marginLeft = '8px';

let cc1r2 = document.createElement('div');
cc1.appendChild(cc1r2);
cc1r2.style.display = 'flex';
cc1r2.style.flexDirection = 'row';
cc1r2.style.alignItems = 'center';
cc1r2.style.justifyContent = 'end';
cc1r2.style.width = '30px';
cc1r2.style.height = '25px';
let cser = document.createElement('img');
cc1r2.appendChild(cser);
cser.src = 'search.png';
cser.style.width = '20px';

let cc1r3 = document.createElement('div');
cc1.appendChild(cc1r3);
cc1r3.style.display = 'flex';
cc1r3.style.flexDirection = 'row';
cc1r3.style.alignItems = 'center';
cc1r3.style.width = '20px';
cc1r3.style.height = '25px';
cc1r2.style.justifyContent = 'end';
let cdots = document.createElement('img');
cc1r3.appendChild(cdots);
cdots.src = 'dots.png';
cdots.style.width = '25px';

let cc2 = document.createElement('div');
calls.appendChild(cc2);
cc2.style.width = '100%';
cc2.style.height = '70px';
cc2.style.display = 'flex';
cc2.style.flexDirection = 'row';
cc2.style.columnGap = '10px';
cc2.style.justifyContent = 'center';
cc2.style.alignItems = 'center';

let cc2r1 = document.createElement('div');
cc2.appendChild(cc2r1);
cc2r1.style.width = '19%';
cc2r1.style.height = '68px';
cc2r1.style.borderRadius = '50px';
cc2r1.style.backgroundColor = '#282928';
cc2r1.style.display = 'flex';
cc2r1.style.flexDirection = 'row';
cc2r1.style.columnGap = '10px';
cc2r1.style.justifyContent = 'center';
cc2r1.style.alignItems = 'center';
let cicon = document.createElement('img');
cc2r1.appendChild(cicon);
cicon.src = 'phone-call.png';
cicon.style.width = '24px';

let cc2r2 = document.createElement('div');
cc2.appendChild(cc2r2);
cc2r2.style.width = '19%';
cc2r2.style.height = '68px';
cc2r2.style.borderRadius = '50px';
cc2r2.style.backgroundColor = '#282928';
cc2r2.style.display = 'flex';
cc2r2.style.flexDirection = 'row';
cc2r2.style.columnGap = '10px';
cc2r2.style.justifyContent = 'center';
cc2r2.style.alignItems = 'center';
let cshedule = document.createElement('img');
cc2r2.appendChild(cshedule);
cshedule.src = 'shedule.png';
cshedule.style.width = '24px';

let cc2r3 = document.createElement('div');
cc2.appendChild(cc2r3);
cc2r3.style.width = '19%';
cc2r3.style.height = '68px';
cc2r3.style.borderRadius = '50px';
cc2r3.style.backgroundColor = '#282928';
cc2r3.style.display = 'flex';
cc2r3.style.flexDirection = 'row';
cc2r3.style.columnGap = '10px';
cc2r3.style.justifyContent = 'center';
cc2r3.style.alignItems = 'center';
let ckeypad = document.createElement('img');
cc2r3.appendChild(ckeypad);
ckeypad.src = 'dial-pad.png';
ckeypad.style.width = '24px';

let cc2r4 = document.createElement('div');
cc2.appendChild(cc2r4)
cc2r4.style.width = '19%';
cc2r4.style.height = '68px';
cc2r4.style.borderRadius = '50px';
cc2r4.style.backgroundColor = '#282928';
cc2r4.style.display = 'flex';
cc2r4.style.flexDirection = 'row';
cc2r4.style.columnGap = '10px';
cc2r4.style.justifyContent = 'center';
cc2r4.style.alignItems = 'center';
let cheart = document.createElement('img');
cc2r4.appendChild(cheart);
cheart.src = 'heart.png';
cheart.style.width = '24px';

let cc3 = document.createElement('div');
calls.appendChild(cc3);
cc3.style.width = '100%';
cc3.style.height = '20px';
cc3.style.display = 'flex';
cc3.style.flexDirection = 'row';
cc3.style.columnGap = '10px';
cc3.style.justifyContent = 'center';
cc3.style.alignItems = 'center';

let cc3r1 = document.createElement('div');
cc3.appendChild(cc3r1);
cc3r1.style.width = '20%';
cc3r1.style.height = '20px';
cc3r1.style.display = 'flex';
cc3r1.style.flexDirection = 'row';
cc3r1.style.columnGap = '10px';
cc3r1.style.justifyContent = 'center';
cc3r1.style.alignItems = 'center';
cc3r1.style.fontFamily = 'Arial';
cc3r1.style.fontSize = '17px';
cc3r1.style.color = '#898c8a';
cc3r1.style.fontWeight = '18px';
cc3r1.textContent = 'Calls';


let cc3r2 = document.createElement('div');
cc3.appendChild(cc3r2);
cc3r2.style.width = '20%';
cc3r2.style.height = '20px';
cc3r2.style.display = 'flex';
cc3r2.style.flexDirection = 'row';
cc3r2.style.columnGap = '10px';
cc3r2.style.justifyContent = 'center';
cc3r2.style.alignItems = 'center';
cc3r2.style.fontFamily = 'Arial';
cc3r2.style.fontSize = '17px';
cc3r2.style.color = '#898c8a';
cc3r2.style.fontWeight = '18px';
cc3r2.textContent = 'Shedule';

let cc3r3 = document.createElement('div');
cc3.appendChild(cc3r3);
cc3r3.style.width = '20%';
cc3r3.style.height = '20px';
cc3r3.style.display = 'flex';
cc3r3.style.flexDirection = 'row';
cc3r3.style.columnGap = '10px';
cc3r3.style.justifyContent = 'center';
cc3r3.style.alignItems = 'center';
cc3r3.style.fontFamily = 'Arial';
cc3r3.style.fontSize = '17px';
cc3r3.style.color = '#898c8a';
cc3r3.style.fontWeight = '18px';
cc3r3.textContent = 'Keypad';

let cc3r4 = document.createElement('div');
cc3.appendChild(cc3r4);
cc3r4.style.width = '20%';
cc3r4.style.height = '20px';
cc3r4.style.display = 'flex';
cc3r4.style.flexDirection = 'row';
cc3r4.style.columnGap = '10px';
cc3r4.style.justifyContent = 'center';
cc3r4.style.alignItems = 'center';
cc3r4.style.fontFamily = 'Arial';
cc3r4.style.fontSize = '17px';
cc3r4.style.color = '#898c8a';
cc3r4.style.fontWeight = '18px';
cc3r4.textContent = 'Favourits';


let cc4 = document.createElement('div');
calls.appendChild(cc4);
cc4.style.width = '95%';
cc4.style.height = '20px';
cc4.style.display = 'flex';
cc4.style.flexDirection = 'row';
cc4.style.columnGap = '10px';
// cc4.style.justifyContent = 'center';
cc4.style.alignItems = 'center';
cc4.textContent = 'Recent';
cc4.style.fontFamily = 'Arial';
cc4.style.fontSize = '21px';
cc4.style.color = 'white';
cc4.style.fontWeight = '23px';
cc4.style.marginLeft = '7px'


let cc5 = document.createElement('div');
calls.appendChild(cc5);
cc5.style.width = '100%';
cc5.style.height = '355px';
cc5.style.display = 'flex';
cc5.style.flexDirection = 'column';
cc5.style.rowGap = '10px';
cc5.style.marginTop = '3px'

cc5.style.columnGap = '10px';
cc5.style.justifyContent = 'center';
cc5.style.alignItems = 'center';
// cc5.style.backgroundColor = 'black';

users.callsdata.forEach((item) => {
    let cphoto = item.cprofilephoto;
    let cname = item.cname;
    let ci = item.crecicon;
    let crmsg = item.crecmsg;
    let cali = item.callic;

    let callstructure = document.createElement('div');
    cc5.appendChild(callstructure);
    callstructure.style.display = 'flex';
    callstructure.style.flexDirection = 'row';
    callstructure.style.columnGap = '10px';
    callstructure.style.alignItems = 'center';
    callstructure.style.width = '90%';
    callstructure.style.height = '50px';
    // callstructure.style.backgroundColor = 'red';

    let callr1 = document.createElement('div');
    callstructure.appendChild(callr1);
    callr1.style.display = 'flex';
    callr1.style.flexDirection = 'row';
    callr1.style.justifyContent = 'center';
    callr1.style.alignItems = 'center';
    callr1.style.width = '15%';
    callr1.style.height = '50px';
    // callr1.style.backgroundColor = 'gray';
    callr1.style.borderRadius = '40px';
    let cprofilephoto = document.createElement('img');
    callr1.appendChild(cprofilephoto);
    cprofilephoto.src = cphoto;
    cprofilephoto.style.width = '100%';
    cprofilephoto.style.height = '100%';
    cprofilephoto.style.borderRadius = '50px';


    let callr2 = document.createElement('div');
    callstructure.appendChild(callr2);
    callr2.style.display = 'flex';
    callr2.style.flexDirection = 'column';
    callr2.style.justifyContent = 'center';
    callr2.style.alignItems = 'center';
    callr2.style.width = '65%';
    callr2.style.height = '39px';
    // callr2.style.backgroundColor = 'green';

    let cpersonname = document.createElement('div');
    callr2.appendChild(cpersonname);
    cpersonname.style.display = 'flex';
    // personname.style.flexDirection = 'row';
    // personname.style.justifyContent = 'center';
    cpersonname.style.alignItems = 'center';
    cpersonname.style.width = '100%';
    cpersonname.style.height = '20px';
    // cpersonname.style.backgroundColor = 'blue';
    cpersonname.textContent = cname;
    cpersonname.style.fontFamily = 'Arial';
    cpersonname.style.fontSize = '16px';
    cpersonname.style.color = 'red';
    cpersonname.style.fontWeight = '14px';


    let crecentmsg = document.createElement('div');
    callr2.appendChild(crecentmsg);
    crecentmsg.style.display = 'flex';
    crecentmsg.style.flexDirection = 'row';
    // crecentmsg.style.justifyContent = 'center';
    crecentmsg.style.alignItems = 'center';
    crecentmsg.style.columnGap = '1px'
    crecentmsg.style.width = '100%';
    crecentmsg.style.height = '20px';
    // crecentmsg.style.backgroundColor = 'green';


    let crecmsgr1 = document.createElement('div');
    crecentmsg.appendChild(crecmsgr1);
    crecmsgr1.style.display = 'flex';
    crecmsgr1.style.flexDirection = 'row';
    crecmsgr1.style.justifyContent = 'start';
    crecmsgr1.style.alignItems = 'center';
    crecmsgr1.style.width = '10%';
    crecmsgr1.style.height = '20px';
    // crecmsgr1.style.backgroundColor = 'blue';
    let arrow = document.createElement('img');
    crecmsgr1.appendChild(arrow);
    arrow.src = ci;
    arrow.style.width = '20px'

    let crecmsgr2 = document.createElement('div');
    crecentmsg.appendChild(crecmsgr2);
    crecmsgr2.style.display = 'flex';
    crecmsgr2.style.flexDirection = 'row';
    crecmsgr2.style.alignItems = 'center';
    crecmsgr2.style.width = '60%';
    crecmsgr2.style.height = '20px';
    // crecmsgr2.style.backgroundColor = 'blue';
    crecmsgr2.style.fontFamily = 'Arial';
    crecmsgr2.style.fontSize = '13px';
    crecmsgr2.style.color = '#828584';
    crecmsgr2.textContent = crmsg;

    let callr3 = document.createElement('div');
    callstructure.appendChild(callr3);
    callr3.style.display = 'flex';
    callr3.style.flexDirection = 'row';
    callr3.style.justifyContent = 'end';
    callr3.style.alignItems = 'center';
    callr3.style.width = '11%';
    callr3.style.height = '38px';
    callr3.style.fontFamily = 'Arial';
    callr3.style.fontSize = '13px';
    callr3.style.color = '#828584';
    let calli = document.createElement('img');
    callr3.appendChild(calli);
    calli.src = cali;
    calli.style.width = '20px';

});

let col3 = document.createElement('div');
mainparent.appendChild(col3);
col3.style.display = 'flex';
col3.style.flexDirection = 'row';
col3.style.alignContent = 'center';
col3.style.alignItems = 'center';
col3.style.width = '360px';
col3.style.height = '80px';
col3.style.borderBottomLeftRadius = '20px';
col3.style.borderBottomRightRadius = '20px';
col3.style.marginTop = '4px';
col3.style.backgroundColor = 'black';
col3.style.position = 'fixed';
col3.style.top = '570px';

let c3r1 = document.createElement('div');
col3.appendChild(c3r1);
c3r1.style.display = 'flex';
c3r1.style.flexDirection = 'column';
c3r1.style.alignContent = 'center';
c3r1.style.alignItems = 'center';
c3r1.style.width = '80px';
c3r1.style.height = '90px';

let c3r1c1 = document.createElement('div');
c3r1.appendChild(c3r1c1);
c3r1c1.style.display = 'flex';
c3r1c1.style.flexDirection = 'column';
c3r1c1.style.alignContent = 'center';
c3r1c1.style.alignItems = 'center';
c3r1c1.style.width = '100px';
c3r1c1.style.height = '35px';
c3r1c1.style.marginTop = '15px';
let chaticon = document.createElement('img');
c3r1c1.appendChild(chaticon);
chaticon.src = 'chat-box.png';
chaticon.style.width = '25px';

c3r1.onclick = function displaywhatsapp() {
    whatsapp.style.display = 'flex';
    updatessec.style.display = 'none';
    community.style.display = 'none';
    calls.style.display = 'none';
}

let c3r1c2 = document.createElement('div');
c3r1.appendChild(c3r1c2);
c3r1c2.style.display = 'flex';
c3r1c2.style.flexDirection = 'column';
c3r1c2.style.alignContent = 'center';
c3r1c2.style.alignItems = 'center';
c3r1c2.style.width = '100px';
c3r1c2.style.height = '20px';
let chats = document.createElement('div');
c3r1c2.appendChild(chats);
chats.textContent = 'Chats';
chats.style.fontFamily = 'Arial';
chats.style.fontWeight = ''
chats.style.color = 'white';

let c3r2 = document.createElement('div');
col3.appendChild(c3r2);
c3r2.style.display = 'flex';
c3r2.style.flexDirection = 'column';
c3r2.style.alignContent = 'center';
c3r2.style.alignItems = 'center';
c3r2.style.width = '80px';
c3r2.style.height = '90px';

let c3r2c1 = document.createElement('div');
c3r2.appendChild(c3r2c1);
c3r2c1.style.display = 'flex';
c3r2c1.style.flexDirection = 'column';
c3r2c1.style.alignContent = 'center';
c3r2c1.style.alignItems = 'center';
c3r2c1.style.width = '100px';
c3r2c1.style.height = '35px';
c3r2c1.style.marginTop = '15px';
let updateicon = document.createElement('img');
c3r2c1.appendChild(updateicon);
updateicon.src = 'update.png';
updateicon.style.width = '26px';

c3r2.onclick = function displaywhatsapp() {
    whatsapp.style.display = 'none';
    updatessec.style.display = 'flex';
    community.style.display = 'none';
    calls.style.display = 'none';
}

let c3r2c2 = document.createElement('div');
c3r2.appendChild(c3r2c2);
c3r2c2.style.display = 'flex';
c3r2c2.style.flexDirection = 'column';
c3r2c2.style.alignContent = 'center';
c3r2c2.style.alignItems = 'center';
c3r2c2.style.width = '100px';
c3r2c2.style.height = '20px';
let updates = document.createElement('div');
c3r2c2.appendChild(updates);
updates.textContent = 'Updates';
updates.style.fontFamily = 'Arial';
updates.style.fontWeight = ''
updates.style.color = 'white';

let c3r3 = document.createElement('div');
col3.appendChild(c3r3);
c3r3.style.display = 'flex';
c3r3.style.flexDirection = 'column';
c3r3.style.alignContent = 'center';
c3r3.style.alignItems = 'center';
c3r3.style.width = '110px';
c3r3.style.height = '90px';
// c3r3.style.backgroundColor = 'blue';


c3r3.onclick = function displaywhatsapp() {
    whatsapp.style.display = 'none';
    updatessec.style.display = 'none';
    community.style.display = 'flex';
    calls.style.display = 'none';

}

let c3r3c1 = document.createElement('div');
c3r3.appendChild(c3r3c1);
c3r3c1.style.display = 'flex';
c3r3c1.style.flexDirection = 'column';
c3r3c1.style.alignContent = 'start';
c3r3c1.style.alignItems = 'center';
c3r3c1.style.width = '100px';
c3r3c1.style.height = '35px';
c3r3c1.style.marginTop = '15px';
let comicon = document.createElement('img');
c3r3c1.appendChild(comicon);
comicon.src = 'people.png';
comicon.style.width = '35px';

let c3r3c2 = document.createElement('div');
c3r3.appendChild(c3r3c2);
c3r3c2.style.display = 'flex';
c3r3c2.style.flexDirection = 'column';
c3r3c2.style.alignContent = 'center';
c3r3c2.style.alignItems = 'center';
c3r3c2.style.width = '100px';
c3r3c2.style.height = '20px';
let com = document.createElement('div');
c3r3c2.appendChild(com);
com.textContent = 'communities';
com.style.fontFamily = 'Arial';
com.style.fontWeight = ''
com.style.color = 'white';

let c3r4 = document.createElement('div');
col3.appendChild(c3r4);
c3r4.style.display = 'flex';
c3r4.style.flexDirection = 'column';
c3r4.style.alignContent = 'center';
c3r4.style.alignItems = 'center';
c3r4.style.width = '80px';
c3r4.style.height = '90px';

c3r4.onclick = function displaywhatsapp() {
    whatsapp.style.display = 'none';
    updatessec.style.display = 'none';
    community.style.display = 'none';
    calls.style.display = 'flex';

}

let c3r4c1 = document.createElement('div');
c3r4.appendChild(c3r4c1);
c3r4c1.style.display = 'flex';
c3r4c1.style.flexDirection = 'column';
c3r4c1.style.alignContent = 'end';
c3r4c1.style.alignItems = 'center';
c3r4c1.style.width = '70px';
c3r4c1.style.height = '35px';
c3r4c1.style.marginTop = '15px';
let callicon = document.createElement('img');
c3r4c1.appendChild(callicon);
callicon.src = 'phone-call.png';
callicon.style.width = '25px';
callicon.style.marginTop = '5px'

let c3r4c2 = document.createElement('div');
c3r4.appendChild(c3r4c2);
c3r4c2.style.display = 'flex';
c3r4c2.style.flexDirection = 'column';
c3r4c2.style.alignContent = 'center';
c3r4c2.style.alignItems = 'center';
c3r4c2.style.width = '100px';
c3r4c2.style.height = '20px';
let call = document.createElement('div');
c3r4c2.appendChild(call);
call.textContent = 'Calls';
call.style.fontFamily = 'Arial';
call.style.fontWeight = '';
call.style.color = 'white';

function makeResponsive() {
    let screenWidth = window.innerWidth;
    if (screenWidth <= 375) {
        console.log(screenWidth)
        mainparent.style.width = '100%';
        mainparent.style.backgroundColor = 'black';
        mainparent.style.position = 'relative';
        mainparent.style.top = '-9px';
        mainparent.style.right = '3px';
        document.body.style.backgroundColor = 'black';
        col1.style.position = 'fixed';
        col1.style.top = '0px';
        wc1.style.position = 'fixed';
        wc1.style.top = '29px';
        wc2.style.position = 'fixed';
        wc2.style.top = '60px';
        wc3.style.marginTop = '120px';
        // wc3.style.backgroundColor = 'orange';
        col3.style.position = 'fixed';
        // col3.style.backgroundColor = 'blue';
        col3.style.top = '550px';
        uc1.style.position = 'fixed';
        uc1.style.top = '27px';
        uc1.style.backgroundColor = 'black';
        uc2.style.marginTop = '60px';
        // mainparent.style.backgroundColor = 'red';
        mainparent.style.height = '675px';
        wc3.style.height = '535px'
        whatsapp.style.height = '570px';
        wc3.style.alignContent = 'start';
        wc3.style.justifyContent = 'start';
    }
    else {
        document.body.style.backgroundColor = 'white';
    }
}
makeResponsive();