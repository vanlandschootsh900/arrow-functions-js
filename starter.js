// Shay VanLandschoot
// 4/28/26
// Convert Traditional Functions to Arrow Functions

// TODO 1: Rewrite each traditional function as an arrow function
// TODO 2: Then call each function and make sure the function works!

// Converts kilometers to miles
// Traditional function
function convertToMiles(kilometers) {
  return kilometers * 0.621371;
}


// Calculates perimeter of a rectangle
// Traditional function
function calcRectPerimeter(length, width) {
  return 2 * (length + width);
}


// Builds a product description using a template string
// Traditional function
function describeProduct(name, price) {
  return `The ${name} costs $${price.toFixed(2)}.`;
}


// Display user profile
// Traditional function
function showUserProfile(name, age, city) {
  return `${name} is ${age} years old and lives in ${city}.`;
}

// TODO 3: REWRITE YOUR FUNCTIONS AS ARROW FUNCTIONS BELOW THIS LINE

// Arrow function
const convertToMilesArrow = (kilometers) =>{
  return kilometers * 0.621371;
}

// Arrow function
const calcRectPerimeterArrow = (length,width) =>{
  return 2 * (length + width); 
}

// Arrow function
const describeProductArrow = (name, price) => {
  return`the ${name} costs $${price.toFixed(2)}`;
}

// Arrow function
const showUserProfileArrow = (name, age, city) =>{
  return`${name} is ${age} years old and live in ${city}`;
}


// TODO 4: Use console.log() to display each function's output

console.log(convertToMilesArrow(100));
console.log(calcRectPerimeterArrow(10,20));
console.log(describeProductArrow('apple', 1));
console.log(showUserProfileArrow('shay', 17, 'traverse city'));

















