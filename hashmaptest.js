const HashMap = require("./hashmap.js");
const test = new HashMap();

test.set("apple", "red");
test.set("banana", "yellow");
test.set("carrot", "orange");
test.set("dog", "brown");
test.set("elephant", "gray");
test.set("frog", "green");
test.set("grape", "purple");
test.set("hat", "black");
test.set("ice cream", "white");
test.set("jacket", "blue");
test.set("kite", "pink");
test.set("lion", "golden");

//overwrite
test.set("frog", "jump");
test.set("grape", "juice");
test.set("hat", "cat");
test.set("ice cream", "cone");

console.log(test.get("frog"));
console.log(test.get("grape"));
console.log(test.get("hat"));
console.log(test.get("ice cream"));

test.set("moon", "silver");
