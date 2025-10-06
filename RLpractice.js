const readlineSync = require('readline-sync');

// Ask name
let name = readlineSync.question("What is your name? ");
console.log("Hello " + name + "!");
console.log("Round 1 : 5 Quiz ");
let qAns1 = readlineSync.question("1.Which gas do humans inhale? ");
let qAns2 = readlineSync.questionInt("2.What is 10 % 5 ?  ");
let qAns3 = readlineSync.questionFloat("3.What is 5 / 2 ?  ");
let qAns4 = readlineSync.question("4. what is boolean value of 1 (true or false)? ");
let qAns5= readlineSync.questionInt("5.Double the number 5 ");


console.log("\nYour Answers:");
console.log("1:", qAns1);
console.log("2:", qAns2);
console.log("3:", qAns3);
console.log("4:", qAns4);
console.log("5:", qAns5);