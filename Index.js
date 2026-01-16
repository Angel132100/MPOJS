/*
WEB U1B1 + U1B2 Practice
Strings + Numbers (NO functions)
*/

console.log("\n=== PART A: Variables + typeof ===\n");

// A1–A3
let firstName = "Nick";
let lastName = "Armstrong";
let gradeLevel = 11;

// A4
console.log("firstName: " + firstName + " | type: " + typeof firstName);
console.log("lastName: " + lastName + " | type: " + typeof lastName);
console.log("gradeLevel: " + gradeLevel + " | type: " + typeof gradeLevel);


console.log("\n=== PART B: Building strings ===\n");

// B1
let fullName = firstName + " " + lastName;

// B2
let username = (firstName[0] + lastName).toLowerCase();

// B3
console.log("Full name: " + fullName);
console.log("Username: " + username);


console.log("\n=== PART C: String skills ===\n");

// C1
console.log("Length of fullName: " + fullName.length);

// C2
console.log("Full name in caps: " + fullName.toUpperCase());

// C3
console.log("Last character: " + fullName[fullName.length - 1]);

// C4
console.log("Includes space: " + fullName.includes(" "));

// C5
console.log("Hyphenated name: " + fullName.replaceAll(" ", "-"));


console.log("\n=== PART D: Numbers + math ===\n");

// D1
let pencilsSold = 17;
let pencilPrice = 0.25;
let notebooksSold = 6;
let notebookPrice = 1.75;

// D2
let subtotal = (pencilsSold * pencilPrice) + (notebooksSold * notebookPrice);

// D3
let taxRate = 0.07;

// D4–D5
let taxAmount = subtotal * taxRate;
let total = subtotal + taxAmount;

// D6
console.log("Subtotal: $" + subtotal.toFixed(2));
console.log("Tax: $" + taxAmount.toFixed(2));
console.log("Total: $" + total.toFixed(2));


console.log("\n=== PART E: Converting strings to numbers ===\n");

const inputA = "12";
const inputB = "5.5";

// E1
let numA = Number(inputA);
let numB = Number(inputB);

// E2
console.log("numA + numB = " + (numA + numB));

// E3
console.log("inputA + inputB = " + (inputA + inputB));

// E4
console.log("typeof inputA: " + typeof inputA);
console.log("typeof numA: " + typeof numA);

// E5
console.log("Rounded numB: " + Math.round(numB));

// E6
console.log("Math.floor(numB): " + Math.floor(numB));
console.log("Math.ceil(numB): " + Math.ceil(numB));
