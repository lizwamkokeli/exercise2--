//Create a function called sum
function sum(n){
    if (typeof n !== "number" || n % 1 !==0){
        return "The value passed is not a number"
    }
    let total = 0
    
    for(let i = 0; i <= n; i++){
        total = total + i;
    }

    return total;
}
console.log(sum(5));
console.log(sum(10));
console.log(sum("hello"));

//create a function called factorial
function factorial(n){
    let result = 1;

    for (let i = n; i >= 1; i --){
        result = result * i;
    }
    console.log(result);
    
}

factorial(4);
factorial(5);

//Create a function called funkyMath
function funkyMath(a,b,c,d){
    if (arguments.length === 2)
        return b - a;
    if (arguments.length === 3){
        return a + b + c;
    }

    if (arguments.length === 4){
        return (a + b) / (c + d)
    }
}

console.log(funkyMath(2, 8));
console.log(funkyMath(2, 3, 4));
console.log(funkyMath(8, 2, 3, 5));

// Create a loop that will remove all the odd numbers from the array and add them to the new array
let numbers = [1, 2, 33, 45, 6, 44];

let oddNumbers = [];
let evenNumbers = [];

for ( let i = 0; i < numbers.length; i++){
    if (numbers[i] % 2 !== 0 ){
        oddNumbers.push(numbers[i]);
    } else {
        evenNumbers.push(numbers[i]);
    }
}
    oddNumbers.sort(function(a, b){
        return a - b
    });


console.log("Odd numbers: " + oddNumbers);
console.log("Remaing numbers: " + evenNumbers);

// Create an object called 'me' with properties of the first name, last name, age , favourite color, dream car 
let me = {
    firstName: "Lizwa",
    lastName: "Mkokeli",
    age: 18,
    favColor: "White",
    dreamCar: "BMW",
}

// Now delete the age property from the object.
me.favouriteFood = "Pizza";

delete me.age;

console.log(me);




