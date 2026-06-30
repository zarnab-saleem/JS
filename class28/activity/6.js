class Book {
    constructor(name, ISBN) {
        this.n = name;
        this.isbn = ISBN;
    }
    display() {
        console.log(`name of book is : , ${this.n}`)
        console.log(`isbn num of book is : , ${this.isbn}`)
    }
}

class Fictionbook extends Book {
    constructor(name, ISBN, color) {
        super(name, ISBN)
        this.c = color;
    }
    display() {
        super.display()
        console.log(`color of book is : , ${this.c}`)
    }
}

class nonFictionbook extends Book {
    constructor(name, ISBN, numofpages) {
        super(name, ISBN)
        this.p = numofpages;
    }
    display() {
        super.display()
        console.log(`num of pages of book is : , ${this.p}`)
    }
}

const b1obj = new Fictionbook('math', 1234, 'blue');
// b1obj.display();

const b2obj = new nonFictionbook('bio', 1234, 200);
// b2obj.display();

class Library {

    arr = []
    constructor() {

    }
    addbook(anybook) {
        this.arr.push(anybook);
        console.log("New books added successfully .")
        
    }
    viewallbooks() {
        console.log("Toatal books in the array:"); 
        this.arr.forEach(function (index, value) {
            console.log( index, "book is ", value)
        });
    }
}
const parentobj = new Book('history', 1234);
parentobj.display();
const b3obj = new Library();
b3obj.addbook(b1obj);
b3obj.addbook(b2obj);
b3obj.viewallbooks();
