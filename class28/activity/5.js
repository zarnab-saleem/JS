let tasks = ['Clean and organize the entire room' , 'buy groceries' , 'drink water'];

function addtask(task)
{
      tasks.push(task);
}
let t = prompt("enter any task  which is performed recently :")
addtask(t);

function display()
{
        tasks.forEach(function(index , value )
    {
             console.log("index of each task " , index , " taSK " , value)
    });
}
display();