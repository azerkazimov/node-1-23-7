const { add, subtract, myName: mySpecialName } = require("./calculator");
const { hobbies, skills, myName } = require("./person");

const { greeting } = require("./greet");

console.log(add(3, 4));
console.log(subtract(13, 4));

greeting(myName);
greeting(mySpecialName);
console.log(hobbies);

// console.log(module);

