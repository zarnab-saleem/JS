class employee {
    constructor(name , id , salary ) {
        this.n = name;
        this.idemp = id;
        this.s = salary;
    }

    display() {
        console.log(`name of employee , ${this.n}`)
        console.log(`ID of employee , ${this.idemp}`)
        console.log(`Salary of employee is : ${this.s}`)
    }
}

class Manger extends employee {
    constructor(name , id , salary , departement) 
    {
        super(name , id ,salary)
        this.d = departement;
    }
    display() 
    {
        super.display();
        console.log(`The Department of Manager  is , ${this.d}`)
    }
}

class Dev extends employee {
    constructor(name , id , salary , language) 
    {
        super(name , id ,salary)
        this.l = language;
    }
    display() 
    {
        super.display();
        console.log(`The Language of Dev is , ${this.l}`)
    }
}

class salesman extends employee {
    constructor(name , id , salary , products) 
    {
        super(name , id ,salary)
        this.p = products;
    }
    display() 
    {
        super.display();
        console.log(`The total products which are sales , ${this.p}`)
    }
}

console.log("The information of Employee :")
const objparent = new employee('zar' ,12 , 20000);
objparent.display();


console.log("Information of Manager :")

const objc1 = new Manger('maleeha', 1234, 40000);
objc1.display();



console.log(" Information of Dev :")

const objc2 = new Dev('ayesha', 25 , 50000)
objc2.display();

console.log("Information of sales man  :")

const objc3 = new salesman('taha ', 1223 , 70000);
objc3.display();



