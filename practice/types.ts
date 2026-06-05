// normal functionsq
const factorial = (num: number): number => {
  if (num < 2) return 1;
  return factorial(num - 1) * num;
};

console.log(factorial(5));

console.log(factorial("5"));

// ----------------------------------------------

//Anonymous Functions

const names = ["Alice", "Bob", "Eve"];

// Contextual typing for function - parameter s inferred to have type string
names.forEach(function (s) {
  console.log(s.toUpperCase());
});

// Contextual typing also applies to arrow functions
names.forEach((s) => {
  console.log(s.toUpperCase());
});

// ------------------------------------------------------------------------------

// optional parameters in function

const sum = (num1: number, num2: number, num3?: number): number => {
  if (num3 !== undefined) {
    return num1 + num2 + num3;
  }
  return num1 + num2;
};

console.log("sum of three numbers ", sum(1, 2, 7));
console.log("sum of two numbers ", sum(1, 2));

// ------------------------------------------------------------------------------
