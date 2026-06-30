let lablename = document.createElement('label');
document.body.appendChild(lablename);
lablename.setAttribute('for', 'name');
lablename.textContent = 'Name:';

let nameinput = document.createElement('input');
document.body.appendChild(nameinput);
nameinput.setAttribute('placeholder', 'Enter your name:');


let lableage = document.createElement('label');
document.body.appendChild(lableage);
lableage.setAttribute('for', 'age');
lableage.textContent = 'Age:';

let ageinput = document.createElement('input');
document.body.appendChild(ageinput);

ageinput.setAttribute('placeholder', 'Enter your age:');


let lablemarks = document.createElement('label');
document.body.appendChild(lablemarks);
lablemarks.setAttribute('for', 'marks');
lablemarks.textContent = 'Marks:';

let marksinput = document.createElement('input');
document.body.appendChild(marksinput);

marksinput.setAttribute('placeholder', 'Enter your marks:');



let lableimg = document.createElement('label');
document.body.appendChild(lableimg);
lableimg.setAttribute('for', 'img');
lableimg.textContent = 'Image:';

let imginput = document.createElement('input');
document.body.appendChild(imginput);

imginput.setAttribute('placeholder', 'Enter your marks:');

let addbtn = document.createElement('button');
document.body.append(addbtn);
addbtn.textContent = 'Add';
addbtn.style.marginLeft = '15px';
addbtn.style.width = '5%';

let mainbox = document.createElement('div');
document.body.appendChild(mainbox);
mainbox.style.width = '90%';
mainbox.style.height = '300px';
mainbox.style.backgroundColor = '#e9e8eb';
mainbox.style.marginTop = '30px';
mainbox.style.display = 'flex';
mainbox.style.alignItems = 'center';
mainbox.style.columnGap = '3%';
let studentsarray = [];
let newarray = [];


addbtn.onclick = function addcard() {

    let student = 
    {
        stuname: nameinput.value,  
        stuage: ageinput.value,
        stumarks: parseInt(marksinput.value)
    };

    studentsarray.push(student);
    console.log(studentsarray);

    for (let i = 0; i < studentsarray.length; i++) {
        let tem = 0;
        for (let j = i + 1; j < studentsarray.length; j++) {
            if (studentsarray[i].stumarks < studentsarray[j].stumarks) {
                tem = studentsarray[i];
                studentsarray[i] = studentsarray[j];
                studentsarray[j] = tem;
            }
        }
    }
            mainbox.innerHTML = '';

    for(let i = 0; i < studentsarray.length; i++) {

        let cardbig = document.createElement('div');
        mainbox.appendChild(cardbig);
        cardbig.style.width = '17%';
        cardbig.style.height = '260px';
        cardbig.style.backgroundColor = 'white';
        cardbig.style.display = 'flex';
        cardbig.style.flexDirection = 'column';
        cardbig.style.rowGap = '5px';
        cardbig.style.alignItems = 'center';
        cardbig.style.justifyContent = 'center';
        cardbig.style.borderRadius = '10px';

        let card1 = document.createElement('div');
        cardbig.appendChild(card1);
        card1.style.width = '95%';
        card1.style.height = '250px';
        // card1.style.backgroundColor = '#5608cc';
        card1.style.display = 'flex';
        card1.style.flexDirection = 'column';
        card1.style.rowGap = '5px'
        card1.style.alignItems = 'center';
        card1.style.justifyContent = 'center';
        card1.style.borderRadius = '10px'

        let c1 = document.createElement('div');
        card1.appendChild(c1);
        c1.style.width = '90%';
        c1.style.height = '90px';
        //    c1.style.backgroundColor = 'blue';
        c1.style.display = 'flex';
        c1.style.flexDirection = 'row'
        c1.style.alignItems = 'center';
        c1.style.justifyContent = 'center';

        let imgtag = document.createElement('img');
        c1.appendChild(imgtag);
        imgtag.style.width = '45%';
        imgtag.style.height = '80px';
        imgtag.style.borderRadius = '50px';
        //    imgtag.style.backgroundColor = 'black';
        imgtag.src = 'download (1).jfif'

        let c2 = document.createElement('div');
        card1.appendChild(c2);
        c2.style.width = '90%';
        c2.style.height = '30px';
        //    c2.style.backgroundColor = 'blue';
        c2.style.display = 'flex';
        c2.style.flexDirection = 'row'
        c2.style.alignItems = 'center';
        c2.style.justifyContent = 'center';
        c2.textContent = studentsarray[i].stuname;
        c2.style.fontFamily = 'Arial';
        c2.style.color = 'white';
        c2.style.fontWeight = 'bold';

        let c3 = document.createElement('div');
        card1.appendChild(c3);
        c3.style.width = '90%';
        c3.style.height = '40px';
        c3.style.display = 'flex';
        c3.style.flexDirection = 'row';
        c3.style.alignItems = 'center';
        // c3.style.columnGap = '2%'
        // c3.style.justifyContent = 'center';

        let agediv = document.createElement('div');
        c3.appendChild(agediv);
        agediv.style.width = '18%';
        agediv.style.height = '30px';
        // agediv.style.backgroundColor = 'red';
        agediv.style.alignItems = 'center';
        agediv.style.justifyContent = 'center';
        agediv.style.alignContent = 'center';
        agediv.style.fontFamily = 'Arial';
        agediv.style.color = 'white';
        agediv.style.fontWeight = 'bold';
        agediv.style.fontSize = '13px'
        agediv.textContent = 'Age:'

        let agevalue = document.createElement('div');
        c3.appendChild(agevalue);
        agevalue.style.width = '20%';
        agevalue.style.height = '30px';
        // agevalue.style.backgroundColor = 'blue';
        agevalue.style.alignItems = 'center';
        agevalue.style.justifyContent = 'center';
        agevalue.style.alignContent = 'center';
        agevalue.style.fontFamily = 'Arial';
        agevalue.style.color = 'white';
        agevalue.style.fontSize = '14px'
        agevalue.textContent = studentsarray[i].stuage;


        let marksdiv = document.createElement('div');
        c3.appendChild(marksdiv);
        marksdiv.style.width = '26%';
        marksdiv.style.height = '30px';
        // marksdiv.style.backgroundColor = 'red';
        marksdiv.style.alignItems = 'center';
        marksdiv.style.justifyContent = 'center';
        marksdiv.style.alignContent = 'center';
        marksdiv.style.fontFamily = 'Arial';
        marksdiv.style.color = 'white';
        marksdiv.style.fontWeight = 'bold';
        marksdiv.style.fontSize = '13px'
        marksdiv.textContent = 'Marks:'
        marksdiv.style.marginLeft = '45px'

        let mvalue = document.createElement('div');
        c3.appendChild(mvalue);
        mvalue.style.width = '15%';
        mvalue.style.height = '30px';
        mvalue.style.alignItems = 'center';
        mvalue.style.justifyContent = 'center';
        mvalue.style.alignContent = 'center';
        mvalue.style.fontFamily = 'Arial';
        mvalue.style.color = 'white';
        mvalue.style.fontSize = '14px'
        mvalue.textContent = studentsarray[i].stumarks;



        let c4 = document.createElement('div');
        card1.appendChild(c4);
        c4.style.width = '85%';
        c4.style.height = '40px';
        c4.style.display = 'flex';
        c4.style.backgroundColor = '#6e1fe6ff';
        c4.style.borderRadius = '10px'
        c4.style.alignItems = 'center';
        c4.style.justifyContent = 'center';
        c4.style.alignContent = 'center';
        c4.style.justifyItems = 'center';
        c4.style.color = 'white';

        if (i === 0) {
            cardbig.style.border = '2px solid #5608cc ';
            card1.style.backgroundColor = '#4e0ab4ff';
                           c4.style.backgroundColor = '#6941c1ff'

            c4.textContent = '1st';
        }
        else if (i === 1) {
            cardbig.style.border = '2px solid #ec9d73ff';
            card1.style.backgroundColor = '#ef9d71ff';
                           c4.style.backgroundColor = '#edba9eff'
                                  
            c4.textContent = '2nd';
        }
        else if (i === 2) {
            cardbig.style.border = '2px solid #eea9c7ff';
            card1.style.backgroundColor = '#eea9c7ff';
            c4.textContent = '3rd';
            c4.style.backgroundColor = '#ecbed2ff'
        }
        else if (i === 3) {
            cardbig.style.border = '2px solid  #e8e5e3';
            card1.style.backgroundColor = '#e8e5e3';
            c2.style.color = 'black';
            agediv.style.color = 'black';
            agevalue.style.color = 'black';
            marksdiv.style.color = 'black';
            mvalue.style.color = 'black';
            c4.style.color = 'black';
            c4.textContent = '4th';
            c4.style.backgroundColor = 'white'
        }
        else {
            cardbig.style.border = '2px solid lightgray';
            card1.style.backgroundColor = 'lightgray';
             c2.style.color = 'black';
            agediv.style.color = 'black';
            agevalue.style.color = 'black';
            marksdiv.style.color = 'black';
            mvalue.style.color = 'black';
            c4.style.color = 'black';
            c4.textContent = '5th';
            c4.style.backgroundColor = 'white'
        }
    }

}