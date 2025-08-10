// Demonstrate the use of global and local variables inside a function

let globalVar = "I am Global";

function use() {
    let localVar = "I am Local";
    console.log(globalVar); 
    console.log(localVar);  
}
use();
console.log(globalVar); 


