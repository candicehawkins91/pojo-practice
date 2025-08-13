
const pet = {
    "name": "Buddy",
    "species": "Dog",
    "age": 5
};

console.log(pet.name);
console.log(pet.species);
console.log(pet.age);

pet.age = 6;
console.log(pet.age);

// TODO: What do you think each console.log will print?

const pet = {
    "name": "Buddy",     // "name" is the key
    "species": "Dog",    // "species" is the key
    "age": 5            // "age" is the key
};
//I guess it will print: 6

pet.age
console.log(pet.age)

const car = {
    "make": "Toyota",    // This is a property
    "model": "Corolla",  // This is a property
    "year": 2020         // This is a property
};

const book = {
    "title": "JavaScript for Beginners",  // "JavaScript for Beginners" is the value
    "author": "Jane Doe",                 // "Jane Doe" is the value
    "pages": 250,                        // 250 is the value
    "isPublished": true                  // true is the value
};



console.log(car.make);    // Prints: Toyota
console.log(car.model);   // Prints: Corolla
console.log(car.year);    // Prints: 2020

// Now let's update the year
car.year = 2024;

console.log(car.year);    // Prints: 2024

// Summary comment:
// - car is a POJO with three properties: make, model, year.
// - We used dot notation to read the properties.
// - We updated the year from 2020 to 2024.