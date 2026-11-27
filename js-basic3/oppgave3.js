
    //Oppgave 1

const cities = ["New York", "London", "Paris", "Berlin", "Copenhagen", "Rome"];

const people = [
	{
		name: "Thomas",
		male: true,
		age: 23,
		hobbies: ["cycling", "football", "pool"]
	},
	{
		name: "Susan",
		male: false,
		age: 26,
		hobbies: ["jogging", "travelling", "dancing"]
	},
	{
		name: "Monica",
		male: false,
		age: 21,
		hobbies: ["skateboarding", "guitar", "concerts"]
	},
	{
		name: "Avery",
		male: true,
		age: 28,
		hobbies: ["writing", "games", "memes"]
	},
	{
		name: "Phillip",
		male: true,
		age: 24,
		hobbies: ["boxing", "wrestling", "mma"]
	},
	{
		name: "Otto",
		male: true,
		age: 36,
		hobbies: ["movies", "cinema", "music"]
	},
	{
		name: "Annabelle",
		male: false,
		age: 30,
		hobbies: ["makeup", "fashion", "shopping"]
	},
	{
		name: "Cathy",
		male: false,
		age: 18,
		hobbies: ["design", "drawing", "css"]
	}
];
let combinedAge = 0;

for (const name of people) {
    if (name === "Otto") {

    }
}

for (const person of people) {
        //checks if the person is named otto and excludes him
    if (person.name !== "Otto") {
        //add 2 to age for every person included in the loop
        age+=2;
    }
        //adds the persons age to the combined age variable
    combinedAge += person.age;
        //checks for the name "Otto" and skips the other parts of the loop for him
    if (person.name === "Otto") {
        continue;
    } else {
        //assigns the person a random city from the cities array
    const randomIndex = Math.floor(Math.random() * cities.length);
    const randomCity = cities[randomIndex];
    person.City = cities[randomIndex];
        //assigns the person a title base on the boolean gender
    person.title = person.gender === "male" ? "Mr." : "Ms.";  
        //add the string "coding" to the start of the hobbies array for every person included in the loop
    person.hobbies.unshift("coding");
    }
}

console.log(people);

let averageAge = 0;
    //stores the number of people in the people array as an int;
const numberOfPeople = people.length;
    //find the averageAge byt "combinedAge(int) / numberOfPeople(int)"
averageAge = combinedAge / numberOfPeople;



    //Oppgave 2

    //defines fundtion and sets the count based on what is called(rollDice(4) means count is equal to 4)
function diceRoller(count) {
    //initializes the rolls array
    const rolls = [];
    //for loop that goes as long as count is larger than i
    for (let i = 0; i < count; i++) {
        //generates a random number between 0-5 but adds one so the roll is between 1-6
        const roll = Math.floor(Math.random() * 6) + 1;
        //add the roll to the back of the rolls array
        rolls.push(roll);
    }
    //returns the rolls array so it outputs the function when called
    return rolls;
}
//example of generating a rolls array of 4 to simulate 4 dice throws
console.log(rollDice(4));


    //Oppgave 3


const unCleaned = [" thIS", "teXt  ", " nEeds ", "to", "BE", "cleANED   ", " Up"];

    //defines the function and what parameter it expects
function CleanText(unCleaned) {
    //initializes the empty string as a variable so it can be updated
  let resultString = "";
    //for loop to go through every part of the array and str holds the current items of the parameter
  for (const str of unCleaned) {
        //cleans the current item in 3 steps, 1. removes every comma with and empty string, 2. trims all spaces 3. returns every str as lowercase
    const cleaned = str.replace(/,/g, "").trim().toLowerCase();
        //skips the current str if the item is empty (spaces and commas)
    if (cleaned === "") {
      continue;
    }
        //checks if there is content(text) in the currect str
    if (resultString !== "") {
        //adds a space if there is content
      resultString += " ";
    }
        //adds the current str to resultString variable
    resultString += cleaned;
  }
    //returns the complete string after cleaning 
  return resultString;
}

console.log(CleanText(unCleaned));
// "this text needs to be cleaned up"



    //Oppgave 4



    //defines the function and what parameter it expects
function doubleSwap(string, charA, charB) {
    //initializes result as a variable
	let result = "";
        //for loop to go through every char of the string
    for(const char of string) {
            //checks if the currenct content of char matches charA
        if (char === charA) {
                //replaces the current char content with the content of charB
            result += charB;
            //checks if the current content of char matches charB
        } else if (char === charB) {
                //replaces the currenr char content with the content of charA
            result += charA;
            //default for every char content that doesn't match either char value A or B
        } else {
                //add current char value to result
            result += char;
        }
    }
        //return the complete strings with char values replaced if viable
    return result;
}