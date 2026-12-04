
// // function expression
// const speak = function(){
// console.log('good day');
// };

// greet();
// greet();
// greet();

// // speak();
// // speak();
// // speak();

// //function declearation
// function greet(){
//     console.log('hello there');
// }


//argument and parameter
// const speak = function(name = 'luigi', time = 'night'){
//  console.log(`good ${time} ${name}`);
// };



// speak();
// speak('shaun');

//returning values
// const calcArea = function(radius){ 
// return 3.14 * radius**2;
// };(regular function)

// const area = calcArea(5);
// console.log(area);

// const calcVol = function(area){

// };
// calcVol(area)

//arrow function
// const calcArea = (radius) => 3.14 * radius**2;

// const area = calcArea(5);
// console.log('area is:', area);

// const greet = () => 'hello, world';

// const result = greet();
// console.log(result);

// const bill = (products, tax) => {
//     let total = 0;
//     for(let i = 0; i < products.length; i++){
//         total += products[i] + products[i] * tax;
//     }
//     return total;
// };

// console.log(bill([10,15,30], 0.2));

// const name = 'shaun';

// //functions
// const greet = () => 'hello';

// let resultone = greet();
// console.log(resultone);

// // methods
// let resultTwo = name.toUpperCase();
// console.log(resultTwo);

//callbacks & foreach

// const myFunc = (callbackFunc) => {
//     // do something
//     let value = 50;
//     callbackFunc(value);
// };

// myFunc(value => { 
//     //do something
//     console .log(value);
// });

// let people = ['mario', 'luigi', 'ryu', 'shaun']

// const logPerson = (person, index) => {
//     console .log(`${index} - hello ${person}`)
// };

// people.forEach(logPerson);

// people.forEach((person, index) => {
//     console.log(index, person);
// });

// get a reference to the 'ul'

const ul = document.querySelector('.people');

const people = ['mario', 'luigi', 'ryu', 'shaun'];

let html = ``;

people.forEach(person => {
    // create html template for each person
    html += `<li style="color: purple">${person}</li>`;
});

console.log(html);

ul.innerHTML = html;