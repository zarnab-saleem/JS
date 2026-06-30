var car = {
    brand : "tesla" , year : 2024 , charging : 85 , ischarging : false , features : ["bluetooth" , "backup" , "camera"],
    owener : {
        firstname : "mudadir" , lastname : "aslam " , age : " 35" , 

    }, 
    start : function()
    {
            console.log("the car is starting ...");
    }
};
console.log(car.features);
console.log(car.owener.firstname);
car.start();
