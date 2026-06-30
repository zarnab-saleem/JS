class geometricshapes {
    constructor(shapename) {
        this.sname = shapename;
    }

    displayshape() {
        console.log(`The shape of parent is , ${this.sname}`)
    }
}

class Circle extends geometricshapes {
    constructor(shapename, color) {
        super(shapename)
        this.clr = color;
    }
    displayshape() {
        console.log(`The shape of thr child 2 is , ${this.sname}`)
        console.log(`The color of the chiled 1 is , ${this.clr}`)
    }
}

class Square extends geometricshapes {
    constructor(shapename, length) {
        super(shapename)
        this.l = length;
    }
    displayshape() {
        console.log(`The shape of thr child 2 is , ${this.sname}`)
        console.log(`The length of chiled 2 is , ${this.l}`)
    }
}


class Triangle extends geometricshapes {
    constructor(shapename, width) {
        super(shapename)
        this.w = width;
    }
    displayshape() {
        console.log(`The shape of chiled 3 is , ${this.sname}`)
        console.log(`he width of chiled 3 is , ${this.w}`)
    }
}

console.log("the shape of parent :")
const objparent = new geometricshapes('oval');
objparent.displayshape();


console.log("the shape of chiled 1  :")

const objc1 = new Circle('cir', 'blue');
objc1.displayshape();


console.log("the shape of chiled 2  :")

const objc2 = new Square('sq ', 5);
objc2.displayshape();

console.log("the shape of chiled 3  :")

const objc3 = new Triangle('tri', 6)
objc3.displayshape();


