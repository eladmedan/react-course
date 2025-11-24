// destructuring
const person = { firsName: "John", age: 30 };
// const { firsName, age } = person;

// ternary expression
// const isAdult = age > 18 ? "yes" : "no";

const myObject = {
  name: "Elad",
  age: 40,
};

const friends = ["dor", "stav", "or"];

const { name: aPerson, age: myAge } = myObject;

console.log(aPerson, myAge);
console.log(friends[0]);
