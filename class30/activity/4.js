let parent1 = document.createElement('div');

let reference = document.body.children[0];
document.body.insertBefore(parent1, reference);



parent1.style.width = '370px';
parent1.style.height = '550px';
parent1.style.backgroundColor = 'lightgray';
parent1.style.borderRadius = '30px';
parent1.style.display = 'flex';
parent1.style.flexDirection = 'column';
parent1.style.justifyContent = "center";
parent1.style.alignItems = "center";
parent1.style.border = '2px solid white';
document.body.style.backgroundColor = 'lightgray';


let parent2 = document.createElement('div');

parent2.style.width = '340px';
parent2.style.height = '520px';
parent2.style.backgroundColor = 'white';
parent2.style.borderRadius = '35px';
parent1.append(parent2);
parent2.style.display = 'flex';
parent2.style.flexDirection = 'column';
parent2.style.justifyContent = "center";
parent2.style.alignItems = "center";

let col1 = document.createElement('div');
parent2.appendChild(col1);
col1.style.width = '330px';
col1.style.height = '160px';
col1.style.borderRadius = '45px';
let pic = document.createElement('img');
col1.append(pic);
pic.src = 'multicolor.jfif';
pic.style.width = '330px';
pic.style.height = '160px';
pic.style.borderRadius = '30px';


let col2 = document.createElement('div');
parent2.appendChild(col2);
col2.style.width = '305px';
col2.style.height = '90px';
col2.style.backgroundColor = 'white';
col2.style.display = 'flex';
col2.style.flexDirection = 'row';
col2.style.columnGap = "10px";


let col2r1 = document.createElement('div');
col2.appendChild(col2r1);

col2r1.style.width = '180px';
col2r1.style.height = '90px';
col2r1.style.display = 'flex';
col2r1.style.flexDirection = 'column';

let col2r1c1 = document.createElement('div');
col2r1.appendChild(col2r1c1);
col2r1c1.style.width = '84px';
col2r1c1.style.height = '84px';
col2r1c1.style.backgroundColor = 'yellow';
col2r1c1.style.borderRadius = '50px';
col2r1c1.style.border = '3px solid white';
col2r1c1.style.position = 'absolute';
col2r1c1.style.top = '145px';
let img = document.createElement('img');
col2r1c1.appendChild(img);
img.src = 'hansome.webp';
img.style.width = '100%';
img.style.height = '100%';
img.style.borderRadius = '80px';
//  img.style.position = 'relative';
//  img.style.top = '0px';


let col2r1c2 = document.createElement('div');
col2r1.appendChild(col2r1c2);
let heading = document.createElement('h3');
heading.textContent = 'Chester Maldonado';
col2r1c2.append(heading);
col2r1c2.style.width = '174px';
col2r1c2.style.height = '26px';
col2r1c2.style.backgroundColor = 'white';
col2r1c2.style.position = 'relative';
col2r1c2.style.top = '42px';
col2r1c2.style.display = "flex";
col2r1c2.style.alignItems = "center"; 
col2r1c2.style.justifyContent = "flex-start";
col2r1c2.style.fontFamily = 'Arial';

let col2r1c3 = document.createElement('div');
col2r1.appendChild(col2r1c3);
col2r1c3.style.width = '157px';
col2r1c3.style.height = '15px';
col2r1c3.style.position = 'relative';
col2r1c3.style.top = '42px';
let para = document.createElement('p');
para.textContent = 'UX Lead | Design Manager';
col2r1c3.appendChild(para);
para.style.fontFamily = 'Arial';
para.style.color = 'gray';
col2r1c3.style.display = "flex";
col2r1c3.style.alignItems = "center"; 
col2r1c3.style.justifyContent = "flex-start";
col2r1c3.style.fontSize = '11px'

let col2r2 = document.createElement('div');
col2.appendChild(col2r2);
col2r2.style.width = '110px';
col2r2.style.height = '90px';
col2r2.style.backgroundColor = 'white';
col2r2.style.display = 'flex';
col2r2.style.flexDirection = 'column';
col2r2.style.alignItems = 'end';



let col2r2c1 = document.createElement('div');
col2r2.appendChild(col2r2c1);
col2r2c1.textContent = 'Open to work';
col2r2c1.style.color = 'green';
col2r2c1.style.width = '100px';
col2r2c1.style.marginTop = '10px';
col2r2c1.style.height = '21px';
col2r2c1.style.backgroundColor = '#e3ebe8ff';
col2r2c1.style.display = "flex";
col2r2c1.style.alignItems = "center"; 
col2r2c1.style.justifyContent = "center";
col2r2c1.style.borderRadius = '8px';
col2r2c1.style.fontWeight = 'bold';
col2r2c1.style.fontFamily = 'Arial';
col2r2c1.style.fontSize = '12px'

let col2r2c2 = document.createElement('div');
col2r2.appendChild(col2r2c2);
col2r2c2.style.width = '40px';
col2r2c2.style.marginTop = '10px';
col2r2c2.style.height = '40px';
col2r2c2.style.backgroundColor = 'lightgray';
col2r2c2.style.borderRadius = '40px';
let icondots = document.createElement('img');
col2r2c2.appendChild(icondots);
icondots.src = 'three-dots-line-svgrepo-com.svg'
icondots.style.width = '40px';

let col3 = document.createElement('div');
parent2.appendChild(col3);
col3.style.width = '305px';
col3.style.height = '90px';
col3.style.display = 'flex';
col3.style.flexDirection = 'row';

let col3r1 = document.createElement('div');
col3.appendChild(col3r1);
col3r1.style.width = '100px';
col3r1.style.height = '86px';
col3r1.style.backgroundColor = 'white';
col3r1.style.display = 'flex';
col3r1.style.flexDirection = 'column';
col3r1.style.rowGap = '5px';
col3r1.style.alignItems = 'center';
col3r1.style.justifyContent = 'center'
col3r1.style.borderTop = '2px solid lightgray';
col3r1.style.borderRight = '2px solid lightgray';
col3r1.style.borderBottom = '2px solid lightgray';

let col3r1c1 = document.createElement('div');
col3r1.appendChild(col3r1c1);
col3r1c1.style.width = '70px';
col3r1c1.style.height = '20px';
let posts = document.createElement('p');
col3r1c1.appendChild(posts);
posts.textContent = 'Posts';
posts.style.fontFamily = 'Arial';
posts.style.fontSize = '13px';
posts.style.color = 'gray';
col3r1c1.style.display = 'flex';
col3r1c1.style.alignItems = 'center';
col3r1c1.style.justifyContent = 'center';

let col3r1c2 = document.createElement('div');
col3r1.appendChild(col3r1c2);
col3r1c2.style.width = '80px';
col3r1c2.style.height = '23px';
let num1 = document.createElement('h2');
col3r1c2.appendChild(num1);
num1.textContent = '786';
num1.style.fontFamily = 'Arial';
num1.style.fontSize = '25px';
num1.style.color = 'black';
col3r1c2.style.display = 'flex';
col3r1c2.style.alignItems = 'center';
col3r1c2.style.justifyContent = 'center';

let col3r2 = document.createElement('div');
col3.appendChild(col3r2);
col3r2.style.width = '100px';
col3r2.style.height = '86px';
col3r2.style.backgroundColor = 'white';
col3r2.style.display = 'flex';
col3r2.style.flexDirection = 'column';
col3r2.style.rowGap = '4px';
col3r2.style.alignItems = 'center';
col3r2.style.justifyContent = 'center'
col3r2.style.borderTop = '2px solid lightgray';
col3r2.style.borderRight = '2px solid lightgray';
col3r2.style.borderBottom = '2px solid lightgray';



let col3r2c1 = document.createElement('div');
col3r2.appendChild(col3r2c1);
col3r2c1.style.width = '70px';
col3r2c1.style.height = '20px';
let like = document.createElement('p');
col3r2c1.appendChild(like);
like.textContent = 'Likes';
like.style.fontFamily = 'Arial';
like.style.fontSize = '13px';
like.style.color = 'gray';
col3r2c1.style.display = 'flex';
col3r2c1.style.alignItems = 'center';
col3r2c1.style.justifyContent = 'center';

let col3r2c2 = document.createElement('div');
col3r2.appendChild(col3r2c2);
col3r2c2.style.width = '80px';
col3r2c2.style.height = '23px';
let num2 = document.createElement('h2');
col3r2c2.appendChild(num2);
num2.textContent = '24.3k';
num2.style.fontFamily = 'Arial';
num2.style.fontSize = '24px';
num2.style.color = 'black';
col3r2c2.style.display = 'flex';
col3r2c2.style.alignItems = 'center';
col3r2c2.style.justifyContent = 'center';


let col3r3 = document.createElement('div');
col3.appendChild(col3r3);
col3r3.style.width = '100px';
col3r3.style.height = '86px';
col3r3.style.backgroundColor = 'white';
col3r3.style.display = 'flex';
col3r3.style.flexDirection = 'column';
col3r3.style.rowGap = '4px';
col3r3.style.alignItems = 'center';
col3r3.style.justifyContent = 'center'
col3r3.style.borderTop = '2px solid lightgray';
col3r3.style.borderBottom = '2px solid lightgray';


let col3r3c1 = document.createElement('div');
col3r3.appendChild(col3r3c1);
col3r3c1.style.width = '70px';
col3r3c1.style.height = '20px';
let followers = document.createElement('p');
col3r3c1.appendChild(followers);
followers.textContent = 'Followers';
followers.style.fontFamily = 'Arial';
followers.style.fontSize = '13px';
followers.style.color = 'gray';
col3r3c1.style.display = 'flex';
col3r3c1.style.alignItems = 'center';
col3r3c1.style.justifyContent = 'center';

let col3r3c2 = document.createElement('div');
col3r3.appendChild(col3r3c2);
col3r3c2.style.width = '80px';
col3r3c2.style.height = '23px';
let num3 = document.createElement('h2');
col3r3c2.appendChild(num3);
num3.textContent = '12k';
num3.style.fontFamily = 'Arial';
num3.style.fontSize = '26px';
num3.style.color = 'black';
col3r3c2.style.display = 'flex';
col3r3c2.style.alignItems = 'center';
col3r3c2.style.justifyContent = 'center';

let col4 = document.createElement('div');
parent2.appendChild(col4);
col4.style.width = '305px';
col4.style.height = '165px';
col4.style.display = 'flex';
col4.style.flexDirection = 'column';
col4.style.rowGap = '3px';

let col4r1 = document.createElement('div');
col4.appendChild(col4r1);
let about = document.createElement('p');
col4r1.appendChild(about);
about.textContent = 'About'
col4r1.style.width = '305px';
col4r1.style.height = '29px';
col4r1.style.backgroundColor = 'white';
col4r1.style.display = 'flex';
col4r1.style.alignItems = 'start';
col4r1.style.justifyContent = 'start';
about.style.fontFamily = 'Arial';
about.style.fontSize = '15px';
about.style.color = 'black';
about.style.fontWeight = 'bold';

let col4r2 = document.createElement('div');
col4.appendChild(col4r2);
col4r2.style.width = '305px';
col4r2.style.height = '70px';
col4r2.style.backgroundColor = 'white';
col4r2.style.display = 'flex';
col4r2.style.alignItems = 'center';
col4r2.style.justifyContent = 'start';
col4r2.style.backgroundColor = 'white'
about.style.fontFamily = 'Arial';
about.style.fontSize = '15px';
about.style.color = 'black';
about.style.fontWeight = 'bold';
let parac4 = document.createElement('p');
col4r2.appendChild(parac4);
parac4.textContent = 'Supporting startups and SaaS in enhancing their conversions. Im always open to thoughtful design conversations .'
parac4.style.fontFamily = 'Arial';
parac4.style.fontSize = '14px';
parac4.style.color = 'gray';

let col4r3 = document.createElement('div');
col4.appendChild(col4r3);
col4r3.style.display = 'flex';
col4r3.style.flexDirection = 'row';
col4r3.style.columnGap = '10px';
col4r3.style.alignItems = 'center';
col4r3.style.justifyContent = 'start';
col4r3.style.width = '305px';
col4r3.style.height = '60px';

let col4r3r1 = document.createElement('div');
col4r3.appendChild(col4r3r1);
col4r3r1.style.width = '255px';
col4r3r1.style.height = '43px';
col4r3r1.style.backgroundColor = 'blue';
col4r3r1.style.borderRadius = '30px';
let get = document.createElement('p');
col4r3r1.appendChild(get);
get.textContent = 'Get in Touch';
get.style.color = 'white';
get.style.fontFamily = 'Arial';
get.style.fontWeight = 'bold';
get.style.fontSize = '13px';
col4r3r1.style.display = 'flex';
col4r3r1.style.alignItems = 'center';
col4r3r1.style.justifyContent = 'center';

col4r3r1.onclick = function copy()
{
      let copyprofile = document.createElement('div');
      copyprofile =  parent1.cloneNode(true);
      document.body.insertBefore(copyprofile , parent1);
}

let col4r3r2 = document.createElement('div');
col4r3.appendChild(col4r3r2);
col4r3r2.style.width = '40px';
col4r3r2.style.height = '40px';
col4r3r2.style.backgroundColor = '#fcfafb';
col4r3r2.style.border = '2px solid gray';
col4r3r2.style.borderRadius = '50px';
let imgc4 = document.createElement('img')
col4r3r2.appendChild(imgc4);
imgc4.src = 'contact-new-symbolic-svgrepo-com.svg';
imgc4.style.width = '35px';
imgc4.style.display = 'flex';
imgc4.style.alignItems = 'center';
imgc4.style.justifyContent = 'center';
