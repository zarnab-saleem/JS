class vehicles {
    constructor(model , year) {
        this.m = model;
        this.y = year;
    }

    display() {
        console.log(`Model of parent , ${this.m}`)
        console.log(`Model of parent , ${this.y}`)
    }
}

class Car extends vehicles {
    constructor(model , year , color) 
    {
        super(model , year)
        this.clr = color;
    }
    display() 
    {
        super.display();
        console.log(`The color of car is , ${this.clr}`)
    }
}

class Motorcycle extends vehicles {
    constructor(model , year , lisence) {
        super(model , year)
        this.l = lisence;
    }
    display() {
        super.display();
        console.log(`The lisence of bike is , ${this.l}`)
    }
}

class Bicycle extends vehicles 
{
    constructor(model , year , type) 
    {
        super(model , year)
        this.t = type;
    }
    display() 
    {
        super.display();
        console.log(`The type of bicylcle is , ${this.clr}`)
    }
}

console.log("The information of vehicles :")
const objparent = new vehicles('wheels' ,2020);
objparent.display();


console.log("Information of chiled 1 Car :")

const objc1 = new Car('toyota', 2023,'blue');
objc1.display();



console.log(" Information of chiled 3 Bike  :")

const objc2 = new Motorcycle('honda', 2025 , '1234')
objc2.display();

console.log("Information of chiled 2 Bicycle :")

const objc3 = new Bicycle('Sohrab ', 2023 , 'sohrab');
objc3.display();



