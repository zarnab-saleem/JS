let originalelemnt = document.getElementById('container');
const clonedelemnt = originalelemnt.cloneNode(true);
originalelemnt.parentNode.insertBefore(clonedelemnt , originalelemnt.nextElementSibling)