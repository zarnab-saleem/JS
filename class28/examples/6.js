class Car {
    constructor(make , model)
    {
            this.make = make;
            this.make1 = make;
            
    }
     displayinfo()
     {
             console.log('make ${this.make}, model :${this.model}');
     }

}

const myCar = new Car('toyota' , 'Camry' ,);
myCar.displayinfo();

console.log(myCar.make);