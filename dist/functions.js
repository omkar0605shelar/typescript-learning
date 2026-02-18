"use strict";
// function types
Object.defineProperty(exports, "__esModule", { value: true });
function abcd(name, cb) {
    cb(23);
}
abcd("Omkar", (hey) => {
    console.log(hey);
    console.log("Omkar");
});
function newFunc(a, cb) {
    cb(12);
}
newFunc("Omkar", (value) => {
    console.log("result");
    return value;
});
// optional and default parameters
function abcd2() {
}
//# sourceMappingURL=functions.js.map