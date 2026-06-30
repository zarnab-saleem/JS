let arr = 
[  
{
     name : 'ayesha' , age : '23' , grade : 'A' , subjects : ['math' , 'english' , 'bio']
},
{
     name : 'amna' , age : '21' , grade : 'A', subjects : ['math' , 'english' , 'bio']
},
{
     name : 'ayeza' , age : '22' , grade : 'A', subjects : ['math' , 'english' , 'bio']
},
{
     name : 'hania' , age : '20' , grade : 'A', subjects : ['math' , 'english' , 'bio']
},
];

arr.forEach(function( index , value)
{
       console.log("The student is :" , index , "The student information is :" , value)
});