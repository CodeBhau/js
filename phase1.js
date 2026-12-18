// phase 1 for javascrpt
console.log("Hello, World!");
console.log(42);
console.log(true);
console.log("My name is", "Amar", "and I am", 21, "years old");

console.log("Normal message");
console.warn("This is a warning");      // shown in yellow in browsers
console.error("This is an error");      // shown in red
console.table([1, 2, 3]);               // prints data as a table

// This is a single-line comment

/*
   This is a
   multi-line comment
*/

console.log("Hello"); // You can also comment at the end of a line

var age = 25;
let name = "Amar";
const PI = 3.14159;

let city;              // declared, value is undefined
console.log(city);     // undefined
city = "Bhopal";       // initialized now
console.log(city);     // Bhopal

const country = "India";
let score = 0;
score = score + 10;     // works
// country = "USA";     // Error: Assignment to constant variable

let name = "Aman";         // string
let age = 25;              // number
let isStudent = true;      // boolean
let car = null;            // null - "no car right now, intentionally"
let job;                   // undefined - never assigned
let id = Symbol("uid");    // symbol
let bigNum = 12345678901234567890n; // bigint (note the 'n')

console.log(typeof "hello");      // "string"
console.log(typeof 42);           // "number"
console.log(typeof true);         // "boolean"
console.log(typeof undefined);    // "undefined"
console.log(typeof null);         // "object"  ← famous bug in JS!
console.log(typeof {});           // "object"
console.log(typeof []);           // "object"  (arrays are objects)
console.log(typeof function(){}); // "function"

let str = "42";
let num = Number(str);     // converts "42" to 42
console.log(typeof num);   // "number"

let n = 100;
let s = String(n);         // converts 100 to "100"

let val = "hello";
let b = Boolean(val);      // true (non-empty string is truthy)

let a = 10, b = 3;

console.log(a + b);   // 13   addition
console.log(a - b);   // 7    subtraction
console.log(a * b);   // 30   multiplication
console.log(a / b);   // 3.333... division
console.log(a % b);   // 1    modulus (remainder)
console.log(a ** b);  // 1000 exponentiation (10^3)

let x = 5;
x++;   // x is now 6 (post-increment)
++x;   // x is now 7 (pre-increment)
x--;   // x is now 6
--x;   // x is now 5
let x = 5;
let y = x++;   // y gets 5 (old value), THEN x becomes 6
let z = ++x;   // x becomes 7 first, THEN z gets 7
let x = 10;
x += 5;   // x = x + 5 → 15
x -= 3;   // x = x - 3 → 12
x *= 2;   // x = x * 2 → 24
x /= 4;   // x = x / 4 → 6
x %= 4;   // x = x % 4 → 2

// comparison operator 
console.log(5 == "5");    // true   (loose equality — converts types)
console.log(5 === "5");   // false  (strict equality — checks type AND value)
console.log(5 != "5");    // false
console.log(5 !== "5");   // true
console.log(5 > 3);       // true
console.log(5 <= 5);      // true
// logical operator
let a = true, b = false;

console.log(a && b);   // false   AND: both must be true
console.log(a || b);   // true    OR: at least one must be true
console.log(!a);       // false   NOT: flips the value



// conditions : for two conditions true or flase
if (condition){
 // code here
}else{
  //code here
}

// else if : for multiple condition 
if(condition){
  //code here
}else if(condition){
  //code here
}else{
  //code here
}
