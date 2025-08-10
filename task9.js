// Create a function to calculate the factorial of a number (using loop)

function fact(num) {
    let result = 1;
    for (let i = 1; i <= num; i++) {
        result *= i;
    }
    return result;
}
console.log(fact(5));
