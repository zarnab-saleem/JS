class person
{
    constructor(name , age)
    {
            this.n = name;
            this.a = age;
    }
       dispplayinfo()
       {
            console.log(`my name is , ${this.n} , and agr is : , ${this.a}`)
       }
}

class student extends person
{
    constructor(name , age , grade)
    {
          super(name , age )
          this.g = grade;
    }
    dispplayinfo()
    {
            super.dispplayinfo();
             console.log(`my grade is ,${this.g}`)
    }
}

class goodstudent extends person
{
    constructor(name , age , positionholder)
    {
          super(name , age )
          this.p = positionholder;
    }
    dispplayinfo()
    {
            super.dispplayinfo();
             console.log(`this student's position  is ,${this.p}`)
    }
}


class badstudent extends person
{
    constructor(name , age , inteligence)
    {
          super(name , age )
          this.i = inteligence;
    }
    dispplayinfo()
    {
            super.dispplayinfo();
             console.log(`this stdent  is ,${this.i}`)
    }
}
class teacher extends person
{
    constructor(name , age , salary)
    {
          super(name , age )
          this.s = salary;
    }
    dispplayinfo()
    {
            super.dispplayinfo();
             console.log(`my grade is ,${this.s}`)
    }
}

class goodteacher extends person
{
    constructor(name , age , salary , state)
    {
          super(name , age )
          this.s = salary;
         this.st = state;
          
    }
    dispplayinfo()
    {
            super.dispplayinfo();
             console.log(`the method of teching is ,${this.st}`)
    }
}

class badteacher extends person
{
    constructor(name , age , salary , state)
    {
          super(name , age )
          this.s = salary;
         this.st = state;
          
    }
    dispplayinfo()
    {
            super.dispplayinfo();
             console.log(`the method of teching is ,${this.st}`)
    }
}
const objp = new person('alia' , 12);
objp.dispplayinfo();
const objs = new student('sara' ,20 , 8);
objs.dispplayinfo();
const objt = new teacher('samia' , 67 , 80000000);
objt.dispplayinfo();
const objbadt = badteacher('rabia' , 78 , 788888, 'baad');
objbadt.dispplayinfo();
const objgoodt = new goodteacher('rida' , 45 , 899999, 'good');
objgoodt.dispplayinfo();
const objgoods = new goodstudent('saba' , 56, 1 );
objgoods.dispplayinfo();
const objbaads = new baadstudent('saba' , 56, 'baad' );
objbaads.dispplayinfo();