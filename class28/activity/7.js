class character {
    constructor(name , health)
    {
          this.n = name;
          this.h = health;
    }
    attack()
    {
          console.log( `${this.n} , Attack is very dangerous!`)
    }
    defend()
    {
             console.log( `${this.n} , is trying to protect themselves from damage.`)
    }
}
class warrior extends character
{
        constructor(name , health , stregth)
        {
            super(name , health)
                 this.s = stregth;
        }
        attack()
        {
               super.attack();
              console.log(`Especially with my heavy strenght!" , ${this.s}`);
        }
        defend()
        {
              super.defend();
            console.log( `${this.n} , is trying to protect themselves from damage with his ,${this.s} `)
        }

}

class wizard extends character
{
        constructor(name , health , spellpower)
        {
            super(name , health)
            this.sp = spellpower;
        }
        attack()
        {
               super.attack();
              console.log(`Because it's powered by ancient magic with his spellpower" , ${this.sp}`);
        }
        defend()
        {
              super.defend();
              console.log( `${this.n} , is trying to protect themselves from damage with his spellpower , ${this.p} `)
        }

}

class rogue extends character
{
        constructor(name , health , agility)
        {
            super(name , health)
            this.a = agility;
        }
        attack()
        {
               super.attack();
              console.log(` he attacks silently from the shadows with a poison dagger with : ,${this.a}`);
        }
        defend()
        {
                super.defend();
              console.log( `${this.n} , is trying to protect themselves from damage with his agility , ${this.a} `)
        }

}

const objp = new character('zarnab' , 'average');
objp.attack();

const objc1 = new warrior('zar' , 'medi' , 200);
objc1.attack();


const objc2 = new wizard('sana' , 'low' , 300);
objc2.attack();

const objc3 = new rogue('minahil' , 'high' , 500);
objc3.attack();