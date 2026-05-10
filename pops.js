
//task1
let fruits = ["apple", "banana", "cherry"];
fruits.push("orange"); // Agrega "orange" al final del array
console.log(fruits); // Output: ["apple", "banana", "cherry", "orange"]

fruits.shift(); // 
console.log(fruits); // 

fruits.unshift("grape"); // Agrega "grape" al inicio del array
console.log(fruits); // Output: ["grape", "banana", "cherry", "orange"]


//task2

let colors = ["red", "blue", "green", "blue", "yellow"];
console.log(colors); // Output: ["red", "blue", "green", "blue", "yellow"]

colors.includes("blue"); // Devuelve true si "blue" está en el array, de lo contrario devuelve false
// Output: true
colors.indexOf("blue"); // Devuelve el índice de la primera aparición de "blue" en el array, o -1 si no se encuentra
//console.log(colors.indexOf("blue")); // Output: 1
colors.lastIndexOf("blue"); // Devuelve el índice de la última aparición de "blue" en el array, o -1 si no se encuentra



let tipos = [console.log(colors.includes("blue"),colors.indexOf("blue"),colors.lastIndexOf("blue"))]; // Output: [true, 1, 3]


//task 3

let teamA = ["Alice", "Bob"];
let teamB = ["Charlie", "Diana"];

let allTeams = teamA.concat(teamB); 
console.log(allTeams); // Devuelve un nuevo array que es la concatenación de teamA y teamB

allTeams.push("Eve"); // Agrega "Eve" al final del array allTeams
console.log(allTeams); // Output: ["Alice", "Bob", "Charlie", "Diana", "Eve"]

// task 4


let numbers = [10, 20, 30, 40, 50];
console.log(numbers); // Output: [10, 20, 30, 40, 50]
let middleNumbers = numbers.slice(1, 3); // Devuelve un nuevo array que contiene los elementos desde el índice 1 hasta el índice 3 (excluyendo el índice 4)
console.log(middleNumbers); // Output: [20, 30]

   let middleNumbers2 = numbers.splice(3, 2); // Elimina 2 elementos a partir del índice 3 y devuelve un nuevo array con los elementos eliminados
console.log(middleNumbers2); // Output: [30, 40]


   let middleNumbers3 = numbers.push(60, 70); // Agrega 2 elementos al final del array numbers
console.log(numbers); // Output: [10, 20, 50, 60, 70]

//task5

let scores = [85, 70, 95, 60, 75];

scores.sort(); // Ascending order
console.log(scores); // Output: [60, 70, 75, 85, 95]




