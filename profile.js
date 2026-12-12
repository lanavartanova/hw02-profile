//profile.js - this is my profile card
const firstName = "Lana";
const lastName = "Vartanova";
const birthPlace = "Tbilisi";
let currentCountry = "Tbilisi";
let age = 19;
let lecturesDone = 1;
let rank = "Beginner";
let isStudent = true;

//adding variables
lecturesDone = lecturesDone + 1;
age = age + 1;

let profileCard = `Hi! Im ${firstName} ${lastName}, Im ${age} y.o
I was born in ${birthPlace} and currently live in ${currentCountry}.
I attended ${lecturesDone} lectures and my rank is ${rank}.`;

console.log(profileCard);
console.log("Is a student - " + isStudent);
console.log(typeof firstName);
console.log(typeof age);
console.log(typeof isStudent);

