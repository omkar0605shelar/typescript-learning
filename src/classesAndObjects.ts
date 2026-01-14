// classes and objects

// class definition

class Device{
  public name: string;
  public price: number;

  constructor(name: string,price: number){
    this.name = name,
    this.price = price
  }
}

const d1 = new Device("Omkar", 12);
console.log(d1.price)

class newClass {
  constructor(public name: string,public  age: number = 0){

  }
}

const obj = new newClass("Omkae",12)


// this 
class newClass2{
  constructor(public name: string){
    
  }
}

const obj2 = new newClass2("Omakr")

// access modifiers

class newClass3{
  constructor(protected name: string){

  }
}

class newClass4 extends newClass3{
  name = "Omkar2"
}

let obj3 = new newClass4("Omka")
console.log(obj3.name)

// readOnly properties

class newClass5{
  constructor(readonly name: string){
    this.name = name
  }

  newFunc(){
    console.log(this.name)
  }
}

const obj4 = new newClass5("Omkar")
console.log(obj4.name)

//getters and setters

class gettersAndSetters{
  constructor(public name: string){

  }

  get nameMethod(): string{
    return this.name;
  }

  set newName(value: string){
    this.name = value
  }
}

const obj6 = new gettersAndSetters("Omkar")
obj6.nameMethod

// static members

class staticMembers{
  static a = 12
}

console.log(staticMembers.a);

// abstract classes

abstract class newAbstractClass{
  abstract abstractMethod(): void
} 

class newClass7 extends newAbstractClass{
  abstractMethod(): void {
    console.log("abstract method imlemented")
  }
}