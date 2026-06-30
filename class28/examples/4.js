var person = {
    username : "mudasir" ,
    age : "27" , isstusent : true, 
     greet : function()
    {
          console.log('welcome ${this.username} to skill career ');
    }
};
     console.log(person.username);
      console.log(person.age);

person.greet();