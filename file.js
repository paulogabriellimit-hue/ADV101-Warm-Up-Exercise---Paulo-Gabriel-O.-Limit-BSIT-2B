let users = [
    { id: 1, name: "Alice" },
    { id: 2, name: "Bob"}
];

// Using map to get only the names 
let names = users.map(user => user.name);

console.log (names); // ["Alice", "Bob"]