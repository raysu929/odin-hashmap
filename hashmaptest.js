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

console.log("Initial length:", test.length());
console.log("Initial capacity:", test.capacity);

//overwrite
test.set("frog", "jump");
test.set("grape", "juice");
test.set("hat", "cat");
test.set("ice cream", "cone");

console.log(test.get("frog"));
console.log(test.get("grape"));
console.log(test.get("hat"));
console.log(test.get("ice cream"));
console.log("Length:", test.length());
console.log("Capacity:", test.capacity);

test.set("moon", "silver");
console.log("Moon:", test.get("moon"));
console.log("Length:", test.length());
console.log("Capacity:", test.capacity);

test.set("frog", "hop");
test.set("moon", "lunar");
console.log("Frog:", test.get("frog")); 
console.log("Moon:", test.get("moon")); 
console.log("Length:", test.length()); 
console.log("Capacity:", test.capacity); 

console.log("\nHas 'apple'? ", test.has("apple")); 
console.log("Has 'sun'? ", test.has("sun")); 

console.log("Remove 'dog':", test.remove("dog")); 
console.log("Remove 'sun':", test.remove("sun")); 
console.log("Length after remove:", test.length());

console.log("\nKeys:", test.keys());
console.log("Values:", test.values());
console.log("Entries:", test.entries());

test.clear();
console.log("\nAfter clear:");
console.log("Length:", test.length()); 
console.log("Keys:", test.keys());      