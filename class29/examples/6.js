function calculate()
{
       let res = 0;
       for(let i = 0; i < 1000000;i++)
       {
               res += Math.sqrt(i);
       }

       console.log("Result of complex operation :" , Math.round(res));
       
}

function mathcalculation()
{
        console.time("complex operation");
        calculate();
        console.timeEnd("complex operation");
}

mathcalculation();