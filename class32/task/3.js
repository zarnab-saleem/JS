let progressline = document.createElement('div');
document.body.appendChild(progressline);

progressline.style.width = '260px';
progressline.style.height = '20px';
progressline.style.borderRadius = '20px';
progressline.style.backgroundColor = 'lightgreen';
progressline.style.fontFamily = 'Arial';
progressline.style.fontWeight = 'bold';
progressline.style.paddingLeft = '5px';

progressline.animate([
    { width: '0px', opacity: 1 },
    { width: '260px', opacity: 1 }
],
    {
        duration: 50000,
        easing: 'ease-out',
        fill: 'forwards'
    });

let text = document.createElement('div');
progressline.appendChild(text);
text.style.width = '20px';
text.style.width = '10px';
text.textContent = '0%'

async function displaydata(succ) 
{
    return new Promise((resolve, reject) => 
    {
        setTimeout(() => {
            text.textContent = succ + '%';
            let value = text.textContent;
            text.style.marginLeft = value;

            // progressline.style.transition = "background 0.5s ease";
            resolve();

        }, 2000);
    }
    );
}

async function progressdata()
{
    let success = 0;
    for (let a = 0; a < 20; a++) 
    {
        success = success + 5;
        await displaydata(success);
    }
}

progressdata();