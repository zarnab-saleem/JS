// Source - https://stackoverflow.com/q/51409650
// Posted by kkasbarian
// Retrieved 2026-04-09, License - CC BY-SA 4.0

function allowDrop(ev) {
    ev.preventDefault();
}

function drag(ev) {
    ev.dataTransfer.setData("text", ev.target.id);
    ev.dataTransfer.dropEffect = "move";
}

function drop(ev) {
    ev.preventDefault();
    var data = ev.dataTransfer.getData("text");
    ev.target.appendChild(document.getElementById(data));
}







// baqiii to theeek hai but apnay card kuin bnYA HAI  wrwoh kiya kr rha hai or apnay jo code m,n mery jo b var bany hain u nhain wohi na sy rehny dyna ha change nhi krna zara b 