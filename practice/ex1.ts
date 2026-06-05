// Primitive types ( string, number , and boolean).
const x = "hello";
const y = 5;
const z = true;
// const num: number = "hello"; // i tell number but i stored string.
/// this will get errror before we run statically , u can go and check with "Deno check filename"
console.log(x.toLowerCase());
// console.log(y.toLowerCase());
// console.log(z.toLowerCase());

//------------------------------------------------------------------------------------

// Arrays

const arr1: (string | number)[] = [1, 2, 3, "hello"];
const arr3: (number | string[])[] = [1, 2, 3, ["hello"]];
const arr4: any[] = [1, 2, 3, ["hello"]];

const arr2 = [1, 2, 3, "hello"];

// console.log(arr1.toLowerCase());

//------------------------------------------------------------------------------------

//any type

let change: any = [1, 2, 3];
console.log(change);
change = 321;
console.log(change);
change = "string ";
console.log(change);
change = { a: 1, b: 23 };
console.log(change);

let notChange = [1, 2, 3];
console.log(change);
notChange = 321;
console.log(notChange);
notChange = "string ";
console.log(notChange);
notChange = { a: 1, b: 23 };
console.log(notChange);

//------------------------------------------------------------------------------------
