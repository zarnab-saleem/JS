function grade(p)
{
       if (p <= 100 && p >= 90)
       {
          return   "A grade.";
       }
        if(p <= 89 && p >= 80)
       {
            return "B grade.";
       }
}

function main()
{
       let percentage = parseInt(prompt("entr your percentage :"));
           let result = grade(percentage);
           console.log(result);
} 
main();
