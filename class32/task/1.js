let box = document.createElement('div');
document.body.appendChild(box);

box.style.backgroundColor = '#efbcbc';
box.style.width = '150px';
box.style.height = '120px';
box.style.position = 'relative';
box.style.left = '88%';
box.style.fontFamily = 'Arial';
box.style.fontSize = '15px';
box.textContent = 'hiiii how are you . I am zarnab';
box.style.color = '#872410';
box.style.fontWeight = 'bold';
box.style.display = 'flex';
box.style.flexDirection = 'row';
box.style.alignItems = 'center';
box.style.textAlign = 'center';
box.style.borderRadius = '5px';
box.style.border = '1px solid #872410';

let mypromise = new Promise((resolve, reject) => {
    let progressline = document.createElement('div');
   
        document.body.appendChild(progressline);
        progressline.style.backgroundColor = '#872410';
        progressline.style.width = '150px';
        progressline.style.height = '4px';
        progressline.style.position = 'relative';
        progressline.style.left = '88%';
        progressline.style.top = '5px';
        progressline.style.borderRadius = '10px';
        let applyanimation = progressline.animate([
            { width: '0px', opacity: 1 },
            { width: '150px', opacity: 1 }
        ], 
        {
            duration: 3000,
            easing: 'ease-out',
            fill: 'forwards'
        });
        applyanimation.onfinish = () => 
        {
            resolve({ item1: progressline , item2: box})
                reject('error');
        }
    ;
});

mypromise.then((result) => 
{
    console.log(result.item1);
    console.log(result.item2);

    setTimeout(() => 
    {
          result.item1.remove();
    }, 2000)

     setTimeout(() => 
    {
          result.item2.remove();
    }, 5000)
})