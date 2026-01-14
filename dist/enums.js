"use strict";
//enumerations
Object.defineProperty(exports, "__esModule", { value: true });
var UserRoles;
(function (UserRoles) {
    UserRoles["ADMIN"] = "admin";
    UserRoles["GUEST"] = "guest";
    UserRoles["SUPER_ADMIN"] = "super_admin";
})(UserRoles || (UserRoles = {}));
var StatusCodes;
(function (StatusCodes) {
    StatusCodes[StatusCodes["SUCCESS"] = 200] = "SUCCESS";
    StatusCodes[StatusCodes["NOT_FOUND"] = 404] = "NOT_FOUND";
    StatusCodes[StatusCodes["INTERNAL_ERROR"] = 500] = "INTERNAL_ERROR";
})(StatusCodes || (StatusCodes = {}));
// any, unknown, void, Null, Undefined, Never
let a = 10;
let b = 10;
function newFunction() {
    console.log("This function does not return anything");
}
let c = null;
let newVal = "Hello";
newVal = null;
//# sourceMappingURL=enums.js.map