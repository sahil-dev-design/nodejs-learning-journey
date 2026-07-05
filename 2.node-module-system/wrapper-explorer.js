console.log('Node module wrapper demo function');

console.log("_filename", __filename);
console.log("_dirname", __dirname);

function greet() {
    console.log("Hello from wrapper-explorer.js");
};

module.exports = {
    greet,
};