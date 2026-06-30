let table = [1,2,3,4,5,6,7,8,9,10];
  table.map( (value) =>
{
             setTimeout(() => 
             {
                          console.log( 50 ,'X' , value ,'=', 50 * value);
             }, value * 2000);
});
