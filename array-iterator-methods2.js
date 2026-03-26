
//Task 1: Using forEach()
let favoriteCities = ["Seoul", "Berlin", "New York City", "Boston", "Montreal"];

favoriteCities.forEach(cities =>{
    console.log(cities.toUpperCase()); //the function logic is all in the console
});

/* OUTPUT:
SEOUL
BERLIN
NEW YORK CITY
BOSTON
MONTREAL
*/

//Task 2: Transforming with map()
let numbers = [1,2,3,4,5];
let squares = numbers.map(num => num**2); // num**2 is squared exponent
console.log(squares); //OUTPUT: [ 1, 4, 9, 16, 25 ]

//Task 3: Filtering with filter()
let scores = [85, 42, 90, 75, 30, 100];
let highScores = scores.filter(score => score >= 80);
console.log(highScores); //OUTPUT: [ 85, 90, 100 ]

//Task 4: Finding with find() and findIndex()
let favoriteFood = ["dumplings", "scallion pancake", "shrimp scampi", "gyudon", "tacos", "meatloaf"];

let moreThanFourLetterFood = favoriteFood.find(food => food[4]); //srsly string[i] logic...
console.log(moreThanFourLetterFood); //OUTPUT: dumplings

let locationFood = favoriteFood.findIndex(food => food[4]);
console.log(locationFood); //OUTPUT: 0

/* extra example to test logic: CORRECT
let favoriteAnimals = ["cat", "dog", "pig", "horse", "yak", "sea lion"];

let moreThanFourLetterAnimal = favoriteAnimals.find(animal => animal[4]);
console.log(moreThanFourLetterAnimal); //OUTPUT: horse

let locationAnimal = favoriteAnimals.findIndex(animal => animal[4]);
console.log(locationAnimal); //OUTPUT: 3
*/

//Task 5: Checking conditions with some() and every()
let temperatures = [51,37,48,63,64]; //picked my hometown

let toastyWeather = temperatures.some(temp => temp > 90);
//console.log(toastyWeather); //OUTPUT: false

let moderateTemp = temperatures.every(temp => temp > 50);
//console.log(moderateTemp); //OUTPUT: false

let answers = [toastyWeather,moderateTemp];
console.log(answers); //OUTPUT: [ false, false ]

//Task 6: Reducing with reduce()
let prices = [8.99, 34.55, 10.18, 5.99]; //set arbitrary budget to $60

let remainingBudget = prices.reduce((remaining,budget) => remaining - budget, 60); //subtract item prices from total budget
console.log(remainingBudget); // OUTPUT: 0.2900000000000009

