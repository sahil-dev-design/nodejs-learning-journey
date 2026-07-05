// module.exports -> export


//require -> Import

const firstModule = require('./first-module');

console.log(firstModule.add(10,20));
console.log(firstModule.subtract(20,10));
// console.log(firstModule.divide(20,0));
console.log(firstModule.divide(20,10));

try {
    console.log(firstModule.divide(20,0));
    
} catch (error) {
    console.error(error.message);
}