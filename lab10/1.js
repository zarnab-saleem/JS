function minimum(a ,b)
{
       if (a < b)
       {
          return   a,"is the smaller num .";
       }
        else
       {
            return b,"is the smaller num .";
       }
}

function input()
{
       let a =parseInt(prompt("entr any value for a :"));
       let b =parseInt(prompt("entr any value for b :"));
           let result = minimum(a ,b);
           console.log(result);
} 
input();
