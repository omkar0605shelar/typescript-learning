"use strict";
// classes and objects
Object.defineProperty(exports, "__esModule", { value: true });
// class definition
class Device {
    name;
    price;
    constructor(name, price) {
        this.name = name,
            this.price = price;
    }
}
const d1 = new Device("Omkar", 12);
console.log(d1.price);
class newClass {
    name;
    age;
    constructor(name, age = 0) {
        this.name = name;
        this.age = age;
    }
}
const obj = new newClass("Omkae", 12);
// this 
class newClass2 {
    name;
    constructor(name) {
        this.name = name;
    }
}
const obj2 = new newClass2("Omakr");
// access modifiers
class newClass3 {
    name;
    constructor(name) {
        this.name = name;
    }
}
class newClass4 extends newClass3 {
    name = "Omkar2";
}
let obj3 = new newClass4("Omka");
console.log(obj3.name);
// readOnly properties
class newClass5 {
    name;
    constructor(name) {
        this.name = name;
    }
}
const obj4 = new newClass5("Omkar");
console.log(obj4.name);
//# sourceMappingURL=classesAndObjects.js.map