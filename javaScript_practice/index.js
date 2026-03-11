let x = 10;
console.log(typeof(x));

let y = "Hello, World"
console.log(typeof(y));

const name = {firstname : "Muthukumar", lastname : "Sivasamy"}
console.log(typeof(name));

const names = ["Muthukumar","Sivasamy"]
console.log(typeof(names));

const fruit = ["Banana", "Orange", "Apple"];
console.log(Array.isArray(fruit));
console.log((fruit instanceof Array));

let bike;
console.log(bike);

let car="";
console.log(car);

let hi = null;
console.log(hi);
console.log(typeof(hi));

let a = 5;
let b = 10;
let c = a+b;
console.log(c);

let d = 5;
let e = 10;
let f = e%d;
console.log(f);

let text1 = "Muthukumar";
let text2 = "S";
let text3 = text1 + " " + text2;
console.log(text3);
console.log(text1+=" Sivasamy");


let n = "5" + 5;
let o = "Hello" + 5;
console.log(n);
console.log(o);


let z = 10;
z++;
console.log(z);

let age = 18;
let eligibilty;
if (age>=18){
    eligibilty = "Eligible";
} else {
    eligibilty = "Not eligible";
};
console.log(eligibilty);

myMark=40;
let rank;
if(myMark>90){
    rank=1;
}else if(myMark>70){
    rank=2;   
}else if(myMark>40){
    rank=3; 
}else if(myMark<=40){
    rank="Fail";
}

console.log(rank);


let age1 = 16;
let text4 = (age1 < 18) ? "Minor" : "Adult";
console.log(text4);



const cars = ["Maruti", "Honda", "Hyundai", "Scoda"];

let text = "";
for (i = 0; i < cars.length; i++) {
  text += cars[i] + " ";
}
console.log(text)


const fruits = ["Banana", "Orange", "Apple", "Mango"];
fruits[fruits.length] = "Kiwi";
console.log(fruits);



const people = {
    name: "Muthu",
    age : 29,
};

// function getName() {
//     return people.name.toUpperCase();
// };
// const names1 = getName();
// console.log(names1);

// function getName(name='muthukumar') {
//     return name.toUpperCase();
// };
// const names1 = getName(people.name);
// console.log(names1);


function getName(...arg) {
    return arg;
};
const names1 = getName(people.name,'kumar');
console.log(names1);



const array1 = [1,2,3];
console.log(array1.toString());


const array2 = Array(1,2,3,4,5);
console.log(array2);
console.log(array2.length);
console.log(array2[array2.length-1]);
console.log(array2[0]);
console.log(array2[5]=6);
console.log(array2[array2.length]=7);
console.log(array2.push(8));

console.log(array2.length);
console.log(Array.isArray(array2));
console.log(array2 instanceof Array);

console.log(array2.slice(2,5));
console.log(array2);


// map, filter, reduce

// map - creates a new array by applying a provided callback function to every element 
// in the original array. The new array will always have the same length as the original.

// all uppercase, add something to each string, get each string length.
const subjects = ['maths', 'science', 'english'];
const upperSubjects = subjects.map( subject => subject.toUpperCase());
console.log(upperSubjects);


// filter -  method is used to select specific elements from an array based on a condition 
// (a callback function that returns true or false). ( new array with subset of orginal array elements)

// >length 5, starts with something, incudes something
const lengthMax = subjects.filter( subject => subject.length>5);
console.log(lengthMax);

// reduce() method executes a "reducer" callback function on each element of an array, 
// resulting in a single output value (which can be a number, a string, an object, etc.).

// concat all strings, longest string, count total charecter
const combinedSubjects = subjects.reduce((acc, subject) => acc + " " + subject);
console.log(combinedSubjects);



// Object method
// this. , function, 
// Methods are functions stored as object properties
// Call a method with parentheses: person.fullName()
// In methods, this refers to the object
// You can add methods to objects by assigning a function to a property


// The Spread Operator (...)
// The Spread Operator (...) spreads iterables into individual elements.
// The ... operator can copy arrays:
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const arr3 = [...arr1, ...arr2];
console.log(arr3);



// h = 10;
console.log(h);
var h;

// j=10;
// let j;
// console.log(j);



// function scope(){
//     v=10;
// }
// console.log(v);

const myPromise = new Promise((resolve, reject) => {
    kept =true;
    if(kept){
        resolve("Promise kept")
    } else {
        reject("promise Broken")
    }
});
// console.log(myPromise);
myPromise.then((value)=>console.log(value));



















