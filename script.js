//1
function createGreeter(name) {
    return function(greeting) {
        return `${greeting}, ${name}!`;
    };
}

const greetAlice = createGreeter("Alice");
console.log(greetAlice("Hello"));   
console.log(greetAlice("Welcome")); 

const greetBob = createGreeter("Bob");
console.log(greetBob("Hi"));        

//2
function outerFunction(outerVar) {
    return function middleFunction(middleVar) {
        return function innerFunction(innerVar) {
            console.log("outerVar:", outerVar);   
            console.log("middleVar:", middleVar); 
            console.log("innerVar:", innerVar);   
        };
    };
}

const step1 = outerFunction("Я из outer");
const step2 = step1("Я из middle");
const step3 = step2("Я из inner");

//3
function fibonacci(n) {
    if (n < 0) return null; 
    if (n === 0) return 0;
    if (n === 1) return 1;

    const cache = [0, 1];

    for (let i = 2; i <= n; i++) {
        cache[i] = cache[i - 1] + cache[i - 2];
    }

    return cache[n];
}

console.log(fibonacci(0));  
console.log(fibonacci(1));  
console.log(fibonacci(5));  
console.log(fibonacci(10)); 
console.log(fibonacci(20)); 