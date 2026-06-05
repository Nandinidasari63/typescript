// Use z.number() to validate numbers. It allows any finite number.
import * as z from "zod";

const schema = z.number();

schema.parse(3.14); // ✅
// schema.parse(NaN); // ❌
// schema.parse(Infinity); // ❌

console.log(z.number().gt(5).safeParse(2));
console.log(z.number().gte(5).safeParse(5)); // alias .min(5)
console.log(z.number().lt(5).safeParse(9));
console.log(z.number().lte(5).safeParse(2)); // alias .max(5)
console.log(z.number().positive().safeParse(-90)); // alias .gt(0)
console.log(z.number().nonnegative().safeParse(90));
console.log(z.number().negative().safeParse(7));
console.log(z.number().nonpositive().safeParse(0));
console.log(z.number().multipleOf(5).safeParse(78)); // alias .step(5)

//------------------------------------------------------------------------------------------

//If (for some reason) you want to validate NaN, use z.nan().

z.nan().parse(NaN); // ✅
z.nan().parse("anything else"); // ❌

//------------------------------------------------------------------------------------------

// To validate integers:

z.int(); // restricts to safe integer range
z.int32(); // restrict to int32 range

//------------------------------------------------------------------------------------------
z.bigint().gt(5n);
z.bigint().gte(5n); // alias `.min(5n)`
z.bigint().lt(5n);
z.bigint().lte(5n); // alias `.max(5n)`
z.bigint().positive(); // alias `.gt(0n)`
z.bigint().nonnegative();
z.bigint().negative();
z.bigint().nonpositive();
z.bigint().multipleOf(5n); // alias `.step(5n)`
//------------------------------------------------------------------------------------------
//To validate boolean values:

z.boolean().parse(true); // => true
z.boolean().parse(false); // => false
