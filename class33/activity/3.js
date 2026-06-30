
document.body.style.backgroundColor = 'black'
let islogin = localStorage.getItem('islogin');

if (islogin === 'true') {
    welpage();
    //  document.body.appendChild(boxreg);

}
else {
    // document.body.appendChild(boxreg);
    makeregistration();
}

function makeloginpage() {
    let boxlogin = document.createElement('div');
    document.body.appendChild(boxlogin);

    boxlogin.style.width = '100%';
    boxlogin.style.height = '580px';
    boxlogin.style.backgroundColor = 'lightblue';
    boxlogin.style.display = 'flex';
    boxlogin.style.flexDirection = 'column';
    boxlogin.style.alignItems = 'center';
    boxlogin.style.borderRadius = '30px'
    boxlogin.style.rowGap = '5%';
    boxlogin.id = 'loginpage';
    boxlogin.style.background = 'linear-gradient(to right, #b7e2c8, #e6b28a)';

    let headinglogin = document.createElement('h3');
    boxlogin.appendChild(headinglogin);
    headinglogin.style.width = '25%';
    headinglogin.style.height = '20px';
    headinglogin.style.marginTop = '70px';
    headinglogin.textContent = 'Enter Your Personal Deatils for Login';

    let nameuserlog = document.createElement('input');
    boxlogin.appendChild(nameuserlog);
    nameuserlog.placeholder = 'Enter Your Name';
    nameuserlog.id = 'nameuserlog';

    let useremaillog = document.createElement('input');
    boxlogin.appendChild(useremaillog);
    useremaillog.placeholder = 'Enter Your Email';
    useremaillog.id = 'useremaillog';

    let userpasswordlog = document.createElement('input');
    boxlogin.appendChild(userpasswordlog);
    userpasswordlog.placeholder = 'Enter Your Password';
    userpasswordlog.id = 'userpasswordlog';

    let login = document.createElement('button');
    boxlogin.appendChild(login);
    login.style.width = '11%';
    login.style.height = '36px';
    login.style.borderRadius = '20px';
    login.style.backgroundColor = 'blue';
    login.textContent = 'Login';
    login.style.display = 'flex';
    login.style.flexDirection = 'row';
    login.style.alignItems = 'center';
    login.style.justifyContent = 'center';
    login.style.color = 'white';
    login.style.fontFamily = 'Arial';
    login.style.border = 'none';
    login.id = 'login';

    login.onclick = developewelpage;

}

function developewelpage() {
    let getdatajson = localStorage.getItem('userdatareg');
    let getdataint = JSON.parse(getdatajson);
    console.log(getdataint)

    let getloginpage = document.getElementById('loginpage');
    let getnamelog = document.getElementById('nameuserlog');
    let getemaillog = document.getElementById('useremaillog');
    let getpasswordlog = document.getElementById('userpasswordlog');

    if (getnamelog.value === getdataint.usern && getemaillog.value === getdataint.usere && getpasswordlog.value === getdataint.userpass) {
        console.log('welcooome');
        localStorage.setItem('islogin', 'true');
        getloginpage.remove();
        welpage();
    }
    else {
        console.log('not welcome')
        getloginpage.remove();
        let welnot = document.createElement('div');
        document.body.appendChild(welnot);
        welnot.style.width = '100%';
        welnot.style.height = '580px';
        welnot.style.backgroundColor = 'blue';
        welnot.style.background = 'linear-gradient(to right, #b7e2c8, #e6b28a , #b6acf4)';
        welnot.style.display = 'flex';
        welnot.style.flexDirection = 'column';
        welnot.style.justifyContent = 'center';
        welnot.style.alignItems = 'center';
        welnot.style.borderRadius = '30px';

        let htagn = document.createElement('h1');
        welnot.appendChild(htagn);
        htagn.textContent = '..... your Acoount not log in . Please Try again .....';

        let btntry = document.createElement('button');
        welnot.appendChild(btntry);
        btntry.style.width = '12%';
        btntry.style.height = '30px';
        btntry.style.background = 'linear-gradient(to right, #2db965ff, #f98bb7ff , #6653e4ff)';
        btntry.style.display = 'flex';
        btntry.style.flexDirection = 'column';
        btntry.style.justifyContent = 'center';
        btntry.style.alignItems = 'center';
        btntry.style.borderRadius = '30px';
        btntry.textContent = 'Try Again';
        btntry.style.border = 'none'
        btntry.onclick = () => {
            welnot.remove();
            makeloginpage();


        }
        let newacc = document.createElement('div');
        welnot.appendChild(newacc);
        newacc.style.width = '32%';
        newacc.style.height = '50px';
        newacc.style.display = 'flex';
        newacc.style.flexDirection = 'column';
        newacc.style.justifyContent = 'center';
        newacc.style.alignItems = 'center';
        newacc.style.color = 'purple'
        newacc.textContent = 'Click Here ! And Create New Account!';

        newacc.onclick = () => {
            welnot.remove();
            localStorage.removeItem('userdatareg');
            makeregistration();
        }
    }
}


function welpage() {
    let wel = document.createElement('div');
    document.body.appendChild(wel);
    wel.style.width = '100%';
    wel.style.height = '580px';
    wel.style.backgroundColor = 'blue';
    wel.style.background = 'linear-gradient(to right, #b7e2c8, #e6b28a ,  #b6acf4)';
    wel.style.display = 'flex';
    wel.style.flexDirection = 'column';
    wel.style.justifyContent = 'center';
    wel.style.alignItems = 'center';
    wel.style.borderRadius = '30px'

    let htag = document.createElement('h1');
    wel.appendChild(htag);
    htag.textContent = '..... WELCOME .....';

    let htag2 = document.createElement('h2');
    wel.appendChild(htag2);
    htag2.textContent = 'Great to see you again! Your login was successful.'

    let logout = document.createElement('button');
    wel.appendChild(logout);
    logout.style.width = '11%';
    logout.style.height = '35px';
    logout.style.backgroundColor = 'blue';
    logout.style.color = 'white';
    logout.style.fontFamily = 'Arial';
    logout.textContent = 'Logout';
    logout.style.borderRadius = '20px';
    logout.style.border = 'none';

    logout.onclick = () => {
        wel.remove();
        console.log('kiy page remove ni hiwa ')
        makeloginpage();
        developewelpage;
        localStorage.setItem('islogin', 'false');
    }
}

function makeregistration() {

    let mypromise = new Promise((resolve, reject) => {

        let boxreg = document.createElement('div');
        document.body.appendChild(boxreg);

        boxreg.style.width = '100%';
        boxreg.style.height = '580px';
        boxreg.style.display = 'flex';
        boxreg.style.flexDirection = 'column';
        boxreg.style.alignItems = 'center';
        boxreg.style.borderRadius = '30px';
        boxreg.style.rowGap = '5%';
        boxreg.style.background = 'linear-gradient(to right, #cdf3e7, #cec3de)';

        let headingreg = document.createElement('h3');
        boxreg.appendChild(headingreg);
        headingreg.style.width = '30%'
        headingreg.style.height = '20px';
        headingreg.style.marginTop = '70px'
        headingreg.textContent = 'Enter Your Personal Deatils for Registration';

        let nameuser = document.createElement('input');
        boxreg.appendChild(nameuser);
        nameuser.placeholder = 'Enter Your Name';
        nameuser.id = 'nameuser';

        let useremail = document.createElement('input');
        boxreg.appendChild(useremail);
        useremail.placeholder = 'Enter Your Email';
        useremail.id = 'useremail'

        let userpassword = document.createElement('input');
        boxreg.appendChild(userpassword);
        userpassword.placeholder = 'Enter Your Password';
        userpassword.id = 'userpassword';

        let Registration = document.createElement('button');
        Registration.id = 'register';

        boxreg.appendChild(Registration);
        Registration.style.width = '11%';
        Registration.style.height = '36px';
        Registration.style.borderRadius = '20px';
        Registration.style.backgroundColor = 'blue';
        Registration.textContent = 'Registration';
        Registration.style.display = 'flex';
        Registration.style.flexDirection = 'row';
        Registration.style.alignItems = 'center';
        Registration.style.justifyContent = 'center';
        Registration.style.color = 'white';
        Registration.style.fontFamily = 'Arial';
        Registration.style.border = 'none'
        resolve(boxreg);


    });

    mypromise.then((result) => {

        let regbutton = document.getElementById('register');
        console.log(regbutton)
        regbutton.onclick = () => {

            console.log('hiiiiii');

            let un = document.getElementById('nameuser');
            let ue = document.getElementById('useremail');
            let up = document.getElementById('userpassword');
            data =
            {
                usern: un.value,
                usere: ue.value,
                userpass: up.value
            }

            localStorage.setItem('userdatareg', JSON.stringify(data));
            console.log(result)
            result.remove();

            makeloginpage();



        }
    })

}