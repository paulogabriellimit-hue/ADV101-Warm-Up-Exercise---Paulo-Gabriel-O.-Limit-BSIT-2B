// 3. Use reduce: Find the oldest person in the list
let persons = [
    { name: "Alice", age: 25 },
    { name: "Bob", age: 32 },
    { name: "Charlie", age: 29 }
];

let oldest = persons.reduce((prev, current) => ) {
    return (current.age > prev.age)? current : prev;
});
console.log(oldest);
// { name: "Bob", age: 32 }