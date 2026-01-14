// introduction to interfaces and type aliases in TypeScript

// Interface definition

interface User{
  name: string;
  email: string;
  password: string;
  gender?:string
}

function getDataOfUSer(obj: User) {
  
}

getDataOfUSer({name: "John", email: "eams",password: "1234"}); 

// extending interfaces

interface newInterface extends User{
  address: string
}

function newInterfaceData(obj: newInterface) {

}

newInterfaceData({name:"John", email:"newDta",password:"123456", address:"123"});

// Type Aliases

type UserType = {
  name: string
  rollno: number | null
}

function newUserData(obj: UserType){

}

newUserData({name: "Omkar", rollno: null});