function processdata(user) {
    console.group("user");
            console.log("username :", user.username);

                 console.group("adress");
                      console.log("city :", user.username.city);
                      console.log("country :", user.address.country);
                console.groupEnd();

                console.group("interests");
                     console.table(user.interests);
                     user.interests.forEach((intrest,index) => {
                        console.log(`interest ${index + 1} :` , intrest)
                     });
             console.groupEnd();

    console.groupEnd();
}

const userData = {
    username : "muddasir",
    institute : "skills-career",
    address:{
        city:'jaranwala',
        country:'pakistan'

    },
    interests:['programming' , 'reading' , 'traveling']
};

processdata(userData);