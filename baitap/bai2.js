console.log("\n===== BÀI TẬP 2 =====");

// var có hoisting
console.log(hoistingTestVar); // undefined
var hoistingTestVar = 10;
console.log(hoistingTestVar);

// let / const không có hoisting (sẽ lỗi nếu bỏ comment)
// console.log(hoistingTestLet); // ReferenceError
let hoistingTestLet = 20;
console.log(hoistingTestLet);

// console.log(hoistingTestConst); // ReferenceError
const hoistingTestConst = 30;
console.log(hoistingTestConst);
