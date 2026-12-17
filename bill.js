// bill.js - split tyhe bill between friends
const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);
const leftover = bill % friends;
// work out eeach share here
console.log(`Each person should pay: $${(bill - leftover) / friends}`);
console.log(`left, ${friends % 2}`);
console.log(`${billText === bill}`);
console.log(billText === bill);
console.log(`each person can pay, ${wallet >= 21 && friends >= 4}`);
console.log(Number("10"));
console.log(Number("ten"));
// Numbeer("ten") - is NaN becouse Number() can only convert strings that are valid numbers.
