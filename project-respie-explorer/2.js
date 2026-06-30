let arrayvideos = [];

window.scrollTo(0, 0)

let activeloginpage = null;
let activewelcomepage = null;
let activedrinkspage = null;
let activedetailsrespie = null;
let activedrinksrespie = null;
let activeregisterpage = null;
let activewatchvideopage = null;

function showmessage(parentElement) {
    let msgElement = document.createElement('p');
    msgElement.textContent = "This URL is not valid.";
    msgElement.classList.add('msgElement');
    msgElement.classList.add('text-red-600', 'font-bold', 'font-sans', 'mt-2', 'bg-transparent');

    parentElement.appendChild(msgElement);
    setTimeout(() => {
        msgElement.remove();
    }, 3000);
}

document.body.style.backgroundColor = 'black';

let mainc1 = document.createElement('div');
document.body.appendChild(mainc1);
mainc1.className = 'w-full h-[110px] bg-black/10 backdrop-blur-md hidden flex flex-row items-center justify-start gap-[11%] fixed top-0 mainc1';

let c1p = document.createElement('div');
mainc1.appendChild(c1p);
c1p.className = 'w-full h-[100px] max-w-[1500px] mx-auto flex flex-row items-center gap-[11%] justify-start c1p';

let headingname = document.createElement('div');
c1p.appendChild(headingname);
headingname.className = 'w-[29%] h-[80px] flex flex-row items-center justify-end headingname';

let iconmeal = document.createElement('img');
headingname.appendChild(iconmeal);
iconmeal.src = 'dinner.png';
iconmeal.className = 'w-[20%] h-[70px]  flex flex-row items-center';

let respie = document.createElement('h2');
headingname.appendChild(respie);
respie.textContent = 'Respie';
respie.className = 'w-[27%] h-[70px] text-white font-sans flex  font-medium items-center text-[33px]';

let explorer = document.createElement('h2');
headingname.appendChild(explorer);
explorer.textContent = 'Explorer';
explorer.style.color = 'brown'
explorer.className = 'w-[45%] h-[70px] text-amber-800 font-sans flex items-center font-medium text-[33px]';

let menusbar = document.createElement('div');
c1p.appendChild(menusbar);
menusbar.className = 'w-[55%] h-[80px] flex flex-row items-center justify-end gap-[2%] menusbar';
menusbar.className = 'hidden md:flex w-[55%] h-[80px] flex-row items-center justify-end gap-[2%] menusbar';

let menuBtn = document.createElement('button');
menuBtn.className = 'menu-btn';
menuBtn.style.backgroundImage = "url('menu.png')";
c1p.appendChild(menuBtn);

menuBtn.addEventListener('click', (e) => {
    e.stopPropagation();

    if (menusbar.classList.contains('show-menu')) {

        menusbar.classList.remove('show-menu');
        menuBtn.style.backgroundImage = "url('menu.png')";


    } else {

        menusbar.classList.add('show-menu');
        // menuBtn.style.backgroundImage = "url('text.png')";

    }
});

let allfoods = document.createElement('div');
menusbar.appendChild(allfoods);
allfoods.textContent = 'Foods';
allfoods.style.backgroundColor = 'brown'
allfoods.className = 'w-[18%] h-[40px]  flex flex-row items-center justify-center rounded-[10px] text-white font-sans';

allfoods.addEventListener('mouseenter', () => {
    allfoods.style.cursor = 'pointer';
    allfoods.style.backgroundColor = 'green'

    allfoods.className = 'w-[18%] h-[40px]  flex flex-row items-center justify-center rounded-[10px] text-white font-sans';
});
allfoods.addEventListener('mouseleave', () => {
    allfoods.style.backgroundColor = 'brown'

    allfoods.className = 'w-[18%] h-[40px]  flex flex-row items-center justify-center rounded-[10px] text-white font-sans';
});

let drinks = document.createElement('div');
menusbar.appendChild(drinks);
drinks.textContent = 'Drinks';
drinks.style.backgroundColor = 'brown'

drinks.className = 'w-[18%] h-[40px] flex flex-row items-center justify-center rounded-[10px] text-white font-sans';

drinks.addEventListener('mouseenter', () => {
    drinks.style.cursor = 'pointer';
    drinks.style.backgroundColor = 'green'

    drinks.className = 'w-[18%] h-[40px] bg-green-600 flex flex-row items-center justify-center rounded-[10px] text-white font-sans';
});
drinks.addEventListener('mouseleave', () => {
    drinks.style.backgroundColor = 'brown'

    drinks.className = 'w-[18%] h-[40px] bg-amber-800 flex flex-row items-center justify-center rounded-[10px] text-white font-sans';
});

let loginbtn = document.createElement('div');
menusbar.appendChild(loginbtn);
loginbtn.textContent = 'Login';
loginbtn.style.backgroundColor = 'brown'

loginbtn.className = 'w-[18%] h-[40px]  hidden flex-row items-center justify-center rounded-[10px] text-white font-sans';
loginbtn.addEventListener('mouseenter', () => {
    loginbtn.style.backgroundColor = 'green'

    loginbtn.style.cursor = 'pointer';
    loginbtn.className = 'w-[18%] h-[40px] bg-green-600 hidden flex-row items-center justify-center rounded-[10px] text-white font-sans';
});
loginbtn.addEventListener('mouseleave', () => {
    loginbtn.style.backgroundColor = 'brown'

    loginbtn.className = 'w-[18%] h-[40px] bg-amber-800 hidden flex-row items-center justify-center rounded-[10px] text-white font-sans';
});

let fastfoods = document.createElement('div');
menusbar.appendChild(fastfoods);
fastfoods.textContent = 'Logout';
fastfoods.style.backgroundColor = 'brown'

fastfoods.className = 'w-[18%] h-[40px]  flex flex-row items-center justify-center rounded-[10px] text-white font-sans';

fastfoods.addEventListener('mouseenter', () => {
    fastfoods.style.backgroundColor = 'green'

    fastfoods.style.cursor = 'pointer';
    fastfoods.className = 'w-[18%] h-[40px] bg-green-600 flex flex-row items-center justify-center rounded-[10px] text-white font-sans';
});
fastfoods.addEventListener('mouseleave', () => {
    fastfoods.style.backgroundColor = 'brown'

    fastfoods.className = 'w-[18%] h-[40px] bg-amber-800 flex flex-row items-center justify-center rounded-[10px] text-white font-sans';
});

let watchvideos = document.createElement('div');
menusbar.appendChild(watchvideos);
watchvideos.style.backgroundColor = 'brown'

watchvideos.textContent = 'Watch Videos';
watchvideos.className = 'w-[18%] h-[40px] bg-amber-800 flex flex-row items-center justify-center rounded-[10px] text-white font-sans watchvideos';

watchvideos.addEventListener('mouseenter', () => {
    watchvideos.style.cursor = 'pointer';
    watchvideos.style.backgroundColor = 'green'

    watchvideos.className = 'w-[18%] h-[40px] bg-green-600 flex flex-row items-center justify-center rounded-[10px] text-white font-sans watchvideos';
});
watchvideos.addEventListener('mouseleave', () => {
    watchvideos.style.backgroundColor = 'brown'

    watchvideos.className = 'w-[18%] h-[40px] bg-amber-800 flex flex-row items-center justify-center rounded-[10px] text-white font-sans watchvideos';
});

let mainpage = document.createElement('div');
document.body.appendChild(mainpage);
mainpage.className = 'w-full flex hidden flex-col max-w-[1200px] mx-auto items-center mt-[40px] h-auto';

let mainc2 = document.createElement('div');
mainpage.appendChild(mainc2);
mainc2.className = 'w-[95%]  h-[34px] flex flex-row items-center justify-center mainc2';

let welText = document.createElement('span');
mainc2.appendChild(welText);
welText.textContent = 'Welcome to Respie Explorer ';
welText.className = 'font-sans h-auto font-medium   text-2xl text-white m-0 p-0 vertical-align-middle ';


let getdataintforname = JSON.parse(localStorage.getItem('userdatareg')) || [];
let currentuserforname = localStorage.getItem('currentuser');

let getname = getdataintforname.find((user) => {
    if (user.id == currentuserforname) {
        return user;
    }
});

let username = document.createElement('h2');
mainc2.appendChild(username);

username.style.color = 'brown';
username.className = 'w-auto  h-auto font-sans font-bold text-[24px] text-white m-0 p-0 ml-1 vertical-align-middle capitalize  flex flex-column items-center justify-center';
if (currentuserforname) {

    username.textContent = getname.usern;
}

let mainc3 = document.createElement('div');
mainpage.appendChild(mainc3);
mainc3.className = 'w-[95%] h-[220px] flex flex-row items-start justify-center font-sans text-white text-[41px]';

let plate1 = document.createElement('img');
mainc3.appendChild(plate1);
plate1.src = 'saled img.jpg';
plate1.className = 'w-[20%] h-[160px] flex flex-row items-center justify-center plate1';

let intro = document.createElement('div');
mainc3.appendChild(intro);
intro.className = 'w-[55%] h-[210px] flex flex-col items-center justify-start font-sans text-white text-[39px] gap-y-[2%] intro';

let intro1 = document.createElement('div');
intro.appendChild(intro1);
intro1.textContent = "Embark on a culinary journey with Recipe Explorer, world’s finest flavors are just a click away! Discover mouth-watering recipes. Start your cooking with us today!";
intro1.className = 'w-[95%] h-[70px] flex flex-col items-center justify-center font-sans text-[#e8e8e6] text-[16px] text-center intro1';

let down = document.createElement('div');
intro.appendChild(down);
down.className = 'w-[95%] h-[40px] flex flex-row items-center justify-center down';

let text1 = document.createElement('div');
down.appendChild(text1);
text1.textContent = 'Go Down';
text1.className = 'w-[13%] h-[20px] text-green-400 text-[17px] font-bold cursor-pointer';
text1.addEventListener('mouseenter', () => { text1.className = 'w-[13%] h-[20px] text-green-600 text-[17px] font-bold cursor-pointer'; });
text1.addEventListener('mouseleave', () => { text1.className = 'w-[13%] h-[20px] text-green-400 text-[17px] font-bold cursor-pointer'; });

let text2 = document.createElement('div');
down.appendChild(text2);
text2.textContent = 'And Ejoy! ';
text2.className = 'w-[13%] h-[20px] text-yellow-400 text-[17px] font-bold cursor-pointer';
text2.addEventListener('mouseenter', () => { text2.className = 'w-[13%] h-[20px] text-[#b9ad3d] text-[17px] font-bold cursor-pointer'; });
text2.addEventListener('mouseleave', () => { text2.className = 'w-[13%] h-[20px] text-yellow-400 text-[17px] font-bold cursor-pointer'; });

let foodsintro = document.createElement('div');
intro.appendChild(foodsintro);
foodsintro.textContent = 'Savor the perfect blend of fresh ingredients and authentic spices, crafted to bring a burst of flavor to your plate.';
foodsintro.className = 'w-[95%] h-[40px] flex flex-col items-center justify-center font-sans text-[#e8e8e6] text-[16px] text-center foodintro';

let plate2 = document.createElement('img');
mainc3.appendChild(plate2);
plate2.src = 'saled img.jpg';
plate2.className = 'w-[20%] h-[160px] flex flex-row items-center justify-center plate2';


let addrespiebtn = document.createElement('button');
mainpage.appendChild(addrespiebtn);
addrespiebtn.type = 'button';
addrespiebtn.textContent = 'Add New Respie';
addrespiebtn.id = 'addrespiebtn';

// Saari styling JavaScript ke .style se:
addrespiebtn.style.width = '15%';
addrespiebtn.style.height = '39px';
addrespiebtn.style.backgroundColor = 'brown'; // bg-amber-800 ka hex code
addrespiebtn.style.marginBottom = '2%';
addrespiebtn.style.borderRadius = '20px';
// addrespiebtn.style.border = 'none';
addrespiebtn.style.fontFamily = 'sans-serif';
addrespiebtn.style.color = '#e8e8e6';
addrespiebtn.style.fontSize = '16px';
addrespiebtn.style.textAlign = 'center';
addrespiebtn.style.cursor = 'pointer';

// Shuru mein hide (hidden) rakhne ke liye:
addrespiebtn.style.display = 'none';


let mainc4 = document.createElement('div');
mainpage.appendChild(mainc4);
mainc4.className = 'w-[95%] h-[2px] bg-[#d4d6d5] flex flex-row items-start justify-center';


let mainc4img = document.createElement('h2');
mainpage.appendChild(mainc4img);
mainc4img.textContent = 'Popular Recipes';
mainc4img.className = 'w-[22%] h-[35px] flex flex-row items-start justify-center mt-[2%] font-sans font-bold text-2xl text-white tracking-wide mainc4img';

let mainc5 = document.createElement('div');
mainpage.appendChild(mainc5);
mainc5.className = 'w-[95%] h-[30px] flex flex-row items-start justify-center mainc5';

let itemicon = document.createElement('img');
mainc5.appendChild(itemicon);
itemicon.src = 'ingredient.png';
itemicon.className = 'w-[3%] h-[25px]';

let items = document.createElement('div');
mainc5.appendChild(items);
items.textContent = 'Total Items:';
items.className = 'w-[8%] h-[30px] bg-black flex flex-row items-center justify-center font-sans font-bold text-white';

let itemscount = document.createElement('div');
mainc5.appendChild(itemscount);
itemscount.textContent = '42';
itemscount.className = 'w-[2%] h-[30px] bg-black flex flex-row items-center justify-center font-sans text-white';


let itemicon2 = document.createElement('img');
mainc5.appendChild(itemicon2);
itemicon2.src = 'grocery-basket.png';
itemicon2.className = 'w-[3%] h-[27px] ml-[5%]';


let ing = document.createElement('div');
mainc5.appendChild(ing);
ing.textContent = 'Total Ingredients:';
ing.className = 'w-[12%] h-[30px] bg-black flex flex-row items-center justify-center font-sans font-bold text-white';

let ingcount = document.createElement('div');
mainc5.appendChild(ingcount);
ingcount.textContent = '380';
ingcount.className = 'w-[3%] h-[30px] bg-black flex flex-row items-center justify-center font-sans text-white';

let imgimg = document.createElement('img');
mainc5.appendChild(imgimg);
imgimg.src = 'ingredient.png';
imgimg.className = 'w-[3%] h-[25px] ml-[5%]';

let img = document.createElement('div');
mainc5.appendChild(img);
img.textContent = 'Images:';
img.className = 'w-[6%] h-[30px] bg-black flex flex-row items-center justify-center font-sans font-bold text-white';

let ingcount3 = document.createElement('div');
mainc5.appendChild(ingcount3);
ingcount3.textContent = '380';
ingcount3.className = 'w-[3%] h-[30px] bg-black flex flex-row items-center justify-center font-sans text-white';

let watchvideospage = document.createElement('div');
let mainc6 = document.createElement('div');
mainpage.appendChild(mainc6);
mainc6.className = 'w-[95%] h-[2px] bg-[#d4d6d5] flex flex-row items-start justify-center mt-[1%]';
let newrespiecon = document.createElement('div');
mainpage.appendChild(newrespiecon);

newrespiecon.style.width = '95%';
newrespiecon.style.height = 'auto';
// newrespiecon.style.backgroundColor = 'gray';
newrespiecon.style.display = 'flex';
newrespiecon.style.flexDirection = 'row';
newrespiecon.style.flexWrap = 'wrap';
newrespiecon.style.justifyContent = 'center';
newrespiecon.style.columnGap = '2%'
newrespiecon.style.marginTop = '1%';
newrespiecon.style.rowGap = '10px';
display();

let mainc7 = document.createElement('div');
mainpage.appendChild(mainc7);
mainc7.style.width = '95%';
// mainc7.style.height = '1900px';
mainc7.style.height = 'auto';

// mainc7.style.backgroundColor = 'gray';
mainc7.style.display = 'flex';
mainc7.style.flexDirection = 'row';
mainc7.style.flexWrap = 'wrap';
mainc7.style.justifyContent = 'center';
mainc7.style.columnGap = '2%'
mainc7.style.marginTop = '1%';
mainc7.style.rowGap = '40px';

let detailsrespie = document.createElement('div');

addrespiebtn.onclick = () => {

    let formnewrespie = document.createElement('form');
    formnewrespie.className = 'formnewrespie fixed  max-w-[1000px] mx-auto top-[10%] left-[5%] md:left-[30%] w-[90%] md:w-[35%] h-auto min-h-[530px] flex flex-col justify-center items-center rounded-[20px] p-6 shadow-2xl z-50';
    formnewrespie.innerHTML = '';

    formnewrespie.style.backgroundColor = 'brown';

    mainc1.style.display = 'none';
    mainpage.style.display = 'none';
    formnewrespie.innerHTML = '';
    document.body.appendChild(formnewrespie);
    formnewrespie.id = 'formnewrespie';

    let headingnewrespie = document.createElement('h1');
    headingnewrespie.className = 'flex flex-col items-center w-[95%] h-[40px] text-black font-sans font-bold text-2xl mb-4 text-center';
    headingnewrespie.textContent = 'Add Your Details';
    formnewrespie.appendChild(headingnewrespie);

    function createInput(type, placeholder, isTextArea = false) {
        let input = document.createElement(isTextArea ? 'textarea' : 'input');
        if (!isTextArea) input.type = type;
        input.placeholder = placeholder;

        input.className = 'w-[85%] mb-3 p-2.5 rounded-[5px] border border-gray-300 bg-white text-black font-sans placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-black';
        return input;
    }

    let titleInput = createInput('text', 'Enter Recipe Title');
    formnewrespie.appendChild(titleInput);

    let imgInput = createInput('text', 'Enter Image URL');
    imgInput.title = "Please enter a valid image URL starting with http";
    formnewrespie.appendChild(imgInput);

    let videoInput = createInput('text', 'Enter Video Link (YouTube/Drive)');
    videoInput.title = "Please enter a valid video URL starting with http";
    formnewrespie.appendChild(videoInput);

    let ingredientsInput = createInput('', 'Enter Ingredients (e.g., 2 eggs, 1 cup sugar)', true);
    ingredientsInput.className += ' h-[60px] resize-none';
    formnewrespie.appendChild(ingredientsInput);

    let instructionsInput = createInput('', 'Enter Step-by-Step Instructions', true);
    instructionsInput.className += ' h-[80px] resize-none';
    formnewrespie.appendChild(instructionsInput);

    let submitBtn = document.createElement('button');
    submitBtn.type = 'submit';
    submitBtn.innerText = 'Add Recipe';
    submitBtn.className = 'px-6 py-2.5 bg-black text-white rounded-[20px] font-sans font-bold cursor-pointer hover:bg-gray-900 transition-colors duration-200 mt-2';
    formnewrespie.appendChild(submitBtn);

    formnewrespie.addEventListener('submit', (e) => {
        e.preventDefault();

        let imgLink = imgInput.value.trim();
        let videoLink = videoInput.value.trim();

        if (!(imgLink.startsWith('http') || videoLink.startsWith('http'))) {
            showError('The video and image links are not valid.');
        }
        else if (!imgLink.startsWith('http')) {
            showError('Image link is not valid.');
        }
        else if (!videoLink.startsWith('http')) {
            showError('Video link is not valid.');
        }
        else {
            let currentcustomrecipes = JSON.parse(localStorage.getItem('myfoodrecipes')) || [];
            let getdataintforname = JSON.parse(localStorage.getItem('userdatareg')) || [];
            let currentuserforname = localStorage.getItem('currentuser');

            let getname = getdataintforname.find((user) => user.id == currentuserforname);
            let authorName = getname ? getname.usern : "Guest";

            let recipecounter = Number(localStorage.getItem('recipecounter')) || 0;
            recipecounter++;

            let newrecipeobject = {
                id: recipecounter,
                title: titleInput.value.trim(),
                img: imgLink,
                videonew: videoLink,
                ingredients: ingredientsInput.value.trim(),
                instructionsnew: instructionsInput.value.trim(),
                author: authorName,
            };

            localStorage.setItem('recipecounter', recipecounter);
            currentcustomrecipes.unshift(newrecipeobject);
            localStorage.setItem('myfoodrecipes', JSON.stringify(currentcustomrecipes));

            formnewrespie.remove();

            mainc1.style.display = 'flex';
            mainc1.style.justifyContent = 'center';
            mainc1.style.alignItems = 'center';

            mainpage.style.display = 'flex';
            mainpage.style.justifyContent = 'center';
            mainpage.style.alignItems = 'center';

            newrespiecon.innerHTML = '';
            display(); 
        }

        function showError(messageText) {
            let oldMsg = formnewrespie.querySelector('.error-msg');
            if (oldMsg) oldMsg.remove();

            let msg = document.createElement('div');
            msg.className = 'error-msg w-[85%] text-center font-sans text-[15px] font-semibold text-blue-200 mt-3 transition-opacity duration-300';
            msg.textContent = messageText;
            formnewrespie.appendChild(msg);

            setTimeout(() => {
                if (msg.parentNode) {
                    formnewrespie.removeChild(msg);
                }
            }, 3000);
        }
    })













}
function display() {
    let currentcustomrecipes = JSON.parse(localStorage.getItem('myfoodrecipes')) || [];

    newrespiecon.innerHTML = '';

    if (currentcustomrecipes.length > 0) {

        currentcustomrecipes.forEach((respie, index) => {

            let card = document.createElement('div');
            newrespiecon.appendChild(card);
            card.style.width = '23%';
            card.style.height = 'auto';
            card.style.borderRadius = '10px';
            card.style.display = 'flex';
            card.style.flexDirection = 'column';
            card.style.alignContent = 'center';
            card.style.justifyContent = 'center';
            card.id = respie.id;
            card.classList = 'addedcard';

            let cardimg = document.createElement('img');
            card.appendChild(cardimg);
            cardimg.style.width = '100%';
            cardimg.style.height = '210px';
            cardimg.style.borderRadius = '10px';
            cardimg.style.display = 'flex';
            cardimg.style.flexDirection = 'column';
            cardimg.style.alignContent = 'center';
            cardimg.style.justifyContent = 'center';
            cardimg.style.cursor = 'pointer';
            cardimg.referrerPolicy = "no-referrer";
            cardimg.src = respie.img;
            cardimg.style.objectFit = 'cover';
            cardimg.style.objectPosition = 'center';
            cardimg.style.cursor = 'pointer';

            let cardtitle = document.createElement('div');
            card.appendChild(cardtitle);
            cardtitle.style.width = '100%';
            cardtitle.style.height = 'auto';
            cardtitle.style.borderRadius = '10px';
            cardtitle.style.display = 'flex';
            cardtitle.style.flexDirection = 'column';
            cardtitle.style.alignItems = 'center';
            cardtitle.style.justifyContent = 'center';
            cardtitle.style.fontFamily = 'Arial';
            cardtitle.style.fontWeight = 'bold';
            cardtitle.style.fontSize = '18px';
            cardtitle.style.cursor = 'pointer';
            cardtitle.style.color = 'white';
            cardtitle.style.textAlign = 'center';

            let title = document.createElement('div');
            cardtitle.appendChild(title);
            title.style.width = '90%';
            title.style.height = '30px';
            title.style.borderRadius = '10px';
            title.style.display = 'flex';
            title.style.flexDirection = 'column';
            title.style.alignItems = 'center';
            title.style.justifyContent = 'center';
            title.style.fontFamily = 'Arial';
            title.style.fontWeight = 'bold';
            title.style.fontSize = '18px';
            title.style.cursor = 'pointer';
            title.style.color = 'white';
            title.style.textAlign = 'center';
            title.textContent = respie.title;

            let author = document.createElement('div');
            cardtitle.appendChild(author);
            author.style.width = '100%';
            author.style.height = '40px';
            author.style.borderRadius = '10px';
            author.style.display = 'flex';
            author.style.flexDirection = 'column';
            author.style.alignItems = 'center';
            author.style.justifyContent = 'center';
            author.style.fontFamily = 'Arial';
            author.style.fontWeight = 'bold';
            author.style.fontSize = '18px';
            author.style.cursor = 'pointer';
            author.style.color = 'white';
            author.style.textAlign = 'center';
            author.textContent = "Add By " + respie.author;

            let del = document.createElement('div');
            cardtitle.appendChild(del);
            del.style.width = '40%';
            del.style.height = '40px';
            del.style.borderRadius = '10px';
            del.style.display = 'flex';
            del.style.flexDirection = 'column';
            del.style.alignItems = 'center';
            del.style.justifyContent = 'center';
            del.style.fontFamily = 'Arial';
            del.style.fontWeight = 'bold';
            del.style.fontSize = '18px';
            del.style.cursor = 'pointer';
            del.style.color = 'white';
            del.style.textAlign = 'center';
            del.textContent = 'Delete';
            del.style.backgroundColor = 'brown';

            del.addEventListener('click', () => {
                card.remove();
                currentcustomrecipes = currentcustomrecipes.filter(recipe => recipe.id !== respie.id);
                localStorage.setItem('myfoodrecipes', JSON.stringify(currentcustomrecipes));
            });


            let editingrecipeid = null;

            let editbtn = document.createElement('div');
            cardtitle.appendChild(editbtn);
            editbtn.style.width = '40%';
            editbtn.style.marginTop = '10px';
            editbtn.style.height = '40px';
            editbtn.style.borderRadius = '10px';
            editbtn.style.display = 'flex';
            editbtn.style.flexDirection = 'column';
            editbtn.style.alignItems = 'center';
            editbtn.style.justifyContent = 'center';
            editbtn.style.fontFamily = 'Arial';
            editbtn.style.fontWeight = 'bold';
            editbtn.style.fontSize = '18px';
            editbtn.style.cursor = 'pointer';
            editbtn.style.color = 'white';
            editbtn.style.textAlign = 'center';
            editbtn.textContent = 'Edit';
            editbtn.style.backgroundColor = 'brown';

            editbtn.addEventListener('click', (e) => {
                e.stopPropagation();

                let currentcustomrecipes = JSON.parse(localStorage.getItem('myfoodrecipes')) || [];

                mainc1.style.display = 'none';
                mainpage.style.display = 'none';
                drinkspage.style.display = 'none';

                let formeditrespie = document.createElement('form');
                formeditrespie.id = 'formeditrespie';
                formeditrespie.className = 'formeditrespie fixed top-[10%] left-[5%] md:left-[30%] w-[90%] md:w-[35%] h-auto min-h-[530px] flex flex-col justify-center items-center rounded-[20px] p-6 shadow-2xl z-50';
                formeditrespie.style.backgroundColor = 'brown';

                editingrecipeid = respie.id;
                document.body.appendChild(formeditrespie);


                let headingeditrespie = document.createElement('h1');
                headingeditrespie.className = 'flex flex-col items-center w-[95%] h-[40px] text-black font-sans font-bold text-2xl mb-4 text-center';
                headingeditrespie.textContent = 'Edit Your Details';
                formeditrespie.appendChild(headingeditrespie);


                let titleeditinput = document.createElement('input');
                titleeditinput.type = 'text';
                titleeditinput.id = 'titleeditinput';
                titleeditinput.placeholder = 'Enter Recipe Title';
                titleeditinput.className = 'w-[85%] mb-3 p-2.5 rounded-[5px] border border-gray-300 bg-white text-black font-sans placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-black';
                titleeditinput.value = respie.title || '';
                formeditrespie.appendChild(titleeditinput);

                let imgeditinput = document.createElement('input');
                imgeditinput.type = 'text';
                imgeditinput.id = 'imgeditinput';
                imgeditinput.placeholder = 'Enter Image URL';
                imgeditinput.className = 'w-[85%] mb-3 p-2.5 rounded-[5px] border border-gray-300 bg-white text-black font-sans placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-black';
                imgeditinput.value = respie.img || '';
                formeditrespie.appendChild(imgeditinput);

                let videoeditinput = document.createElement('input');
                videoeditinput.type = 'text';
                videoeditinput.id = 'videoeditinput';
                videoeditinput.placeholder = 'Enter Video Link (YouTube/Drive)';
                videoeditinput.className = 'w-[85%] mb-3 p-2.5 rounded-[5px] border border-gray-300 bg-white text-black font-sans placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-black';
                videoeditinput.value = respie.videonew || '';
                formeditrespie.appendChild(videoeditinput);

                let ingredientseditinput = document.createElement('textarea');
                ingredientseditinput.id = 'ingredientseditinput';
                ingredientseditinput.placeholder = 'Enter Ingredients (e.g., 2 eggs, 1 cup sugar)';
                ingredientseditinput.className = 'w-[85%] mb-3 p-2.5 rounded-[5px] border border-gray-300 bg-white text-black font-sans placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-black h-[60px] resize-none';
                ingredientseditinput.value = respie.ingredients || '';
                formeditrespie.appendChild(ingredientseditinput);

                let instructionseditinput = document.createElement('textarea');
                instructionseditinput.id = 'instructionseditinput';
                instructionseditinput.placeholder = 'Enter Step-by-Step Instructions';
                instructionseditinput.className = 'w-[85%] mb-3 p-2.5 rounded-[5px] border border-gray-300 bg-white text-black font-sans placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-black h-[80px] resize-none';
                instructionseditinput.value = respie.instructionsnew || '';
                formeditrespie.appendChild(instructionseditinput);

                let editSubmitBtn = document.createElement('button');
                editSubmitBtn.type = 'submit';
                editSubmitBtn.innerText = 'Save Changes';
                editSubmitBtn.className = 'px-6 py-2.5 bg-black text-white rounded-[20px] font-sans font-bold cursor-pointer hover:bg-gray-900 transition-colors duration-200 mt-2';
                formeditrespie.appendChild(editSubmitBtn);

                function showEditError(messageText) {
                    let oldMsg = formeditrespie.querySelector('.error-msg');
                    if (oldMsg) oldMsg.remove();

                    let msg = document.createElement('div');
                    msg.className = 'error-msg w-[85%] text-center font-sans text-[15px] font-semibold text-blue-200 mt-3';
                    msg.textContent = messageText;
                    formeditrespie.appendChild(msg);

                    setTimeout(() => {
                        if (msg.parentNode) msg.remove();
                    }, 3000);
                }

                formeditrespie.addEventListener('submit', (e) => {
                    e.preventDefault();

                    let newtitle = titleeditinput.value.trim();
                    let newimg = imgeditinput.value.trim();
                    let newvideo = videoeditinput.value.trim();
                    let newingredients = ingredientseditinput.value.trim();
                    let newinstructions = instructionseditinput.value.trim();


                    let isImgInvalid = !newimg.startsWith('http://') && !newimg.startsWith('https://');
                    let isVideoInvalid = !newvideo.startsWith('http://') && !newvideo.startsWith('https://');

                    if (isImgInvalid && isVideoInvalid) {
                        showEditError('The video and image links are not valid.');
                        return;
                    }
                    else if (isImgInvalid) {
                        showEditError('Image link is not valid.');
                        return;
                    }
                    else if (isVideoInvalid) {
                        showEditError('Video link is not valid.');
                        return;
                    }
                    else {
                        if (editingrecipeid) {
                            currentcustomrecipes = currentcustomrecipes.map(recipe => {
                                if (recipe.id == editingrecipeid) {
                                    return {
                                        id: recipe.id,
                                        title: newtitle,
                                        img: newimg,
                                        videonew: newvideo,
                                        ingredients: newingredients,
                                        instructionsnew: newinstructions,
                                        author: recipe.author
                                    };
                                }
                                return recipe;
                            });

                            localStorage.setItem('myfoodrecipes', JSON.stringify(currentcustomrecipes));
                            editingrecipeid = null;
                        }

                        formeditrespie.reset();
                        formeditrespie.remove();


                        mainpage.style.display = 'flex';
                        mainpage.style.justifyContent = 'center';
                        mainpage.style.alignItems = 'center';

                        mainc1.style.display = 'flex';
                        mainc1.style.justifyContent = 'center';
                        mainc1.style.alignItems = 'center';

                        drinkspage.style.display = 'flex';
                        drinkspage.style.justifyContent = 'center';
                        drinkspage.style.alignItems = 'center';

                        newrespiecon.innerHTML = '';
                        display();
                    }
                });
            });


            cardimg.addEventListener('click', () => {
                mainpage.style.display = 'none';
                detailsrespie.innerHTML = ''
                document.body.appendChild(detailsrespie)
                console.log(card.id, 'id hai jissy click kiya')
                let onclickid = card.id;
                // detailsrespie.style.backgroundColor = 'red';
                detailsrespie.style.width = '100%';
                detailsrespie.style.maxWidth = '1200px';
                detailsrespie.style.margin = '110px auto 0 auto';
                detailsrespie.style.height = 'auto';
                detailsrespie.style.display = 'flex';
                detailsrespie.style.flexDirection = 'row';
                detailsrespie.style.alignItems = 'center';
                detailsrespie.style.justifyContent = 'center';
                detailsrespie.style.marginTop = ' 110px';
                detailsrespie.style.columnGap = '2%';
                detailsrespie.classList = 'detailsrespie'
                detailsrespie.scrollIntoView({ behavior: 'smooth', block: 'start' });

                watchvideospage.display = 'none';
                watchvideospage.innerHTML = '';
                let respieitem = document.createElement('div');
                detailsrespie.appendChild(respieitem);
                respieitem.style.backgroundColor = 'brown';
                respieitem.className = 'respieitem w-[90%] md:w-[35%] h-[600px] flex flex-col items-center justify-between p-6 rounded-[30px] shadow-xl';

                let ingredients = document.createElement('h1');
                respieitem.appendChild(ingredients);
                ingredients.textContent = 'Ingredients:';
                ingredients.className = 'w-[90%] h-[50px] flex flex-col items-center justify-center font-sans font-bold text-[32px] text-black m-0';

                let ingredientslist = document.createElement('div');
                respieitem.appendChild(ingredientslist);
                ingredientslist.textContent = respie.ingredients;
                ingredientslist.style.color = 'white';
                ingredientslist.className = 'ingredients-text w-[90%] h-[250px] flex flex-col items-center justify-start overflow-y-auto font-sans text-[17px] text-center px-3 py-2 mt-[7px] rounded-[15px] break-words whitespace-pre-wrap scrollbar-none';
                ingredientslist.style.scrollbarWidth = 'none';

                let instructions = document.createElement('h1');
                respieitem.appendChild(instructions);
                instructions.textContent = 'Instructions:';
                instructions.className = 'w-[85%] h-[55px] flex flex-col items-center justify-center font-sans font-bold text-[32px] text-black m-0 mt-2';

                let instrlist = document.createElement('div');
                respieitem.appendChild(instrlist);
                instrlist.textContent = respie.instructionsnew;
                instrlist.className = 'instructions-text w-[85%] h-[190px] flex flex-col items-center justify-start text-center overflow-y-auto font-sans text-[16px] px-2 py-1 leading-relaxed break-words whitespace-pre-wrap scrollbar-none';
                instrlist.style.color = '#f1faee';
                instrlist.style.scrollbarWidth = 'none';

                let videoside = document.createElement('div');
                detailsrespie.appendChild(videoside);
                videoside.style.width = '60%';
                videoside.style.height = '600px';
                // videoside.style.backgroundColor = 'blue';
                videoside.style.display = 'flex';
                videoside.style.flexDirection = 'column';
                videoside.style.alignItems = 'center';
                // videoside.style.justifyContent = 'center';
                videoside.style.rowGap = '3%';
                videoside.classList = 'videoside';

                let videobox = document.createElement('div');
                videoside.appendChild(videobox);
                videobox.style.width = '90%';
                videobox.style.height = '420px';
                videobox.style.backgroundColor = 'black';
                videobox.style.display = 'flex';
                videobox.style.flexDirection = 'column';
                videobox.style.alignItems = 'center';
                videobox.style.justifyContent = 'center';
                videobox.style.borderRadius = '30px'
                videobox.style.border = '1px solid gray';
                videobox.style.backgroundImage = "url('login.jpg')"

                let videoTag = document.createElement('iframe');

                let watchbtn = document.createElement('button');
                watchbtn.innerText = "Watch video";
                watchbtn.style.width = "30%";
                watchbtn.style.height = "40px";
                watchbtn.style.backgroundColor = 'brown';
                watchbtn.style.color = "white";
                watchbtn.style.border = "none";
                watchbtn.style.cursor = "pointer";
                watchbtn.style.borderRadius = '30px'
                watchbtn.style.fontWeight = "bold";
                videoside.appendChild(watchbtn);

                watchbtn.addEventListener('click', () => {


                    console.log('click py data chala gya hai ab');
                    let currentuser = localStorage.getItem('currentuser');
                    if (currentuser === null || currentuser === false) {
                        drinksrespie.style.display = 'none';
                        loginpage.style.display = 'flex';
                        loginpage.style.flexDirection = 'column';
                        loginpage.style.alignContent = 'center';
                        loginpage.style.justifyContent = 'center';
                        mainc1.style.display = 'none';
                        detailsrespie.style.display = 'none';
                    }
                    else {
                        console.log(currentuser);
                        videobox.appendChild(videoTag);

                        let currentuserarray = 'watchedvideos' + currentuser;

                        let myVideos = JSON.parse(localStorage.getItem(currentuserarray)) || [];

                        let datavideo = {
                            videoimg: respie.img
                        };

                        videoTag.src = respie.videonew;
                        videoTag.style.width = '100%';
                        videoTag.style.height = '100%';
                        videoTag.style.borderRadius = '30px';
                        videoTag.style.borderRadius = '30px';
                        videobox.appendChild(videoTag);

                        let existvideo = myVideos.some((vdo) => {
                            return vdo.videoimg === datavideo.videoimg;
                        });

                        if (existvideo) {
                            console.log('Ye video pehle se hai.');
                        } else {
                            myVideos.push(datavideo);
                            localStorage.setItem(currentuserarray, JSON.stringify(myVideos));
                            console.log('Nayi video add ho gayi!');
                        }
                    }
                });
            });
        });
    }
    else {
        console.log('not yet added respie ');
    }
}

let data = '';
await fetch('1.json')
    .then(Response => {
        data = Response.json();
        console.log(data);
        return data;
    }

    ).then(getdata => {
        getdata.cardsdetails.forEach((item) => {

            let dataimg = item.img;
            let dataid = item.id;
            let datatitle = item.title;
            let dataingredients = item.ingredients;
            let datainstructions = item.instructions;
            let videolink = item.link;

            let card = document.createElement('div');
            mainc7.appendChild(card);
            card.style.width = '23%';
            card.style.height = '280px';
            card.style.borderRadius = '10px';
            card.style.display = 'flex';
            card.style.flexDirection = 'column';
            card.style.alignContent = 'center';
            card.style.justifyContent = 'center';
            card.id = dataid;
            card.className = 'all-recipe-cards';

            let cardimg = document.createElement('img');
            card.appendChild(cardimg);
            cardimg.style.width = '100%';
            cardimg.style.height = '210px';
            cardimg.style.borderRadius = '10px';
            cardimg.style.display = 'flex';
            cardimg.style.flexDirection = 'column';
            cardimg.style.alignContent = 'center';
            cardimg.style.justifyContent = 'center';
            cardimg.style.cursor = 'pointer';
            cardimg.src = dataimg;
            // cardimg.style.backgroundColor = 'green'

            let cardtitle = document.createElement('div');
            card.appendChild(cardtitle);
            cardtitle.style.width = '100%';
            cardtitle.style.height = '80px';
            cardtitle.style.borderRadius = '10px';
            cardtitle.style.display = 'flex';
            cardtitle.style.flexDirection = 'column';
            cardtitle.style.alignItems = 'center';
            cardtitle.style.justifyContent = 'center';
            cardtitle.textContent = datatitle;
            cardtitle.style.fontFamily = 'Arial';
            cardtitle.style.fontWeight = 'bold';
            cardtitle.style.fontSize = '18px';
            cardtitle.style.cursor = 'pointer';
            cardtitle.style.color = 'white'
            cardtitle.style.textAlign = 'center'
            cardtitle.addEventListener('mouseenter', () => {
                cardtitle.style.color = 'orange';

            }
            )
            cardtitle.addEventListener('mouseleave', () => {
                cardtitle.style.color = 'white';
            }
            )
            card.addEventListener('click', () => {
                mainpage.style.display = 'none';
                document.body.appendChild(detailsrespie)
                console.log(card.id, 'id hai jissy click kiya')
                let onclickid = card.id;
                // detailsrespie.style.backgroundColor = 'red';
                detailsrespie.style.width = '100%';
                detailsrespie.style.height = 'auto';
                detailsrespie.style.display = 'flex';
                detailsrespie.style.flexDirection = 'row';
                detailsrespie.style.alignItems = 'center';
                detailsrespie.style.justifyContent = 'center';
                detailsrespie.style.marginTop = ' 110px';
                detailsrespie.style.columnGap = '2%';
                detailsrespie.classList = 'detailsrespie'
                watchvideospage.display = 'none';
                watchvideospage.innerHTML = '';
                detailsrespie.scrollIntoView({ behavior: 'smooth', block: 'start' });

                let respieitem = document.createElement('div');
                detailsrespie.appendChild(respieitem);


                respieitem.style.backgroundColor = 'brown';
                respieitem.className = 'respieitemdri w-[90%] md:w-[35%] h-[600px] flex flex-col items-center justify-between p-6 rounded-[30px] shadow-xl';


                let ingredients = document.createElement('h1');
                respieitem.appendChild(ingredients);
                ingredients.textContent = 'Ingredients:';

                ingredients.className = 'w-[90%] h-[50px] flex flex-col items-center justify-center font-sans font-bold text-[32px] text-black m-0';


                let ingredientslist = document.createElement('div');
                respieitem.appendChild(ingredientslist);

                ingredientslist.className = 'w-[90%] h-[220px] flex flex-col items-center justify-start overflow-y-auto font-sans text-[17px] text-center px-2 py-1';
                ingredientslist.style.scrollbarWidth = 'none';
                ingredientslist.style.msOverflowStyle = 'none';

                let makelistunorder = document.createElement('ul');
                makelistunorder.className = 'list-none m-0 p-0 text-center';
                ingredientslist.appendChild(makelistunorder);

                item.ingredients.forEach(ing => {
                    let makelist = document.createElement('li');
                    makelistunorder.appendChild(makelist);
                    makelist.textContent = ing;

                    makelist.style.color = '#f1faee';
                    makelist.className = 'mb-1';


                    let br = document.createElement('br');
                    makelistunorder.appendChild(br);
                });

                let instructions = document.createElement('h1');
                respieitem.appendChild(instructions);
                instructions.textContent = 'Instructions:';
                instructions.className = 'w-[85%] h-[55px] flex flex-col items-center justify-center font-sans font-bold text-[32px] text-black m-0 mt-2';

                let instrlist = document.createElement('div');
                respieitem.appendChild(instrlist);
                instrlist.textContent = datainstructions;

                instrlist.className = 'w-[85%] h-[190px] flex flex-col items-center justify-start text-center overflow-y-auto font-sans text-[16px] px-1 py-1 leading-relaxed scrollbar-none';


                instrlist.style.color = '#f1faee';


                let videoside = document.createElement('div');
                detailsrespie.appendChild(videoside);
                videoside.style.width = '60%';
                videoside.style.height = '600px';
                // videoside.style.backgroundColor = 'blue';
                videoside.style.display = 'flex';
                videoside.style.flexDirection = 'column';
                videoside.style.alignItems = 'center';
                // videoside.style.justifyContent = 'center';
                videoside.style.rowGap = '3%';
                videoside.classList = 'videoside';

                let videobox = document.createElement('div');
                videoside.appendChild(videobox);
                videobox.style.width = '90%';
                videobox.style.height = '420px';
                videobox.style.backgroundColor = 'black';
                videobox.style.display = 'flex';
                videobox.style.flexDirection = 'column';
                videobox.style.alignItems = 'center';
                videobox.style.justifyContent = 'center';
                videobox.style.borderRadius = '30px'
                videobox.style.border = '1px solid gray';
                videobox.style.backgroundImage = 'url("login.jpg")';
                let videoTag = document.createElement('iframe');



                let watchbtn = document.createElement('button');
                watchbtn.innerText = "Watch video";
                watchbtn.style.width = "30%";
                watchbtn.style.height = "40px";
                watchbtn.style.backgroundColor = 'brown';
                watchbtn.style.color = "white";
                watchbtn.style.border = "none";
                watchbtn.style.cursor = "pointer";
                watchbtn.style.borderRadius = '30px'
                watchbtn.style.fontWeight = "bold";
                videoside.appendChild(watchbtn);

                watchbtn.addEventListener('click', () => {


                    console.log('click py data chala gya hai ab')
                    console.log('hehehe');
                    let currentuser = localStorage.getItem('currentuser');
                    if (currentuser === null || currentuser === false) {
                        drinksrespie.style.display = 'none';
                        loginpage.style.display = 'flex';
                        loginpage.style.flexDirection = 'column';
                        loginpage.style.alignContent = 'center';
                        loginpage.style.justifyContent = 'center'
                        mainc1.style.display = 'none';
                        detailsrespie.style.display = 'none'

                    }
                    else {
                        console.log(currentuser);
                        videobox.appendChild(videoTag);

                        let currentuserarray = 'watchedvideos' + currentuser;

                        let myVideos = JSON.parse(localStorage.getItem(currentuserarray)) || [];

                        let datavideo = {
                            videoimg: dataimg
                        };


                        videoTag.src = videolink;
                        videoTag.style.width = '100%';
                        videoTag.style.height = '100%';
                        videoTag.style.borderRadius = '30px';
                        videoTag.style.borderRadius = '30px';
                        videobox.appendChild(videoTag);

                        let existvideo = myVideos.some((vdo) => {
                            return vdo.videoimg === datavideo.videoimg;
                        });

                        if (existvideo) {
                            console.log('Ye video pehle se hai.');
                        } else {
                            myVideos.push(datavideo);
                            localStorage.setItem(currentuserarray, JSON.stringify(myVideos));
                            console.log('Nayi video add ho gayi!');
                        }
                    }
                })

            }
            )
        });

    }
    )
    .catch(error => {
        console.log('error in finding data ', error);
    }
    )

let mainc8 = document.createElement('img');
mainpage.appendChild(mainc8);
mainc8.style.width = '70%';
mainc8.style.height = '500px';
mainc8.style.backgroundColor = 'gray';
mainc8.style.display = 'flex';
mainc8.style.flexDirection = 'row';
mainc8.style.justifyContent = 'center';
mainc8.style.alignContent = 'center';
mainc8.style.columnGap = '2%'
mainc8.style.rowGap = '40px';
mainc8.style.borderRadius = '20px';
mainc8.style.marginTop = '3%'
mainc8.src = 'tha nks pic.webp';
mainc8.classList = 'c8'

let drinkspage = document.createElement('div');
document.body.appendChild(drinkspage);
drinkspage.style.marginTop = '110px';
drinkspage.style.backgroundColor = 'black';
drinkspage.style.maxWidth = '1200px';
drinkspage.style.width = '100%';
drinkspage.style.height = 'auto';
drinkspage.style.display = 'flex';
drinkspage.style.display = 'none';
drinkspage.className = 'drinkpage'
drinkspage.scrollIntoView({ behavior: 'smooth', block: 'start' });


drinkspage.style.flexDirection = 'column';
// drinkspage.style.justifyContent = 'center';
drinkspage.style.alignItems = 'center';

let drinkc1 = document.createElement('h2');
drinkspage.appendChild(drinkc1);
// drinkc1.style.backgroundColor = 'green';
drinkc1.style.width = '95%';
drinkc1.style.height = 'auto';
drinkc1.style.display = 'flex';
drinkc1.style.flexDirection = 'column';
drinkc1.style.justifyContent = 'center';
drinkc1.style.alignItems = 'center';
drinkc1.style.marginTop = '5%';
drinkc1.style.fontFamily = 'Arial';
drinkc1.style.color = 'white'
drinkc1.style.fontSize = '39px';
drinkc1.textContent = 'Enjoy Drinks';
drinkc1.classList = 'enjoydrinks'
// drinkc1.style.marginTop = '-10px';

let addrespiebtn2 = document.createElement('button');
drinkspage.appendChild(addrespiebtn2);
addrespiebtn2.style.width = '15%';
addrespiebtn2.style.height = '39px';
addrespiebtn2.style.backgroundColor = 'brown';
addrespiebtn2.style.marginBottom = '2%';
addrespiebtn2.style.borderRadius = '20px';
addrespiebtn2.type = 'button';
addrespiebtn2.style.border = 'none';
addrespiebtn2.textContent = 'Add New Respie';
addrespiebtn2.style.fontFamily = 'Arial';
addrespiebtn2.style.color = '#e8e8e6';
addrespiebtn2.style.fontSize = '16px';
addrespiebtn2.style.textAlign = 'center';
addrespiebtn2.style.cursor = 'pointer';
addrespiebtn2.id = 'addrespiebtn';
addrespiebtn2.classList = 'addrespiebtn2';
addrespiebtn.classList = 'addrespiebtn'
addrespiebtn2.style.display = 'none';


let newrespiecon2 = document.createElement('div');
drinkspage.appendChild(newrespiecon2);

newrespiecon2.style.width = '95%';
newrespiecon2.style.height = 'auto';
// newrespiecon.style.backgroundColor = 'gray';
newrespiecon2.style.display = 'flex';
newrespiecon2.style.flexDirection = 'row';
newrespiecon2.style.flexWrap = 'wrap';
newrespiecon2.style.justifyContent = 'center';
newrespiecon2.style.columnGap = '2%'
newrespiecon2.style.marginTop = '1%';
newrespiecon2.style.rowGap = '10px';
newrespiecon2.classList = 'newrespiecon2';
newrespiecon.classList = 'newrespiecon';

display2();

addrespiebtn2.onclick = () => {
    let formnewrespie2 = document.createElement('form');
    formnewrespie2.className = 'formnewrespie2 fixed top-[10%] left-[5%] md:left-[30%] w-[90%] md:w-[35%] h-auto min-h-[530px] flex flex-col justify-center items-center rounded-[20px] p-6 shadow-2xl z-50';
    formnewrespie2.innerHTML = '';

    formnewrespie2.style.backgroundColor = 'brown';

    mainc1.style.display = 'none';
    mainpage.style.display = 'none';
    drinkspage.style.display = 'none';
    formnewrespie2.innerHTML = '';
    document.body.appendChild(formnewrespie2);
    formnewrespie2.id = 'formnewrespie2';

    let headingnewrespie = document.createElement('h1');
    headingnewrespie.className = 'flex flex-col items-center w-[95%] h-[40px] text-black font-sans font-bold text-2xl mb-4 text-center';
    headingnewrespie.textContent = 'Add Your Details';
    formnewrespie2.appendChild(headingnewrespie);

   



let titleInput = document.createElement('input');
titleInput.type = 'text';
titleInput.placeholder = 'enter recipe title';
titleInput.className = 'w-[85%] mb-3 p-2.5 rounded-[5px] border border-gray-300 bg-white text-black font-sans placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-black';
formnewrespie2.appendChild(titleInput);

let imgInput = document.createElement('input');
imgInput.type = 'text';
imgInput.placeholder = 'enter image url';
imgInput.title = "please enter a valid image url starting with http";
imgInput.className = 'w-[85%] mb-3 p-2.5 rounded-[5px] border border-gray-300 bg-white text-black font-sans placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-black';
formnewrespie2.appendChild(imgInput);

let videoInput = document.createElement('input');
videoInput.type = 'text';
videoInput.placeholder = 'enter video link (youtube/drive)';
videoInput.title = "please enter a valid video url starting with http";
videoInput.className = 'w-[85%] mb-3 p-2.5 rounded-[5px] border border-gray-300 bg-white text-black font-sans placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-black';
formnewrespie2.appendChild(videoInput);

let ingredientsInput = document.createElement('textarea');
ingredientsInput.placeholder = 'enter ingredients (e.g., 2 eggs, 1 cup sugar)';
ingredientsInput.className = 'w-[85%] h-[60px] mb-3 p-2.5 rounded-[5px] border border-gray-300 bg-white text-black font-sans placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-black resize-none';
formnewrespie2.appendChild(ingredientsInput);

let instructionsInput = document.createElement('textarea');
instructionsInput.placeholder = 'enter step-by-step instructions';
instructionsInput.className = 'w-[85%] h-[80px] mb-3 p-2.5 rounded-[5px] border border-gray-300 bg-white text-black font-sans placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-black resize-none';
formnewrespie2.appendChild(instructionsInput);

let submitBtn = document.createElement('button');
submitBtn.type = 'submit';
submitBtn.innerText = 'add recipe';
submitBtn.className = 'px-6 py-2.5 bg-black text-white rounded-[20px] font-sans font-bold cursor-pointer hover:bg-gray-900 transition-colors duration-200 mt-2';
formnewrespie2.appendChild(submitBtn);




    formnewrespie2.addEventListener('submit', (e) => {
        e.preventDefault();

        let imgLink = imgInput.value.trim();
        let videoLink = videoInput.value.trim();

        if (!(imgLink.startsWith('http') || videoLink.startsWith('http'))) {
            showError('The video and image links are not valid.');
        }
        else if (!imgLink.startsWith('http')) {
            showError('Image link is not valid.');
        }
        else if (!videoLink.startsWith('http')) {
            showError('Video link is not valid.');
        }
        else {
            let currentcustomrecipes = JSON.parse(localStorage.getItem('mydrinksrecipes')) || [];
            let getdataintforname = JSON.parse(localStorage.getItem('userdatareg')) || [];
            let currentuserforname = localStorage.getItem('currentuser');

            let getname = getdataintforname.find((user) => user.id == currentuserforname);
            let authorName;

            if (getname) {
                authorName = getname.usern;
            } else {
                authorName = "Guest";
            }
            let recipecounter = Number(localStorage.getItem('recipecounter')) || 0;
            recipecounter++;

            let newrecipeobject = {
                id: recipecounter,
                title: titleInput.value.trim(),
                img: imgLink,
                videonew: videoLink,
                ingredients: ingredientsInput.value.trim(),
                instructionsnew: instructionsInput.value.trim(),
                author: authorName,
            };

            localStorage.setItem('recipecounter', recipecounter);
            currentcustomrecipes.unshift(newrecipeobject);
            localStorage.setItem('mydrinksrecipes', JSON.stringify(currentcustomrecipes));

            formnewrespie2.remove();

            mainc1.style.display = 'flex';
            mainc1.style.justifyContent = 'center';
            mainc1.style.alignItems = 'center';

            drinkspage.style.display = 'flex';
            drinkspage.style.justifyContent = 'center';
            drinkspage.style.alignItems = 'center';

            newrespiecon2.innerHTML = '';
            display2();
        }

        function showError(messageText) {
            let oldMsg = formnewrespie2.querySelector('.error-msg');
            if (oldMsg) {
                oldMsg.remove();
            }
            let msg = document.createElement('div');
            msg.className = 'error-msg w-[85%] text-center font-sans text-[15px] font-semibold text-blue-200 mt-3 transition-opacity duration-300';
            msg.textContent = messageText;
            formnewrespie2.appendChild(msg);

            setTimeout(() => {
                if (msg.parentNode) {
                    formnewrespie2.removeChild(msg);
                }
            }, 3000);
        }
    })
}
function display2() {
    let currentcustomrecipes = JSON.parse(localStorage.getItem('mydrinksrecipes')) || [];

    newrespiecon2.innerHTML = '';

    if (currentcustomrecipes.length > 0) {

        currentcustomrecipes.forEach((respie, index) => {

            let card = document.createElement('div');
            newrespiecon2.appendChild(card);
            card.style.width = '23%';
            card.style.height = 'auto';
            card.style.borderRadius = '10px';
            card.style.display = 'flex';
            card.style.flexDirection = 'column';
            card.style.alignContent = 'center';
            card.style.justifyContent = 'center';
            card.classList = 'card';

            let cardimg = document.createElement('img');
            card.appendChild(cardimg);
            cardimg.style.width = '100%';
            cardimg.style.height = '210px';
            cardimg.style.borderRadius = '10px';
            cardimg.style.display = 'flex';
            cardimg.style.flexDirection = 'column';
            cardimg.style.alignContent = 'center';
            cardimg.style.justifyContent = 'center';
            cardimg.style.cursor = 'pointer';
            cardimg.referrerPolicy = "no-referrer";
            cardimg.src = respie.img;
            cardimg.style.objectFit = 'cover';
            cardimg.style.objectPosition = 'center';
            cardimg.style.cursor = 'pointer';

            let cardtitle = document.createElement('div');
            card.appendChild(cardtitle);
            cardtitle.style.width = '100%';
            cardtitle.style.height = 'auto';
            cardtitle.style.borderRadius = '10px';
            cardtitle.style.display = 'flex';
            cardtitle.style.flexDirection = 'column';
            cardtitle.style.alignItems = 'center';
            cardtitle.style.justifyContent = 'center';
            cardtitle.style.fontFamily = 'Arial';
            cardtitle.style.fontWeight = 'bold';
            cardtitle.style.fontSize = '18px';
            cardtitle.style.cursor = 'pointer';
            cardtitle.style.color = 'white';
            cardtitle.style.textAlign = 'center';

            let title = document.createElement('div');
            cardtitle.appendChild(title);
            title.style.width = '90%';
            title.style.height = '30px';
            title.style.borderRadius = '10px';
            title.style.display = 'flex';
            title.style.flexDirection = 'column';
            title.style.alignItems = 'center';
            title.style.justifyContent = 'center';
            title.style.fontFamily = 'Arial';
            title.style.fontWeight = 'bold';
            title.style.fontSize = '18px';
            title.style.cursor = 'pointer';
            title.style.color = 'white';
            title.style.textAlign = 'center';
            title.textContent = respie.title;

            let author = document.createElement('div');
            cardtitle.appendChild(author);
            author.style.width = '100%';
            author.style.height = '40px';
            author.style.borderRadius = '10px';
            author.style.display = 'flex';
            author.style.flexDirection = 'column';
            author.style.alignItems = 'center';
            author.style.justifyContent = 'center';
            author.style.fontFamily = 'Arial';
            author.style.fontWeight = 'bold';
            author.style.fontSize = '18px';
            author.style.cursor = 'pointer';
            author.style.color = 'white';
            author.style.textAlign = 'center';
            author.textContent = "Add By " + respie.author;

            let del = document.createElement('div');
            cardtitle.appendChild(del);
            del.style.width = '40%';
            del.style.height = '40px';
            del.style.borderRadius = '10px';
            del.style.display = 'flex';
            del.style.flexDirection = 'column';
            del.style.alignItems = 'center';
            del.style.justifyContent = 'center';
            del.style.fontFamily = 'Arial';
            del.style.fontWeight = 'bold';
            del.style.fontSize = '18px';
            del.style.cursor = 'pointer';
            del.style.color = 'white';
            del.style.textAlign = 'center';
            del.textContent = 'Delete';
            del.style.backgroundColor = 'brown';

            del.addEventListener('click', () => {
                card.remove();
                currentcustomrecipes = currentcustomrecipes.filter(recipe => recipe.id !== respie.id);
                localStorage.setItem('mydrinksrecipes', JSON.stringify(currentcustomrecipes));
            });

            let editingrecipeid = null;
            let editbtn = document.createElement('div');
            cardtitle.appendChild(editbtn);
            editbtn.style.width = '40%';
            editbtn.style.marginTop = '10px';
            editbtn.style.height = '40px';
            editbtn.style.borderRadius = '10px';
            editbtn.style.display = 'flex';
            editbtn.style.flexDirection = 'column';
            editbtn.style.alignItems = 'center';
            editbtn.style.justifyContent = 'center';
            editbtn.style.fontFamily = 'Arial';
            editbtn.style.fontWeight = 'bold';
            editbtn.style.fontSize = '18px';
            editbtn.style.cursor = 'pointer';
            editbtn.style.color = 'white';
            editbtn.style.textAlign = 'center';
            editbtn.textContent = 'Edit';
            editbtn.style.backgroundColor = 'brown';

            editbtn.addEventListener('click', (e) => {
                e.stopPropagation();

                let currentcustomrecipes = JSON.parse(localStorage.getItem('mydrinksrecipes')) || [];

                mainc1.style.display = 'none';
                mainpage.style.display = 'none';
                drinkspage.style.display = 'none';

                let formeditrespie = document.createElement('form');
                formeditrespie.id = 'formeditrespie';
                formeditrespie.className = 'formeditrespie fixed top-[10%] left-[5%] md:left-[30%] w-[90%] md:w-[35%] h-auto min-h-[530px] flex flex-col justify-center items-center rounded-[20px] p-6 shadow-2xl z-50';
                formeditrespie.style.backgroundColor = 'brown';

                editingrecipeid = respie.id;
                document.body.appendChild(formeditrespie);

                let headingeditrespie = document.createElement('h1');
                headingeditrespie.className = 'flex flex-col items-center w-[95%] h-[40px] text-black font-sans font-bold text-2xl mb-4 text-center';
                headingeditrespie.textContent = 'Edit Your Details';
                formeditrespie.appendChild(headingeditrespie);

                let titleeditinput = document.createElement('input');
                titleeditinput.type = 'text';
                titleeditinput.id = 'titleeditinput';
                titleeditinput.placeholder = 'Enter Recipe Title';
                titleeditinput.className = 'w-[85%] mb-3 p-2.5 rounded-[5px] border border-gray-300 bg-white text-black font-sans placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-black';
                titleeditinput.value = respie.title || '';
                formeditrespie.appendChild(titleeditinput);

                let imgeditinput = document.createElement('input');
                imgeditinput.type = 'text';
                imgeditinput.id = 'imgeditinput';
                imgeditinput.placeholder = 'Enter Image URL';
                imgeditinput.className = 'w-[85%] mb-3 p-2.5 rounded-[5px] border border-gray-300 bg-white text-black font-sans placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-black';
                imgeditinput.value = respie.img || '';
                formeditrespie.appendChild(imgeditinput);

                let videoeditinput = document.createElement('input');
                videoeditinput.type = 'text';
                videoeditinput.id = 'videoeditinput';
                videoeditinput.placeholder = 'Enter Video Link (YouTube/Drive)';
                videoeditinput.className = 'w-[85%] mb-3 p-2.5 rounded-[5px] border border-gray-300 bg-white text-black font-sans placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-black';
                videoeditinput.value = respie.videonew || '';
                formeditrespie.appendChild(videoeditinput);

                let ingredientseditinput = document.createElement('textarea');
                ingredientseditinput.id = 'ingredientseditinput';
                ingredientseditinput.placeholder = 'Enter Ingredients (e.g., 2 eggs, 1 cup sugar)';
                ingredientseditinput.className = 'w-[85%] mb-3 p-2.5 rounded-[5px] border border-gray-300 bg-white text-black font-sans placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-black h-[60px] resize-none';
                ingredientseditinput.value = respie.ingredients || '';
                formeditrespie.appendChild(ingredientseditinput);

                let instructionseditinput = document.createElement('textarea');
                instructionseditinput.id = 'instructionseditinput';
                instructionseditinput.placeholder = 'Enter Step-by-Step Instructions';
                instructionseditinput.className = 'w-[85%] mb-3 p-2.5 rounded-[5px] border border-gray-300 bg-white text-black font-sans placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-black h-[80px] resize-none';
                instructionseditinput.value = respie.instructionsnew || '';
                formeditrespie.appendChild(instructionseditinput);

                let editSubmitBtn = document.createElement('button');
                editSubmitBtn.type = 'submit';
                editSubmitBtn.innerText = 'Save Changes';
                editSubmitBtn.className = 'px-6 py-2.5 bg-black text-white rounded-[20px] font-sans font-bold cursor-pointer hover:bg-gray-900 transition-colors duration-200 mt-2';
                formeditrespie.appendChild(editSubmitBtn);

                function showEditError(messageText) {
                    let oldMsg = formeditrespie.querySelector('.error-msg');
                    if (oldMsg) oldMsg.remove();

                    let msg = document.createElement('div');

                    msg.className = 'error-msg w-[85%] text-center font-sans text-[15px] font-semibold text-blue-200 mt-3';
                    msg.textContent = messageText;
                    formeditrespie.appendChild(msg);


                    setTimeout(() => {
                        if (msg.parentNode) msg.remove();
                    }, 3000);
                }


                formeditrespie.addEventListener('submit', (e) => {
                    e.preventDefault();

                    let newtitle = titleeditinput.value.trim();
                    let newimg = imgeditinput.value.trim();
                    let newvideo = videoeditinput.value.trim();
                    let newingredients = ingredientseditinput.value.trim();
                    let newinstructions = instructionseditinput.value.trim();


                    let isImgInvalid = !newimg.startsWith('http://') && !newimg.startsWith('https://');
                    let isVideoInvalid = !newvideo.startsWith('http://') && !newvideo.startsWith('https://');

                    if (isImgInvalid && isVideoInvalid) {
                        showEditError('The video and image links are not valid.');
                        return;
                    }
                    else if (isImgInvalid) {
                        showEditError('Image link is not valid.');
                        return;
                    }
                    else if (isVideoInvalid) {
                        showEditError('Video link is not valid.');
                        return;
                    }
                    else {
                        if (editingrecipeid) {
                            currentcustomrecipes = currentcustomrecipes.map(recipe => {
                                if (recipe.id == editingrecipeid) {
                                    return {
                                        id: recipe.id,
                                        title: newtitle,
                                        img: newimg,
                                        videonew: newvideo,
                                        ingredients: newingredients,
                                        instructionsnew: newinstructions,
                                        author: recipe.author
                                    };
                                }
                                return recipe;
                            });

                            localStorage.setItem('mydrinksrecipes', JSON.stringify(currentcustomrecipes));
                            editingrecipeid = null;
                        }

                        formeditrespie.reset();
                        formeditrespie.remove();

                        // Screen layout wapis sahi karna
                        mainpage.style.display = 'none';


                        mainc1.style.display = 'flex';
                        mainc1.style.justifyContent = 'center';
                        mainc1.style.alignItems = 'center';

                        drinkspage.style.display = 'flex';
                        drinkspage.style.justifyContent = 'center';
                        drinkspage.style.alignItems = 'center';

                        newrespiecon2.innerHTML = '';
                        display2();
                    }
                });
            });



            cardimg.addEventListener('click', () => {
                mainpage.style.display = 'none';
                detailsrespie.innerHTML = ''
                drinkspage.style.display = 'none'
                document.body.appendChild(detailsrespie)
                console.log(card.id, 'id hai jissy click kiya')
                let onclickid = card.id;
                // detailsrespie.style.backgroundColor = 'red';
                detailsrespie.style.width = '100%';
                detailsrespie.style.height = 'auto';
                detailsrespie.style.maxWidth = '1200px';
                detailsrespie.style.display = 'flex';
                detailsrespie.style.flexDirection = 'row';
                detailsrespie.style.alignItems = 'center';
                detailsrespie.style.justifyContent = 'center';
                detailsrespie.style.marginTop = ' 110px';
                detailsrespie.style.columnGap = '2%';
                detailsrespie.classList = 'detailsrespie'
                watchvideospage.display = 'none'; detailsrespie.scrollIntoView({ behavior: 'smooth', block: 'start' });

                watchvideospage.innerHTML = '';




                let respieitem = document.createElement('div');
                detailsrespie.appendChild(respieitem);
                respieitem.style.backgroundColor = 'brown';
                respieitem.className = 'respieitem w-[90%] md:w-[35%] h-[600px] flex flex-col items-center justify-between p-6 rounded-[30px] shadow-xl';

                let ingredients = document.createElement('h1');
                respieitem.appendChild(ingredients);
                ingredients.textContent = 'Ingredients:';
                ingredients.className = 'w-[90%] h-[50px] flex flex-col items-center justify-center font-sans font-bold text-[32px] text-black m-0';

                let ingredientslist = document.createElement('div');
                respieitem.appendChild(ingredientslist);
                ingredientslist.textContent = respie.ingredients;
                ingredientslist.style.color = '#f1faee';
                ingredientslist.className = 'ingredients-text w-[90%] h-[250px] flex flex-col items-center justify-start overflow-y-auto font-sans text-[17px] text-center px-3 py-2 mt-[7px] break-words whitespace-pre-wrap scrollbar-none';
                ingredientslist.style.scrollbarWidth = 'none';

                let instructions = document.createElement('h1');
                respieitem.appendChild(instructions);
                instructions.textContent = 'Instructions:';
                instructions.className = 'w-[85%] h-[55px] flex flex-col items-center justify-center font-sans font-bold text-[32px] text-black m-0 mt-2';

                let instrlist = document.createElement('div');
                respieitem.appendChild(instrlist);
                instrlist.textContent = respie.instructionsnew;
                instrlist.className = 'instructions-text w-[85%] h-[190px] flex flex-col items-center justify-start text-center overflow-y-auto font-sans text-[16px] px-2 py-1 leading-relaxed break-words whitespace-pre-wrap scrollbar-none';
                instrlist.style.color = '#f1faee';
                instrlist.style.scrollbarWidth = 'none';


                let videoside = document.createElement('div');
                detailsrespie.appendChild(videoside);
                videoside.style.width = '60%';
                videoside.style.height = '600px';
                // videoside.style.backgroundColor = 'blue';
                videoside.style.display = 'flex';
                videoside.style.flexDirection = 'column';
                videoside.style.alignItems = 'center';
                // videoside.style.justifyContent = 'center';
                videoside.style.rowGap = '3%';
                videoside.classList = 'videoside';


                let videobox = document.createElement('img');
                videoside.appendChild(videobox);
                videobox.style.width = '90%';
                videobox.style.height = '420px';
                videobox.style.backgroundColor = 'black';
                videobox.style.display = 'flex';
                videobox.style.flexDirection = 'column';
                videobox.style.alignItems = 'center';
                videobox.style.justifyContent = 'center';
                videobox.style.borderRadius = '30px'
                videobox.style.border = '1px solid gray';
                videobox.style.backgroundImage = "url('login.jpg')";

                let videoTag = document.createElement('iframe');

                let watchbtn = document.createElement('button');
                watchbtn.innerText = "Watch video";
                watchbtn.style.width = "30%";
                watchbtn.style.height = "40px";
                watchbtn.style.backgroundColor = 'brown';
                watchbtn.style.color = "white";
                watchbtn.style.border = "none";
                watchbtn.style.cursor = "pointer";
                watchbtn.style.borderRadius = '30px'
                watchbtn.style.fontWeight = "bold";
                videoside.appendChild(watchbtn);


                watchbtn.addEventListener('click', () => {



                    let currentuser = localStorage.getItem('currentuser');
                    if (currentuser === null || currentuser === false) {
                        drinksrespie.style.display = 'none';
                        loginpage.style.display = 'flex';
                        loginpage.style.flexDirection = 'column';
                        loginpage.style.alignContent = 'center';
                        loginpage.style.justifyContent = 'center'
                        mainc1.style.display = 'none';
                        detailsrespie.style.display = 'none'

                    }
                    else {
                        console.log(currentuser);
                        videobox.appendChild(videoTag);

                        let currentuserarray = 'watchedvideos' + currentuser;

                        let myVideos = JSON.parse(localStorage.getItem(currentuserarray)) || [];

                        let datavideo = {
                            videoimg: respie.img
                        };

                        videoTag.src = respie.videonew;
                        videoTag.style.width = '100%';
                        videoTag.style.height = '100%';
                        videoTag.style.borderRadius = '30px';
                        videoTag.style.borderRadius = '30px';
                        videobox.appendChild(videoTag);
                        console.log('click py data chala gya hai ab')

                        let existvideo = myVideos.some((vdo) => {
                            return vdo.videoimg === datavideo.videoimg;
                        });

                        if (existvideo) {
                            console.log('Ye video pehle se hai.');
                        } else {
                            myVideos.push(datavideo);
                            localStorage.setItem(currentuserarray, JSON.stringify(myVideos));
                            console.log('Nayi video add ho gayi!');
                        }
                    }

                });
            });
        });


    }
    else {
        console.log('not yet added respie ');
    }
}

// display2();

let drinksdiv = document.createElement('div');
drinkspage.appendChild(drinksdiv);
// drinksdiv.style.backgroundColor = 'pink';
drinksdiv.style.width = '95%';
drinksdiv.style.height = 'auto';
drinksdiv.style.display = 'flex';
drinksdiv.style.justifyContent = 'center';
drinksdiv.style.alignItems = 'center';
drinksdiv.style.marginTop = '10px';
drinksdiv.style.flexDirection = 'row';
drinksdiv.style.flexWrap = 'wrap';
drinksdiv.style.columnGap = '4%'
drinksdiv.style.rowGap = '29px';

let drinksrespie = document.createElement('div');
let datadrinks = '';
fetch('1.json')
    .then(Response => {
        datadrinks = Response.json();
        console.log(datadrinks);
        return datadrinks;
    }

    ).then(getdatadrinks => {

        getdatadrinks.drinksdetails.forEach((item) => {

            let dataimgdri = item.img;
            let dataiddri = item.id;
            let datatitledri = item.title;
            let dataingredientsdri = item.ingredients;
            let datainstructionsdri = item.instructions;
            let videolinkdri = item.link;

            let carddri = document.createElement('div');
            drinksdiv.appendChild(carddri);
            carddri.style.width = '21%';
            carddri.style.height = '290px';
            carddri.style.borderRadius = '10px';
            carddri.style.display = 'flex';
            carddri.style.flexDirection = 'column';
            carddri.style.alignContent = 'center';
            carddri.style.justifyContent = 'center';
            carddri.id = dataiddri;
            carddri.className = 'drinks-recipe-cards';

            let cardimg = document.createElement('img');
            carddri.appendChild(cardimg);
            cardimg.style.width = '100%';
            cardimg.style.height = '210px';
            cardimg.style.borderRadius = '10px';
            cardimg.style.display = 'flex';
            cardimg.style.flexDirection = 'column';
            cardimg.style.alignContent = 'center';
            cardimg.style.justifyContent = 'center';
            cardimg.style.cursor = 'pointer';
            cardimg.src = dataimgdri;
            // cardimg.style.backgroundColor = 'green'

            let cardtitle = document.createElement('div');
            carddri.appendChild(cardtitle);
            cardtitle.style.width = '100%';
            cardtitle.style.height = '80px';
            cardtitle.style.borderRadius = '10px';
            cardtitle.style.display = 'flex';
            cardtitle.style.flexDirection = 'column';
            cardtitle.style.alignItems = 'center';
            cardtitle.style.justifyContent = 'center';
            cardtitle.textContent = datatitledri;
            cardtitle.style.fontFamily = 'Arial';
            cardtitle.style.fontWeight = 'bold';
            cardtitle.style.fontSize = '18px';
            cardtitle.style.cursor = 'pointer';
            cardtitle.style.color = 'white'
            cardtitle.style.textAlign = 'center'
            cardtitle.addEventListener('mouseenter', () => {
                cardtitle.style.color = 'orange';
            }
            )
            cardtitle.addEventListener('mouseleave', () => {
                cardtitle.style.color = 'white';
            }
            )
            carddri.addEventListener('click', () => {
                drinkspage.style.display = 'none';
                document.body.appendChild(drinksrespie)
                console.log(carddri.id, 'id hai jissy click kiya')
                let onclickid = carddri.id;
                // detailsrespie.style.backgroundColor = 'red';
                drinksrespie.style.width = '100%';
                drinksrespie.style.height = 'auto';
                drinksrespie.style.display = 'flex';
                drinksrespie.style.flexDirection = 'row';
                drinksrespie.style.alignItems = 'center';
                drinksrespie.style.justifyContent = 'center';
                drinksrespie.style.marginTop = ' 110px';
                drinksrespie.style.columnGap = '2%'
                drinksrespie.classList = 'drinksrespie'
                watchvideospage.style.display = 'none';
                watchvideospage.innerHTML = '';
                drinksrespie.scrollIntoView({ behavior: 'smooth', block: 'start' });

                watchvideospage.style.display = 'none';

                let respieitem = document.createElement('div');
                drinksrespie.appendChild(respieitem);
                respieitem.style.backgroundColor = 'brown';
                respieitem.className = 'respieitemdri w-[90%] md:w-[35%] h-[600px] flex flex-col items-center justify-between p-6 rounded-[30px] shadow-xl';

                let ingredients = document.createElement('h1');
                respieitem.appendChild(ingredients);
                ingredients.textContent = 'Ingredients:';
                ingredients.className = 'w-[90%] h-[50px] flex flex-col items-center justify-center font-sans font-bold text-[32px] text-black m-0';

                let ingredientslist = document.createElement('div');
                respieitem.appendChild(ingredientslist);
                ingredientslist.className = 'w-[90%] h-[220px] flex flex-col items-center justify-start overflow-y-auto font-sans text-[17px] text-center px-2 py-1';
                ingredientslist.style.scrollbarWidth = 'none';
                ingredientslist.style.msOverflowStyle = 'none';

                let makelistunorder = document.createElement('ul');
                makelistunorder.className = 'list-none m-0 p-0 text-center';
                ingredientslist.appendChild(makelistunorder);

                item.ingredients.forEach(ing => {
                    let makelist = document.createElement('li');
                    makelistunorder.appendChild(makelist);
                    makelist.textContent = ing;
                    makelist.style.color = '#f1faee';
                    makelist.className = 'mb-1';

                    let br = document.createElement('br');
                    makelistunorder.appendChild(br);
                });

                let instructions = document.createElement('h1');
                respieitem.appendChild(instructions);
                instructions.textContent = 'Instructions:';
                instructions.className = 'w-[85%] h-[55px] flex flex-col items-center justify-center font-sans font-bold text-[32px] text-black m-0 mt-2';

                let instrlist = document.createElement('div');
                respieitem.appendChild(instrlist);
                instrlist.textContent = datainstructionsdri;

                instrlist.className = 'w-[85%] h-[190px] flex flex-col items-center justify-start text-center overflow-y-auto font-sans text-[16px] px-1 py-1 leading-relaxed scrollbar-none';
                instrlist.style.color = '#f1faee';


                let videoside = document.createElement('div');
                drinksrespie.appendChild(videoside);
                videoside.style.width = '60%';
                videoside.style.height = '600px';
                // videoside.style.backgroundColor = 'blue';
                videoside.style.display = 'flex';
                videoside.style.flexDirection = 'column';
                videoside.style.alignItems = 'center';
                // videoside.style.justifyContent = 'center';
                videoside.style.rowGap = '3%';
                videoside.classList = 'videosidedri';

                let videobox = document.createElement('div');
                videoside.appendChild(videobox);
                videobox.style.width = '90%';
                videobox.style.height = '420px';
                videobox.style.backgroundColor = 'black';
                videobox.style.display = 'flex';
                videobox.style.flexDirection = 'column';
                videobox.style.alignItems = 'center';
                videobox.style.justifyContent = 'center';
                videobox.style.borderRadius = '30px'
                videobox.style.border = '1px solid gray';
                videobox.src = ''
                videobox.style.backgroundImage = "url('login.jpg')"

                let videoTag = document.createElement('iframe');


                let watchbtn = document.createElement('button');
                watchbtn.innerText = "Watch video";
                watchbtn.style.width = "30%";
                watchbtn.style.height = "40px";
                watchbtn.style.backgroundColor = 'brown';
                watchbtn.style.color = "white";
                watchbtn.style.border = "none";
                watchbtn.style.cursor = "pointer";
                watchbtn.style.borderRadius = '30px'
                watchbtn.style.fontWeight = "bold";
                videoside.appendChild(watchbtn);



                console.log(' drinks kykliyeee click py data chala gya hai ab')

                watchbtn.addEventListener('mouseenter', () => {


                    let currentuser = localStorage.getItem('currentuser');
                    if (currentuser === null || currentuser === false) {

                        drinksrespie.style.display = 'none';
                        loginpage.style.display = 'flex';
                        loginpage.style.flexDirection = 'column';
                        loginpage.style.alignContent = 'center';
                        loginpage.style.justifyContent = 'center'
                        mainc1.style.display = 'none'
                    }
                    else {


                        console.log(currentuser);
                        videobox.appendChild(videoTag);

                        let currentuserarray = 'watchedvideos' + currentuser;

                        let myVideos = JSON.parse(localStorage.getItem(currentuserarray)) || [];


                        let datavideo = {

                            videoimg: dataimgdri
                        };

                        videoTag.src = videolinkdri;
                        videoTag.style.width = '100%';
                        videoTag.style.height = '100%';
                        videoTag.style.borderRadius = '30px'
                        videobox.appendChild(videoTag);



                        let existvideo = myVideos.some((vdo) => {
                            return vdo.videoimg === datavideo.videoimg;
                        });

                        if (existvideo) {
                            console.log('Ye video pehle se hai.');
                        } else {
                            myVideos.push(datavideo);
                            localStorage.setItem(currentuserarray, JSON.stringify(myVideos));
                            console.log('Nayi video add ho gayi!');
                        }
                    }

                })
            }
            )
        });
    }
    )
    .catch(error => {
        console.log('error in finding data ', error);
    }
    )
let registerpage = document.createElement('div');
document.body.appendChild(registerpage);
registerpage.className = 'w-full  mx-auto h-[580px] flex flex-col justify-center items-center hidden bg-[url("loginend.jpg")] bg-cover bg-center registerpage';

let formtag = document.createElement('form');
registerpage.appendChild(formtag);
formtag.className = 'flex flex-col justify-center items-center bg-black w-[45%] h-[460px] rounded-[20px] space-y-[4%] formtag';
formtag.setAttribute('autocomplete', 'off');

let heading = document.createElement('h1');
formtag.appendChild(heading);
heading.textContent = 'Sign Up';
heading.className = 'text-[#eac95dff] text-[39px] font-bold';

let nameinput = document.createElement('input');
formtag.appendChild(nameinput);
nameinput.placeholder = 'Enter Your Name';
nameinput.required = true;
nameinput.id = 'username';
nameinput.setAttribute('autocomplete', 'new-password');

nameinput.className = 'w-[190px] h-[29px] bg-white text-black border border-[#ccc] rounded-[5px] p-[5px] focus:outline-none';
let emailinput = document.createElement('input');
formtag.appendChild(emailinput);
emailinput.id = 'useremail';
emailinput.required = true;
emailinput.placeholder = 'Enter Your Email';
emailinput.type = 'email';
emailinput.setAttribute('autocomplete', 'new-password');

emailinput.className = 'w-[190px] h-[29px] bg-white text-black border-2 border-[#ccc] rounded-[5px] p-[5px] focus:outline-none';

emailinput.addEventListener('input', () => {
    if (emailinput.checkValidity()) {
        emailinput.classList.remove('border-red-500', 'border-[#ccc]');
        emailinput.classList.add('border-green-500');
    } else {
        emailinput.classList.remove('border-green-500', 'border-[#ccc]');
        emailinput.classList.add('border-red-500');
    }
});
let passinput = document.createElement('input');
formtag.appendChild(passinput);
passinput.required = true;
passinput.type = 'password';
passinput.setAttribute('minlength', 8);
passinput.id = 'userpassword';
passinput.placeholder = 'Enter Your Password';
passinput.setAttribute('autocomplete', 'new-password');

passinput.className = 'w-[190px] h-[29px] bg-white text-black border border-[#ccc] rounded-[5px] p-[5px] focus:outline-none';
passinput.addEventListener('input', () => {
    if (passinput.checkValidity()) {
        passinput.style.border = '2px solid green';
    }
    else {
        passinput.style.border = '2px solid red';
    }
})

let registration = document.createElement('button');
formtag.appendChild(registration);
registration.type = 'submit';
registration.textContent = 'Registration';
registration.className = 'w-[120px] h-[40px] text-white font-sans flex flex-col justify-center items-center bg-[#e2b625ff] rounded-[22px]';


let already = document.createElement('div');
formtag.appendChild(already);
already.textContent = 'Already registerd? Login';
already.className = 'w-full h-[20px] text-[#e2b625ff] font-sans flex flex-col justify-center items-center cursor-pointer';

let loginpage = document.createElement('div');
document.body.appendChild(loginpage);
loginpage.className = 'w-full h-[580px]  mx-auto bg-lightblue flex flex-col justify-center items-center space-y-[1%] hidden bg-[url("loginend.jpg")] bg-cover bg-center loginpage';

let formtag2 = document.createElement('form');
loginpage.appendChild(formtag2);
formtag2.className = 'flex flex-col justify-center items-center bg-black w-[45%] h-[460px] rounded-[20px] space-y-[3%] formtag2';
formtag2.setAttribute('autocomplete', 'off');

let heading2 = document.createElement('h1');
formtag2.appendChild(heading2);
heading2.textContent = 'Login';
heading2.style.color = '#eac95dff';
heading2.style.fontSize = '27px';
heading2.style.fontWeight = 'bold';

let emailinput2 = document.createElement('input');
formtag2.appendChild(emailinput2);
emailinput2.required = true;
emailinput2.placeholder = 'Enter Your Email';
emailinput2.type = 'email';
emailinput2.setAttribute('autocomplete', 'new-password');
emailinput2.className = 'w-[190px] h-[29px] bg-white text-black border border-[#ccc] rounded-[5px] p-[5px] focus:outline-none';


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
passinput2.required = true;
passinput2.type = 'password';
passinput2.placeholder = 'Enter Your Password';
passinput2.setAttribute('minlength', 8);
passinput2.setAttribute('autocomplete', 'new-password');
passinput2.className = 'w-[190px] h-[29px] bg-white text-black border border-[#ccc] rounded-[5px] p-[5px] focus:outline-none';

passinput2.addEventListener('input', () => {
    if (passinput2.checkValidity()) {
        passinput2.style.border = '2px solid green';
    }
    else {
        passinput2.style.border = '2px solid red';
    }
})

let forc1 = document.createElement('div');
formtag2.appendChild(forc1)
forc1.style.display = 'flex';
forc1.style.flexDirection = 'column';
forc1.style.justifyContent = 'center';
forc1.style.alignItems = 'center';
forc1.style.width = '50%';
forc1.textContent = 'Forgot Password ?';
forc1.style.fontFamily = 'Arial';
forc1.style.color = '#cc92edff';
forc1.style.cursor = 'pointer';
forc1.style.height = '25px';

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
login.style.backgroundColor = '#f4c220ff';
login.style.borderRadius = '22px';
login.style.border = 'none';
login.style.cursor = 'pointer';
login.style.fontSize = '16px';

document.body.style.backgroundColor = 'black';

let signup = document.createElement('div');
formtag2.appendChild(signup);
signup.textContent = 'Need an account ? Create one';
signup.style.width = '240px';
signup.style.height = '20px';
signup.style.color = '#f4c220ff'
signup.style.fontFamily = 'Arial';
signup.style.display = 'flex';
signup.style.flexDirection = 'column';
signup.style.justifyContent = 'center';
signup.style.alignItems = 'center';
signup.style.borderRadius = '22px';
signup.style.border = 'none';
signup.style.cursor = 'pointer';
signup.style.fontSize = '16px';

forc1.onclick = () => {

    loginpage.style.display = 'none';
    let newpageim = document.createElement('div');
    document.body.appendChild(newpageim);
    newpageim.style.display = 'flex';
    newpageim.style.flexDirection = 'row';
    newpageim.style.justifyContent = 'center';
    newpageim.style.alignItems = 'center';
    newpageim.style.width = '100%';
    newpageim.style.height = '580px';
    newpageim.style.borderRadius = '20px';
    newpageim.style.backgroundImage = "url('password update img.jfif')";
    newpageim.style.backgroundSize = 'cover';
    newpageim.style.backgroundPosition = 'center';

    let newpage = document.createElement('div');
    newpageim.appendChild(newpage);
    newpage.style.display = 'flex';
    newpage.style.flexDirection = 'column';
    newpage.style.justifyContent = 'center';
    newpage.style.alignItems = 'center';
    newpage.style.width = '40%';
    newpage.style.height = '200px';
    newpage.style.backgroundColor = 'black';
    newpage.style.borderRadius = '20px';
    newpage.classList = 'newpage';

    let headingupdate = document.createElement('h1');
    newpage.appendChild(headingupdate);
    headingupdate.textContent = 'Update password';
    headingupdate.style.color = '#eac95dff';
    headingupdate.style.fontSize = '39px';

    let emailandpassdiv = document.createElement('form');
    newpage.appendChild(emailandpassdiv)
    // emailandpassdiv.innerHTML = ''
    // emailandpassdiv.style.backgroundColor = 'blue';
    emailandpassdiv.style.display = 'flex';
    emailandpassdiv.style.flexDirection = 'row';
    emailandpassdiv.style.justifyContent = 'center';
    emailandpassdiv.style.alignItems = 'center';
    emailandpassdiv.style.width = '100%';
    emailandpassdiv.style.columnGap = '3%'

    let newemail = document.createElement('input');
    emailandpassdiv.appendChild(newemail);
    newemail.style.width = '35%';
    newemail.style.height = '30px';
    newemail.placeholder = 'Enter Your Email';
    newemail.required = true;
    newemail.type = 'email';
    newemail.className = 'w-[35%] h-[30px] border border-gray-400 rounded px-2 text-black bg-white focus:outline-none focus:border-black placeholder-gray-500';

    let okbtn = document.createElement('button');
    emailandpassdiv.appendChild(okbtn);
    okbtn.style.width = '20%';
    okbtn.style.height = '30px';
    okbtn.textContent = 'OK';
    okbtn.style.color = 'white'
    okbtn.style.fontFamily = 'Arial';
    signup.style.display = 'flex';
    okbtn.type = 'submit';
    signup.style.flexDirection = 'column';
    signup.style.justifyContent = 'center';
    signup.style.alignItems = 'center';
    okbtn.style.borderRadius = '22px';
    okbtn.style.border = 'none';
    okbtn.style.cursor = 'pointer';
    okbtn.style.fontSize = '16px';
    okbtn.style.backgroundColor = '#f4c220ff'

    emailandpassdiv.onsubmit = (e) => {
        e.preventDefault();
        let getdataintforname = JSON.parse(localStorage.getItem('userdatareg')) || [];
        let foundemail = false;

        getdataintforname.find((user) => {
            if (user.usere === newemail.value) {
                foundemail = true;
                // emailandpassdiv.removeChild(newemail);
                // emailandpassdiv.removeChild(okbtn);
                emailandpassdiv.innerHTML = '';

                let newpass = document.createElement('input');
                emailandpassdiv.appendChild(newpass);
                newpass.style.width = '35%';
                newpass.style.height = '30px';
                newpass.placeholder = 'Enter Your New Password';
                newpass.required = true;
                newpass.className = 'w-[35%] h-[30px] border border-gray-400 rounded px-2 text-black bg-white focus:outline-none focus:border-black placeholder-gray-500';

                let setbtn = document.createElement('button');
                emailandpassdiv.appendChild(setbtn);
                setbtn.style.width = '20%';
                setbtn.style.height = '30px';
                setbtn.textContent = 'Update';
                setbtn.style.color = 'white'
                setbtn.style.fontFamily = 'Arial';
                setbtn.style.display = 'flex';
                setbtn.type = 'button';
                setbtn.style.flexDirection = 'column';
                setbtn.style.justifyContent = 'center';
                setbtn.style.alignItems = 'center';
                setbtn.style.borderRadius = '22px';
                setbtn.style.border = 'none';
                setbtn.style.cursor = 'pointer';
                setbtn.style.fontSize = '16px';
                setbtn.style.backgroundColor = '#f4c220ff';

                setbtn.onclick = () => {

                    user.userpass = newpass.value;
                    localStorage.setItem('userdatareg', JSON.stringify(getdataintforname));
                    newpage.removeChild(emailandpassdiv);
                    loginpage.style.display = 'flex';
                    loginpage.style.flexDirection = 'column';
                    loginpage.style.justifyContent = 'center';
                    loginpage.style.alignItems = 'center';
                    newpageim.style.display = 'none'
                }
            }
        })

        if (!foundemail) {
            emailandpassdiv.innerHTML = '';
            let msg = document.createElement('div');
            emailandpassdiv.appendChild(msg);
            msg.style.width = '70%';
            msg.style.height = '10px';
            msg.style.borderRadius = '20px';
            msg.textContent = 'This user is not exist.';
            msg.style.color = 'red';
            msg.style.fontFamily = 'Arial';
            msg.style.fontSize = '16px';
            msg.style.display = 'flex';
            msg.style.flexDirection = 'column';
            msg.style.justifyContent = 'center';
            msg.style.alignItems = 'center';
            msg.style.transition = 'opacity 3s ease';
            msg.style.opacity = '1';

            setTimeout(() => {
                emailandpassdiv.removeChild(msg)
                newpage.removeChild(emailandpassdiv);
                newpageim.style.display = 'none';
                loginpage.style.display = 'flex';
                loginpage.style.justifyContent = 'center';
                loginpage.style.alignContent = 'center';

            }, 3000)
            // forc1.onclick =     emailandpassdiv.innerHTML = '';
        }
    }
}

loginbtn.onclick = () => {
    mainc1.style.display = 'none'
    mainpage.style.display = 'none';
    drinkspage.style.display = 'none';
    loginpage.style.display = 'flex';
    loginpage.style.flexDirection = 'column';
    loginpage.style.alignItems = 'center';
    detailsrespie.innerHTML = '';
    detailsrespie.style.display = 'none';
}

document.body.appendChild(watchvideospage);

let activeregisterpagejson = localStorage.getItem('activeregisterpage');
let activeloginpagejson = localStorage.getItem('activeloginpage');
let activedrinkspagejson = localStorage.getItem('activedrinkspage');
let activewelcomepagejson = localStorage.getItem('activewelcomepage');
let activedetailsrespiejson = localStorage.getItem('activedetailsrespie');
let activedrinksrespiejson = localStorage.getItem('activedrinksrespie');
let activewatchvideopagejson = localStorage.getItem('activewatchvideopage');

function checkdispalaypage() {

    if (activeregisterpagejson === 'true') {

        mainpage.style.display = 'none';
        mainc1.style.display = 'none';

        formtag.reset();
        nameinput.value = '';
        emailinput.value = '';
        passinput.value = '';

        registerpage.style.display = 'block'
        registerpage.style.display = 'flex';
        registerpage.style.flexDirection = 'column';
        registerpage.style.alignItems = 'center';
        detailsrespie.innerHTML = '';
        loginpage.style.display = 'none';
        detailsrespie.style.display = 'none';
        drinkspage.style.display = 'none';
        drinksrespie.style.display = 'none';
        watchvideospage.style.display = 'none';

        drinksrespie.innerHTML = '';

    }
    else if (activeloginpagejson === 'true') {

        mainpage.style.display = 'none';
        mainc1.style.display = 'none';

        formtag2.reset();
        emailinput2.value = '';
        passinput2.value = '';

        loginpage.style.display = 'block';
        loginpage.style.display = 'flex';
        loginpage.style.flexDirection = 'column';
        loginpage.style.alignItems = 'center';
        detailsrespie.innerHTML = '';
        detailsrespie.style.display = 'none';
        drinkspage.style.display = 'none';
        drinksrespie.style.display = 'none';
        drinksrespie.innerHTML = '';
        watchvideospage.style.display = 'none';

        formtag2.reset();

    }
    else if (activewelcomepagejson === 'true') {

        mainpage.style.display = 'flex';
        mainpage.style.display = 'flex';
        mainpage.style.flexDirection = 'column';
        mainpage.style.alignItems = 'center';
        mainpage.style.marginTop = '130px'
        mainc1.style.display = 'flex';
        mainc1.style.display = 'flex';
        mainc1.style.flexDirection = 'row';
        mainc1.style.alignItems = 'center';
        detailsrespie.innerHTML = '';
        detailsrespie.style.display = 'none';
        drinkspage.style.display = 'none';
        drinksrespie.style.display = 'none';
        drinksrespie.innerHTML = '';

        let getdataintforname = JSON.parse(localStorage.getItem('userdatareg')) || [];
        let currentuserforname = localStorage.getItem('currentuser');

        let getname = getdataintforname.find((user) => {
            if (user.id == currentuserforname) {
                return user;
            }
        });
        if (currentuserforname) {
            username.innerHTML = '';
            username.style.display = 'block';
            username.textContent = getname.usern;
            username.style.color = 'brown'

            addrespiebtn.style.display = 'block'
            addrespiebtn2.style.display = 'block'



        } else {
            username.textContent = "";
            console.log("No logged-in user found in registered data!");
        }
        // display();
        // display();
        //     if (username) {
        //     username.textContent = '';
        //     username.style.display = 'none';
        // }

    }
    else if (activedrinkspagejson === 'true') {
        mainpage.style.marginTop = '110px'

        mainpage.style.display = 'none';

        mainc1.style.display = 'flex';
        mainc1.style.flexDirection = 'row';
        mainc1.style.alignItems = 'center';
        mainpage.style.marginTop = '110px'

        loginpage.style.display = 'none';
        registerpage.style.display = 'none';

        detailsrespie.style.display = 'none';
        drinksrespie.style.display = 'none'
        drinkspage.style.display = 'flex';
        drinkspage.style.flexDirection = 'column';
        drinkspage.style.alignItems = 'center';
        drinkspage.style.justifyContent = 'center';
        // drinkspage.style.marginTop = '-230px';
        let currentuserforname = localStorage.getItem('currentuser');
        if (currentuserforname) {
            addrespiebtn2.style.display = 'block'
            addrespiebtn.style.display = 'block'


        } else {
            console.log("No logged-in user found in registered data!");
        }


    }
    else if (activewatchvideopagejson === 'true') {

        drinksonclick();
        mainpage.style.marginTop = '110px'
    }
    else {
        console.log('eroor')
    }
}

let arrayforusers = [];

let isregister = localStorage.getItem('isregister');
let currentuserlogin = localStorage.getItem('currentuser');

console.log('register ki val ', isregister)
if (isregister === 'true' && currentuserlogin) {

    checkdispalaypage();
}
else {

    formtag.reset();
    mainc1.style.display = 'flex';
    mainc1.style.flexDirection = 'row';
    mainc1.style.alignItems = 'center';

    loginbtn.style.display = 'flex';
    loginbtn.style.flexDirection = 'row';
    loginbtn.style.alignItems = 'center';
    loginbtn.style.justifyContent = 'center';

    fastfoods.style.display = 'none';
    watchvideos.style.display = 'none';

    mainpage.style.display = 'flex';
    mainpage.style.flexDirection = 'column';
    mainpage.style.alignItems = 'center';
    mainpage.style.marginTop = '110px'

    username.style.display = 'none';
    addrespiebtn.style.display = 'none';

    localStorage.setItem('activeregisterpage', false);
    localStorage.setItem('activedrinkspage', false);
    localStorage.setItem('activewelcomepage', true);
    localStorage.setItem('activeloginpage', false);
    localStorage.setItem('activedrinksrespie', false);
    localStorage.setItem('activedetailsrespie', false);
    // localStorage.setItem('isregister' , false)
}

already.onclick = () => {
    // let isregisterd = localStorage.getItem('isregister')
    console.log('kutta yaahn tak cha;lla hai')
    registerpage.style.display = 'none';
    loginpage.style.display = 'flex';
    loginpage.style.flexDirection = 'column';
    loginpage.style.justifyContent = 'center';
    loginpage.style.alignItems = 'center';
    watchvideospage.style.display = 'none';
    mainpage.style.display = 'none';
    localStorage.setItem('activeregisterpage', false);
    localStorage.setItem('activedrinkspage', false);
    localStorage.setItem('activewelcomepage', false);
    localStorage.setItem('activeloginpage', true);
    localStorage.setItem('activedrinksrespie', false);
    localStorage.setItem('activedetailsrespie', false);

    // else {
    //     let msg = document.createElement('div');
    //     formtag.appendChild(msg);
    //     msg.style.width = '70%';
    //     msg.style.height = '10px';
    //     msg.style.borderRadius = '20px';
    //     msg.textContent = 'No one User registerd. Please Sign Up First.';
    //     msg.style.color = 'red';
    //     msg.style.fontFamily = 'Arial';
    //     msg.style.fontSize = '16px';
    //     // msg.style.backgroundColor = 'white';
    //     msg.style.display = 'flex';
    //     msg.style.flexDirection = 'column';
    //     msg.style.justifyContent = 'center';
    //     msg.style.alignItems = 'center';
    //     msg.style.transition = 'opacity 3s ease';
    //     msg.style.opacity = '1';

    //     setTimeout(() => {
    //         msg.remove();
    //     }, 3000)
    // }
}

formtag.onsubmit = (event) => {
    event.preventDefault();

    let arrayforusers = JSON.parse(localStorage.getItem('userdatareg')) || [];

    let un = document.getElementById('username');
    let ue = document.getElementById('useremail');
    let up = document.getElementById('userpassword');
    data =
    {
        usern: un.value,
        usere: ue.value,
        userpass: up.value,
    }

    let existuser;
    existuser = arrayforusers.some((user) => {
        return ue.value === user.usere;
    });

    if (!existuser) {
        data.id = arrayforusers.length + 1;
        arrayforusers.push(data);
        localStorage.setItem('userdatareg', JSON.stringify(arrayforusers));
        localStorage.setItem('isregister', true);
        console.log(existuser);

        registerpage.style.display = 'none';
        loginpage.style.display = 'block';
        loginpage.style.display = 'flex';

        localStorage.setItem('activeloginpage', true);
        localStorage.setItem('activeregisterpage', false);
        localStorage.setItem('activedrinkspage', false);
        localStorage.setItem('activewelcomepage', false);
        localStorage.setItem('activedrinksrespie', false);
        localStorage.setItem('activedetailsrespie', false);

        loginpage.style.flexDirection = 'column';
        loginpage.style.justifyContent = 'center';
        loginpage.style.alignItems = 'center';
    }

    if (existuser) {
        let msg = document.createElement('div');
        formtag.appendChild(msg);
        msg.style.width = '70%';
        msg.style.height = '20px';
        msg.style.borderRadius = '20px';
        msg.textContent = 'This email is already registerd.';
        msg.style.color = 'red';
        msg.style.fontFamily = 'Arial';
        msg.style.fontSize = '16px';
        msg.style.display = 'flex';
        msg.style.flexDirection = 'column';
        msg.style.justifyContent = 'center';
        msg.style.alignItems = 'center';
        msg.style.transition = 'opacity 3s ease';
        msg.style.opacity = '1';

        setTimeout(() => {
            msg.remove();
        }, 3000)
    }

}


let useremailfound = null;
let userpasswordfound = null;

formtag2.onsubmit = function form2(ev) {
    ev.preventDefault();

    useremailfound = false;
    userpasswordfound = false;

    let getdatajson = localStorage.getItem('userdatareg');
    let getdataint = JSON.parse(getdatajson);
    console.log(getdataint);


    if (!getdataint || getdataint.length === 0) {
        let msg = document.createElement('div');
        formtag2.appendChild(msg);
        msg.style.width = '60%';
        msg.style.height = '20px';
        msg.style.borderRadius = '10px';
        msg.textContent = 'This Email is not exist.';
        msg.style.color = 'red';
        msg.style.fontFamily = 'Arial';
        msg.style.fontSize = '16px';
        msg.style.display = 'flex';
        msg.style.flexDirection = 'column';
        msg.style.justifyContent = 'center';
        msg.style.alignItems = 'center';
        msg.style.transition = 'opacity 2s ease';
        msg.style.opacity = '1';

        setTimeout(() => {
            msg.remove();
        }, 3000);

        return;
    }

    getdataint.forEach((user) => {
        if (emailinput2.value === user.usere) {
            useremailfound = true;

            if (useremailfound) {
                if (passinput2.value === user.userpass) {
                    userpasswordfound = true;
                    localStorage.setItem('currentuser', user.id);
                    console.log('welcooome');
                    loginpage.style.display = 'none';
                    mainc1.style.display = 'flex';
                    mainc1.style.flexDirection = 'row';
                    mainc1.style.justifyContent = 'center';
                    mainc1.style.alignItems = 'center';
                    loginbtn.style.display = 'none';

                    fastfoods.style.display = 'flex';
                    watchvideos.style.display = 'flex'
                    addrespiebtn.style.display = 'block'


                    mainpage.style.display = 'flex';
                    mainpage.style.flexDirection = 'column';
                    mainpage.style.justifyContent = 'center';
                    mainpage.style.alignItems = 'center';

                    username.style.display = 'flex'

                    let getdataintforname = JSON.parse(localStorage.getItem('userdatareg')) || [];
                    let currentuserforname = localStorage.getItem('currentuser');

                    let getname = getdataintforname.find((user) => {
                        if (user.id == currentuserforname) {
                            return user;
                        }
                    });
                    console.log(getname);
                    username.textContent = '';
                    username.textContent = getname.usern;

                    mainpage.style.marginTop = '110px';
                    localStorage.setItem('activeregisterpage', false);
                    localStorage.setItem('activedrinkspage', false);
                    localStorage.setItem('activewelcomepage', true);
                    localStorage.setItem('activeloginpage', false);
                    localStorage.setItem('activedrinksrespie', false);
                    localStorage.setItem('activedetailsrespie', false);
                }
            }
        }
    });

    // Loop chalne ke baad ke aapke original checks
    if (!useremailfound) {
        let msg = document.createElement('div');
        formtag2.appendChild(msg);
        msg.style.width = '60%';
        msg.style.height = '5px';
        msg.style.borderRadius = '10px';
        msg.textContent = 'This Email is not exist.';
        msg.style.color = 'red';
        msg.style.fontFamily = 'Arial';
        msg.style.fontSize = '16px';
        // msg.style.backgroundColor = '#f4c5c8ff';
        msg.style.display = 'flex';
        msg.style.flexDirection = 'column';
        msg.style.justifyContent = 'center';
        msg.style.alignItems = 'center';
        msg.style.transition = 'opacity 2s ease';
        msg.style.opacity = '1';

        setTimeout(() => {
            msg.remove();
        }, 3000);
    }
    else if (!userpasswordfound) {
        let msg = document.createElement('div');
        formtag2.appendChild(msg);
        msg.style.width = '60%';
        msg.style.height = '20px';
        msg.style.borderRadius = '10px';
        msg.textContent = 'Your Password is incorrect!.';
        msg.style.color = 'red';
        msg.style.fontFamily = 'Arial';
        msg.style.fontSize = '16px';
        msg.style.display = 'flex';
        msg.style.flexDirection = 'column';
        msg.style.justifyContent = 'center';
        msg.style.alignItems = 'center';
        msg.style.transition = 'opacity 2s ease';
        msg.style.opacity = '1';

        setTimeout(() => {
            msg.style.opacity = '0';
            setTimeout(() => {
                msg.remove();


            }, 3000);
        }, 3000);
    }

};

signup.onclick = function gotoregisterpage() {

    emailinput.style.border = '';
    passinput.style.border = '';
    nameinput.style.border = '';
    formtag.reset();
    emailinput2.style.border = '';
    passinput2.style.border = '';
    formtag2.reset();

    loginpage.style.display = 'none';
    registerpage.style.display = 'flex';
    registerpage.style.flexDirection = 'column';
    registerpage.style.justifyContent = 'center';
    registerpage.style.alignItems = 'center';
    watchvideospage.style.display = 'none';

    localStorage.setItem('activewelcomepage', false);
    localStorage.setItem('activeloginpage', false);
    localStorage.setItem('activeregisterpage', true);
    localStorage.setItem('activedrinksrespie', false);
    localStorage.setItem('activedetailsrespie', false);
}

allfoods.onclick = function allfoodsonclick() {

    mainpage.style.display = 'block';
    mainpage.style.display = 'flex';
    mainpage.style.flexDirection = 'column';
    mainpage.style.alignItems = 'center';
    mainpage.style.marginTop = '130px'
    detailsrespie.innerHTML = '';
    detailsrespie.style.display = 'none';
    drinkspage.style.display = 'none';
    drinksrespie.style.display = 'none';
    drinksrespie.innerHTML = '';
    watchvideospage.style.display = 'none';
    watchvideospage.innerHTML = '';
    watchvideospage.classList = 'watchvideopage'
    // mainpage.scrollIntoView({ behavior: 'smooth', block: 'start' });



    let getdataintforname = JSON.parse(localStorage.getItem('userdatareg')) || [];
    let currentuserforname = localStorage.getItem('currentuser');

    let getname = getdataintforname.find((user) => {
        if (user.id == currentuserforname) {
            return user;
        }
    });
    if (currentuserforname) {
        username.innerHTML = '';
        username.style.display = 'block';
        username.textContent = getname.usern;
    } else {
        username.textContent = "";
        console.log("No logged-in user found in registered data!");
    }
    addrespiebtn.classList.remove('hidden');
    addrespiebtn.classList.add('block');
    addrespiebtn2.style.display = 'none'
    localStorage.setItem('activewelcomepage', true);
    localStorage.setItem('activeloginpage', false);
    localStorage.setItem('activeregisterpage', false);
    localStorage.setItem('activedrinksrespie', false);
    localStorage.setItem('activedetailsrespie', false);
    localStorage.setItem('activedrinkspage', false);
    // checkdispalaypage();
}
drinks.onclick = function drinksonclick() {
    mainpage.style.marginTop = '110px'
    //    drinkspage.style.marginTop = '3%'
    mainpage.style.display = 'none';
    drinkspage.scrollIntoView({ behavior: 'smooth', block: 'start' });

    drinkspage.style.display = 'block';
    drinkspage.style.display = 'flex';
    drinkspage.style.flexDirection = 'column';
    drinkspage.style.alignItems = 'center';
    // drinkspage.style.marginTop = '0px'
    detailsrespie.innerHTML = '';
    detailsrespie.style.display = 'none';
    drinksrespie.style.display = 'none';
    drinksrespie.innerHTML = '';
    watchvideospage.style.display = 'none';
    watchvideospage.innerHTML = '';
    localStorage.setItem('activedrinkspage', true);
    localStorage.setItem('activewelcomepage', false);
    localStorage.setItem('activeloginpage', false);
    localStorage.setItem('activeregisterpage', false);
    localStorage.setItem('activedrinksrespie', false);
    localStorage.setItem('activedetailsrespie', false);


    let getdataintforname = JSON.parse(localStorage.getItem('userdatareg')) || [];
    let currentuserforname = localStorage.getItem('currentuser');

    let getname = getdataintforname.find((user) => {
        if (user.id == currentuserforname) {
            return user;
        }
    });
    if (currentuserforname) {
        addrespiebtn2.style.display = 'block'

    } else {

        console.log("No logged-in user found in registered data!");
    }
}

function drinksonclick() {

    let activeuser = localStorage.getItem('currentuser');
    let watchedvideos = 'watchedvideos' + activeuser;

    let watcheddata = JSON.parse(localStorage.getItem(watchedvideos)) || [];

    console.log("Current User ID:", activeuser);
    console.log("Key being searched:", watchedvideos);
    console.log("Data found in LocalStorage:", localStorage.getItem(watchedvideos));

    watchvideospage.innerHTML = '';

    mainpage.style.display = 'none';
    drinkspage.style.display = 'none';
    detailsrespie.innerHTML = '';
    detailsrespie.style.display = 'none';
    drinksrespie.style.display = 'none';
    drinksrespie.innerHTML = '';
    watchvideospage.style.display = 'flex';
    watchvideospage.style.flexDirection = 'column';
    watchvideospage.style.justifyContent = 'start';
    watchvideospage.style.width = '100%';
    watchvideospage.style.height = 'auto';
    watchvideospage.style.rowGap = '10px';
    mainc1.style.display = 'flex';
    // watchvideospage.style.flexDirection = 'row';
    mainc1.style.justifyContent = 'center'
    mainc1.style.alignItems = 'center';
    watchvideospage.style.paddingBottom = '150px';

    if (watcheddata.length >= 0) {

        let headingvideos = document.createElement('h2');
        watchvideospage.appendChild(headingvideos);
        headingvideos.style.color = '#33d2d0ff';
        headingvideos.style.fontSize = '22px'
        headingvideos.style.fontFamily = 'Arial'

        let getdataintforname = JSON.parse(localStorage.getItem('userdatareg')) || [];
        let currentuserforname = localStorage.getItem('currentuser');

        let getname =
            getdataintforname.find((user) => {
                if (user.id == currentuserforname) {
                    return user;
                };
            })
        console.log(getname);

        headingvideos.textContent = getname.usern + ' Your all Watched Videos';
        headingvideos.style.width = '100%';
        headingvideos.style.height = '25px';

        headingvideos.style.display = 'flex';
        headingvideos.style.flexDirection = 'row';
        headingvideos.style.justifyContent = 'center';
        headingvideos.style.alignItems = 'center';
        headingvideos.style.textAlign = 'center';
        headingvideos.style.marginTop = '170px';

        let headingvideos2 = document.createElement('h2');
        watchvideospage.appendChild(headingvideos2);
        headingvideos2.style.color = '#edadec';
        // headingvideos.style.backgroundColor = 'red';
        headingvideos2.style.fontFamily = 'Arial'

        headingvideos2.textContent = 'Toatal watched videos :    ' + watcheddata.length;
        headingvideos2.style.width = '100%'
        headingvideos2.style.fontSize = '22px'

        headingvideos2.style.display = 'flex';
        headingvideos2.style.flexDirection = 'row';
        headingvideos2.style.justifyContent = 'center';
        headingvideos2.style.alignItems = 'center';
        headingvideos2.style.textAlign = 'center';

        let recentlyvdo = document.createElement('div');
        watchvideospage.appendChild(recentlyvdo);

        recentlyvdo.style.display = 'flex';
        recentlyvdo.style.flexWrap = 'wrap';
        recentlyvdo.style.flexDirection = 'row';
        recentlyvdo.style.justifyContent = 'center';
        recentlyvdo.style.alignContent = 'flex-start';
        // recentlyvdo.style.backgroundColor = 'blue'
        recentlyvdo.style.width = '100%';
        recentlyvdo.style.height = 'auto';
        recentlyvdo.style.columnGap = '3%';
        recentlyvdo.style.rowGap = '20px';
        recentlyvdo.style.marginTop = '20px';
        recentlyvdo.classList = 'recentlyvdo'
        recentlyvdo.style.marginBottom = '50px';

        mainc1.style.display = 'flex';
        mainc1.style.flexDirection = 'row';
        mainc1.style.alignItems = 'center';
        mainc1.style.justifyContent = 'center';

        console.log('array length ', arrayvideos.length)
        watcheddata.forEach((video) => {
            let card = document.createElement('div');
            recentlyvdo.appendChild(card);
            card.style.width = '15%';
            card.style.height = '150px';
            card.style.borderRadius = '10px';
            card.style.display = 'flex';
            card.style.flexDirection = 'column';
            card.style.alignContent = 'center';
            card.style.justifyContent = 'center';
            card.style.borderBottom = '6px solid red'
            card.classList = 'cardwatchvideos'

            let cardimg = document.createElement('img');
            card.appendChild(cardimg);
            cardimg.style.width = '100%';
            cardimg.style.height = '150px';
            cardimg.style.borderRadius = '10px';
            cardimg.style.display = 'flex';
            cardimg.style.flexDirection = 'column';
            cardimg.style.alignContent = 'center';
            cardimg.style.justifyContent = 'center';
            cardimg.style.cursor = 'pointer';
            cardimg.src = video.videoimg;
        })
    }
    else {
        watchvideospage.textContent = 'No One Video watched';
        watchvideospage.style.color = 'white';
        watchvideospage.style.fontFamily = 'Arial';
        watchvideospage.style.fontSize = '22px'
    }

    localStorage.setItem('activedrinkspage', false);
    localStorage.setItem('activewelcomepage', false);
    localStorage.setItem('activeloginpage', false);
    localStorage.setItem('activeregisterpage', false);
    localStorage.setItem('activedrinksrespie', false);
    localStorage.setItem('activedetailsrespie', false);
    localStorage.setItem('activewatchvideopage', true);

}

watchvideos.onclick = drinksonclick;

fastfoods.onclick = function fastfoodsonclick() {

    localStorage.removeItem('currentuser');

    if (username) {
        username.textContent = '';
        username.innerHTML = '';
        username.style.setProperty('display', 'none', 'important'); // Force hide
    }
    // formnewrespie.innerHTML = '';
    loginpage.style.display = 'none';
    drinkspage.style.display = 'none';
    detailsrespie.style.display = 'none';
    drinksrespie.style.display = 'none';
    watchvideospage.style.display = 'none';
    watchvideospage.innerHTML = '';

    formtag2.reset();
    emailinput2.style.border = '';
    passinput2.style.border = '';

    username.style.display = 'none';
    mainpage.style.display = 'flex';
    mainpage.style.flexDirection = 'column';
    mainpage.style.justifyContent = 'center';
    mainpage.style.alignItems = 'center';
    //    mainpage.removeChild(username);
    addrespiebtn.style.display = 'none';

    mainc1.style.display = 'flex';
    mainc1.style.flexDirection = 'row';
    mainc1.style.justifyContent = 'center';
    mainc1.style.alignItems = 'center';

    loginbtn.style.display = 'flex';
    loginbtn.style.flexDirection = 'row';
    loginbtn.style.alignItems = 'center';
    loginbtn.style.justifyContent = 'center';

    fastfoods.style.display = 'none';
    watchvideos.style.display = 'none';

    localStorage.setItem('activedrinkspage', false);
    localStorage.setItem('activewelcomepage', true);
    localStorage.setItem('activeloginpage', false);
    localStorage.setItem('activeregisterpage', false);
    localStorage.setItem('activedrinksrespie', false);
    localStorage.setItem('activedetailsrespie', false);

}
