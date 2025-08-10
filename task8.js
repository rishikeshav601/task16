// Create a function that accepts an array and returns the sum of its elements
function sumArray(arr) {
    return arr.reduce((sum, value) => sum + value);
}
console.log(sumArray([5, 10, 15, 20]));
