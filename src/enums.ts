//enumerations

enum UserRoles {
  ADMIN = "admin",
  GUEST = "guest",
  SUPER_ADMIN = "super_admin"
}

enum StatusCodes {
  SUCCESS = 200,
  NOT_FOUND = 404,
  INTERNAL_ERROR = 500
}

// any, unknown, void, Null, Undefined, Never

let a: any = 10;

let b:unknown = 10

function newFunction(): void {
  console.log("This function does not return anything");
} 

let c:null = null

let newVal: string | null = "Hello"
newVal = null 