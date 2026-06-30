

let nameinput = document.createElement('input');
livepage.appendChild(nameinput);
// nameinput.style.width = '70px';
// nameinput.style.height = '30px';
nameinput.style.borderRadius = '5px';
nameinput.placeholder = 'Enter Your name:';
nameinput.style.marginLeft = '5px';
nameinput.style.paddingLeft = '5px';


let realname = document.getElementById('namebenj');
nameinput.addEventListener('input', function (event) {
    if (nameinput.value === "") {

        realname.innerText = "BENJIMEN SHAH";
    }
    else {
        realname.textContent = nameinput.value;

    }
});


let officeinput = document.createElement('input');
livepage.appendChild(officeinput);
// officeinput.style.width = '70px';
// officeinput.style.height = '30px';
officeinput.style.borderRadius = '5px';
officeinput.placeholder = 'Enter Your intro:';
officeinput.style.marginLeft = '5px';
officeinput.style.paddingLeft = '5px';

let office = document.getElementById('officeintro');
officeinput.addEventListener('input', function (event)
{
    if (officeinput.value === "")
    {

        office.innerText = "Front Office Manager";
    }
    else
    {
        office.textContent = officeinput.value;

    }
});




let phonenuminput = document.createElement('input');
livepage.appendChild(phonenuminput);
// officeinput.style.width = '70px';
// officeinput.style.height = '30px';
phonenuminput.style.borderRadius = '5px';
phonenuminput.placeholder = 'Enter Phonenum:';
phonenuminput.style.marginLeft = '5px';
phonenuminput.style.paddingLeft = '5px';

let phonenum = document.getElementById('phonenum');
phonenuminput.addEventListener('input', function (event)
{
    if (phonenuminput.value === "")
    {

        phonenum.innerText = "123-455-3433-8";
    }
    else
    {
        phonenum.textContent = phonenuminput.value;

    }
});




let emailinput = document.createElement('input');
livepage.appendChild(emailinput);
// officeinput.style.width = '70px';
// officeinput.style.height = '30px';
emailinput.style.borderRadius = '5px';
emailinput.placeholder = 'Enter Email:';
emailinput.style.marginLeft = '5px';
emailinput.style.paddingLeft = '5px';
emailinput.style.marginTop = '5px';


let email = document.getElementById('email');
emailinput.addEventListener('input', function (event)
{
    if (emailinput.value === "")
    {

        email.innerText = "@awer#ghyu%ui.com";
    }
    else
    {
        email.textContent = email.value;

    }
});


let detailsinput = document.createElement('input');
livepage.appendChild(detailsinput);
// officeinput.style.width = '70px';
// officeinput.style.height = '30px';
detailsinput.style.borderRadius = '5px';
detailsinput.placeholder = 'Enter Details:';
detailsinput.style.marginLeft = '5px';
detailsinput.style.paddingLeft = '5px';
detailsinput.style.marginTop = '5px';


let details = document.getElementById('details');
detailsinput.addEventListener('input', function (event)
{
    if (detailsinput.value === "")
    {
        details.innerText = "@awer#ghyu%ui.com";
    }
    else
    {
        details.textContent = detailsinput.value;
    }
});



let educationinput = document.createElement('input');
livepage.appendChild(educationinput);
// officeinput.style.width = '70px';
// officeinput.style.height = '30px';
educationinput.style.borderRadius = '5px';
educationinput.placeholder = 'Enter Education:';
educationinput.style.marginLeft = '5px';
emailinput.style.paddingLeft = '5px';
educationinput.style.marginTop = '5px';


let education = document.getElementById('education');
educationinput.addEventListener('input', function (event)
{
    if (educationinput.value === "")
    {
        education.innerText = "EDUCATION";
    }
    else
    {
        education.textContent = educationinput.value;

    }
});


let year1input = document.createElement('input');
livepage.appendChild(year1input);
year1input.style.borderRadius = '5px';
year1input.placeholder = 'Enter Years:';
year1input.style.marginLeft = '5px';
year1input.style.paddingLeft = '5px';
year1input.style.marginTop = '5px';


let year1 = document.getElementById('year1');
year1input.addEventListener('input', function (event)
{
    if (year1input.value === "")
    {
        year1.innerText = "2003-2006";
    }
    else
    {
        year1.textContent = year1input.value;
    }
});


let universityinput = document.createElement('input');
livepage.appendChild(universityinput);
universityinput.style.borderRadius = '5px';
universityinput.placeholder = 'Enter University details:';
universityinput.style.marginLeft = '5px';
universityinput.style.paddingLeft = '5px';
universityinput.style.marginTop = '5px';

let university = document.getElementById('university');
universityinput.addEventListener('input', function (event)
{
    if (universityinput.value === "")
    {
        university.innerText = " Paucheck And Laugue University";
    }
    else
    {
        university.textContent = universityinput.value;
    }
});



let degreeinput = document.createElement('input');
livepage.appendChild(degreeinput);
degreeinput.style.borderRadius = '5px';
degreeinput.placeholder = 'Enter your degree:';
degreeinput.style.marginLeft = '5px';
degreeinput.style.paddingLeft = '5px';
degreeinput.style.marginTop = '5px';

let degree = document.getElementById('degree');
degreeinput.addEventListener('input', function (event)
{
    if (degreeinput.value === "")
    {
        degree.innerText = "Bacheler degree of Hotel";
    }
    else
    {
        degree.textContent = degreeinput.value;
    }
});


let manageinput = document.createElement('input');
livepage.appendChild(manageinput);
manageinput.style.borderRadius = '5px';
manageinput.placeholder = 'Enter Management:';
manageinput.style.marginLeft = '5px';
manageinput.style.paddingLeft = '5px';
manageinput.style.marginTop = '5px';

let manage = document.getElementById('manage');
manageinput.addEventListener('input', function (event)
{
    if (manageinput.value === "")
    {
        manage.innerText = "Management";
    }
    else
    {
        manage.textContent = manageinput.value;
    }
});


let year2input = document.createElement('input');
livepage.appendChild(year2input);
year2input.style.borderRadius = '5px';
year2input.placeholder = 'Enter Years:';
year2input.style.marginLeft = '5px';
year2input.style.paddingLeft = '5px';
year2input.style.marginTop = '5px';


let year2 = document.getElementById('year2');
year2input.addEventListener('input', function (event)
{
    if (year2input.value === "")
    {
        year2.innerText = "2003-2006";
    }
    else
    {
        year2.textContent = year2input.value;
    }
});



let typeuniinput = document.createElement('input');
livepage.appendChild(typeuniinput);
typeuniinput.style.borderRadius = '5px';
typeuniinput.placeholder = 'Enter University details:';
typeuniinput.style.marginLeft = '5px';
typeuniinput.style.paddingLeft = '5px';
typeuniinput.style.marginTop = '5px';

let typeuni = document.getElementById('typeuni');
typeuniinput.addEventListener('input', function (event)
{
    if (typeuniinput.value === "")
    {
        typeuni.innerText = "Fraudel And Specis University";
    }
    else
    {
        typeuni.textContent = typeuniinput.value;
    }
});


let degree2input = document.createElement('input');
livepage.appendChild(degree2input);
degree2input.style.borderRadius = '5px';
degree2input.placeholder = 'Enter your degree:';
degree2input.style.marginLeft = '5px';
degree2input.style.paddingLeft = '5px';
degree2input.style.marginTop = '5px';

let degree2 = document.getElementById('degree2');
degree2input.addEventListener('input', function (event)
{
    if (degree2input.value === "")
    {
        degree2.innerText = "Bacheler degree of Hotel";
    }
    else
    {
        degree2.textContent = degree2input.value;
    }
});


let admininput = document.createElement('input');
livepage.appendChild(admininput);
admininput.style.borderRadius = '5px';
admininput.placeholder = 'Enter admin:';
admininput.style.marginLeft = '5px';
admininput.style.paddingLeft = '5px';
admininput.style.marginTop = '5px';

let admin = document.getElementById('admin');
admininput.addEventListener('input', function (event)
{
    if (admininput.value === "")
    {
        admin.innerText = "Administration";
    }
    else
    {
        admin.textContent = admininput.value;
    }
});



let skillsinput = document.createElement('input');
livepage.appendChild(skillsinput);
skillsinput.style.borderRadius = '5px';
skillsinput.placeholder = 'Enter admin:';
skillsinput.style.marginLeft = '5px';
skillsinput.style.paddingLeft = '5px';
skillsinput.style.marginTop = '5px';

let skills = document.getElementById('skills');
skillsinput.addEventListener('input', function (event)
{
    if (skillsinput.value === "")
    {
        skills.innerText = "Skills";
    }
    else
    {
        skills.textContent = skillsinput.value;
    }
});



let accountinginput = document.createElement('input');
livepage.appendChild(accountinginput);
accountinginput.style.borderRadius = '5px';
accountinginput.placeholder = 'Enter yours skill:';
accountinginput.style.marginLeft = '5px';
accountinginput.style.paddingLeft = '5px';
accountinginput.style.marginTop = '5px';

let accounting = document.getElementById('accounting');
accountinginput.addEventListener('input', function (event)
{
    if (accountinginput.value === "")
    {
        accounting.innerText = "Accounting";
    }
    else
    {
        accounting.textContent = accountinginput.value;
    }
});


let financeinput = document.createElement('input');
livepage.appendChild(financeinput);
financeinput.style.borderRadius = '5px';
financeinput.placeholder = 'Enter yours skill:';
financeinput.style.marginLeft = '5px';
financeinput.style.paddingLeft = '5px';
financeinput.style.marginTop = '5px';

let finance = document.getElementById('finance');
financeinput.addEventListener('input', function (event)
{
    if (financeinput.value === "")
    {
        finance.innerText = "Accounting";
    }
    else
    {
        finance.textContent = financeinput.value;
    }
});



let bankinginput = document.createElement('input');
livepage.appendChild(bankinginput);
bankinginput.style.borderRadius = '5px';
bankinginput.placeholder = 'Enter yours skill:';
bankinginput.style.marginLeft = '5px';
bankinginput.style.paddingLeft = '5px';
bankinginput.style.marginTop = '5px';

let banking = document.getElementById('banking');
bankinginput.addEventListener('input', function (event)
{
    if (bankinginput.value === "")
    {
        banking.innerText = "Banking";
    }
    else
    {
        banking.textContent = bankinginput.value;
    }
});


let schedulinginput = document.createElement('input');
livepage.appendChild(schedulinginput);
schedulinginput.style.borderRadius = '5px';
schedulinginput.placeholder = 'Enter yours skill:';
schedulinginput.style.marginLeft = '5px';
schedulinginput.style.paddingLeft = '5px';
schedulinginput.style.marginTop = '5px';

let scheduling = document.getElementById('scheduling');
schedulinginput.addEventListener('input', function (event)
{
    if (scheduling.value === "")
    {
        scheduling.innerText = "scheduling";
    }
    else
    {
        scheduling.textContent = schedulinginput.value;
    }
});



let teaminput = document.createElement('input');
livepage.appendChild(teaminput);
teaminput.style.borderRadius = '5px';
teaminput.placeholder = 'Enter yours skill:';
teaminput.style.marginLeft = '5px';
teaminput.style.paddingLeft = '5px';
teaminput.style.marginTop = '5px';

let team = document.getElementById('team');
teaminput.addEventListener('input', function (event)
{
    if (teaminput.value === "")
    {
        team.innerText = "scheduling";
    }
    else
    {
        team.textContent = teaminput.value;
    }
});




let leadershipinput = document.createElement('input');
livepage.appendChild(leadershipinput);
leadershipinput.style.borderRadius = '5px';
leadershipinput.placeholder = 'Enter yours skill:';
leadershipinput.style.marginLeft = '5px';
leadershipinput.style.paddingLeft = '5px';
leadershipinput.style.marginTop = '5px';

let leadership = document.getElementById('leadership');
leadershipinput.addEventListener('input', function (event)
{
    if (leadershipinput.value === "")
    {
        leadership.innerText = "scheduling";
    }
    else
    {
        leadership.textContent = leadershipinput.value;
    }
});



let summaryinput = document.createElement('input');
livepage.appendChild(summaryinput);
summaryinput.style.borderRadius = '5px';
summaryinput.placeholder = 'Enter summary:';
summaryinput.style.marginLeft = '5px';
summaryinput.style.paddingLeft = '5px';
summaryinput.style.marginTop = '5px';

let summary = document.getElementById('summary');
summaryinput.addEventListener('input', function (event)
{
    if (summaryinput.value === "")
    {
        summary.innerText = "scheduling";
    }
    else
    {
        summary.textContent = summaryinput.value;
    }
});



let parainput = document.createElement('input');
livepage.appendChild(parainput);
parainput.style.borderRadius = '5px';
parainput.placeholder = 'Enter paragraph:';
parainput.style.marginLeft = '5px';
parainput.style.paddingLeft = '5px';
parainput.style.marginTop = '5px';

let para = document.getElementById('para');
parainput.addEventListener('input', function (event)
{
    if (parainput.value === "")
    {
        para.innerText = "Experienced and accomplished front office Manager with more than 10 years of experience looking to leverage extensive background in quality guest service and good communication into a new role.";
    }
    else
    {
        para.textContent = parainput.value;
    }
});



let experienceinput = document.createElement('input');
livepage.appendChild(experienceinput);
experienceinput.style.borderRadius = '5px';
experienceinput.placeholder = 'Enter experience:';
experienceinput.style.marginLeft = '5px';
experienceinput.style.paddingLeft = '5px';
experienceinput.style.marginTop = '5px';

let experience = document.getElementById('experience');
experienceinput.addEventListener('input', function (event)
{
    if (experienceinput.value === "")
    {
        experience.innerText = "EXPERIENCE";
    }
    else
    {
        experience.textContent = experienceinput.value;
    }
});



let frontinput = document.createElement('input');
livepage.appendChild(frontinput);
frontinput.style.borderRadius = '5px';
frontinput.placeholder = 'Enter intro:';
frontinput.style.marginLeft = '5px';
frontinput.style.paddingLeft = '5px';
frontinput.style.marginTop = '5px';

let front = document.getElementById('front');
frontinput.addEventListener('input', function (event)
{
    if (frontinput.value === "")
    {
        front.innerText = "Front Office Superviser";
    }
    else
    {
        front.textContent = frontinput.value;
    }
});



let borcelleinput = document.createElement('input');
livepage.appendChild(borcelleinput);
borcelleinput.style.borderRadius = '5px';
borcelleinput.placeholder = 'Enter intro:';
borcelleinput.style.marginLeft = '5px';
borcelleinput.style.paddingLeft = '5px';
borcelleinput.style.marginTop = '5px';

let borcelle = document.getElementById('borcelle');
borcelleinput.addEventListener('input', function (event)
{
    if (borcelle.value === "")
    {
        borcelle.innerText = "Borcelle (2010-2014)";
    }
    else
    {
        borcelle.textContent = borcelleinput.value;
    }
});


let evaluatedinput = document.createElement('input');
livepage.appendChild(evaluatedinput);
evaluatedinput.style.borderRadius = '5px';
evaluatedinput.placeholder = 'Enter list data:';
evaluatedinput.style.marginLeft = '5px';
evaluatedinput.style.paddingLeft = '5px';
evaluatedinput.style.marginTop = '5px';

let evaluated = document.getElementById('evaluated');
evaluatedinput.addEventListener('input', function (event)
{
    if (evaluatedinput.value === "")
    {
        evaluated.innerText = "Evaluated task force project of improvement for front office department";
    }
    else
    {
        evaluated.textContent = evaluatedinput.value;
    }
});


let supervisedinput = document.createElement('input');
livepage.appendChild(supervisedinput);
supervisedinput.style.borderRadius = '5px';
supervisedinput.placeholder = 'Enter list data :';
supervisedinput.style.marginLeft = '5px';
supervisedinput.style.paddingLeft = '5px';
supervisedinput.style.marginTop = '5px';

let supervised = document.getElementById('supervised');
supervisedinput.addEventListener('input', function (event)
{
    if (supervisedinput.value === "")
    {
        supervised.innerText = "Supervised daily shift process";
    }
    else
    {
        supervised.textContent = supervisedinput.value;
    }
});


let ensuredinput = document.createElement('input');
livepage.appendChild(ensuredinput);
ensuredinput.style.borderRadius = '5px';
ensuredinput.placeholder = 'Enter list data :';
ensuredinput.style.marginLeft = '5px';
ensuredinput.style.paddingLeft = '5px';
ensuredinput.style.marginTop = '5px';

let ensured = document.getElementById('ensured');
ensuredinput.addEventListener('input', function (event)
{
    if (ensuredinput.value === "")
    {
        ensured.innerText = "Ensured that all team members and adhered to standards operating procedures.";
    }
    else
    {
        ensured.textContent = ensuredinput.value;
    }
});


let accountsinput = document.createElement('input');
livepage.appendChild(accountsinput);
accountsinput.style.borderRadius = '5px';
accountsinput.placeholder = 'Enter accountdetails :';
accountsinput.style.marginLeft = '5px';
accountsinput.style.paddingLeft = '7px';
accountsinput.style.marginTop = '5px';

let accounts = document.getElementById('accounts');
accountsinput.addEventListener('input', function (event)
{
    if(accountsinput.value === "")
    {
           accounts.innerText = "Accounts Receivable Specialist";
    }
    else
    {
          accounts.textContent = accountsinput.value;
    }
});



let industriesinput = document.createElement('input');
livepage.appendChild(industriesinput);
industriesinput.style.borderRadius = '5px';
industriesinput.placeholder = 'Enter industries :';
industriesinput.style.marginLeft = '5px';
industriesinput.style.paddingLeft = '7px';
industriesinput.style.marginTop = '5px';

let industries = document.getElementById('industries');
industriesinput.addEventListener('input', function (event)
{
    if (industriesinput.value === "")
    {
        industries.innerText = "Timmeneren Industries (2014-2015)";
    }
    else
    {
        industries.textContent = industriesinput.value;
    }
});


let asstofficeinput = document.createElement('input');
livepage.appendChild(asstofficeinput);
asstofficeinput.style.borderRadius = '5px';
asstofficeinput.placeholder = 'change Asst Front :';
asstofficeinput.style.marginLeft = '5px';
asstofficeinput.style.paddingLeft = '7px';
asstofficeinput.style.marginTop = '5px';

let asst = document.getElementById('asstoffice');
asstofficeinput.addEventListener('input', function (event)
{
    if (asstofficeinput.value === "")
    {
        asst.innerText = "Asst. Front Office Manager";
        // varidies.style.marginLeft = '34px';
    }
    else
    {
        asst.textContent = asstofficeinput.value;
    }
});

