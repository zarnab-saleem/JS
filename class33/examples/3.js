const user = {
    id: 1,
    username : 'muddassir',
    age : 27
};

localStorage.setItem('user' , JSON.stringify(user));
const storeduserstring = localStorage.getItem('user');

const storeduser = JSON.parse(storeduserstring);

console.log('stored user ' , storeduser);