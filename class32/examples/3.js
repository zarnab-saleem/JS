console.log('start');

function tasksample(callback)
{
        setTimeout(   () =>
        {
              console.log('task complete');
              callback();
        } , 2000

        )
}

function taskcomplete()
{
        console.log('task completed .');
}

tasksample(taskcomplete);

console.log('end');