const age = 12;
const name = "Adrian"
const lastName = "Pretsuashvili"

const year = 2026

const arr1 = ["Banana", "Apple", 50]
console.log(arr1)


const arr2 = ["Hey", "McDonald", 23, 24, year, age]

console.log(arr2)
console.log(arr1[0])
console.log(arr2[4])


arr1[0] = "Apple"
console.log(arr1[0])


const arr3 = ["Apple", "Orange", "Banana"];
console.log(arr3)

console.log("Index of Banana is: ", arr3.indexOf("Banana"));

console.log(arr3.includes("Orange"));
console.log(arr3.includes("Banana"));
console.log(arr3.includes("Apple"))

const cars = ["Porsche", "BMW" , "Mercedes", "Honda"]

console.log(cars.includes("Porsche"))
console.log(cars[0])

if (cars.includes("Porsche")){
    console.log("Porsche is in cars")
} else {
console.log("Porsche is not in cars")
}

const fruits = ["Apple", "Banana", "Pineapple", "Pomogrenade"]

if (fruits.includes("Banana")){
    console.log("Banana's index is: ", fruits.indexOf("Banana"));
} else {
    console.log("Banana is not part of array")
}

let favmovie = "Batman";
console.log(favmovie)

const cars2 = ["BMW", "Mercedes", "Ford"];
cars2[1] = cars2[1].toUpperCase();

console.log(cars2[1])

cars2[2] = cars2[2].toUpperCase();

console.log(cars2[2])

cars2[0] = cars2[0].toLowerCase();
console.log(cars2[0])

let whiteSpace = "         Hello Neighbor     "

console.log(whiteSpace)
whiteSpace = whiteSpace.trim();
console.log(whiteSpace)

const specialArray = ["age", "Year", "Something", 2026];

let arrayLength = specialArray.length;

console.log(arrayLength)

console.log(typeof arrayLength);

console.log(specialArray[arrayLength - 1])

const uniqueName = "Kepler"
console.log(uniqueName, "is 2 years old")
console.log(`${uniqueName} is 2 years old`)

const favgame = "Minecraft"
console.log(`ჩემი საყვარელი თამაშია ${favgame}`)