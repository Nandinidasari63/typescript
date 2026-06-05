import * as z from "zod";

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

//------------------------------------------------------------------------------------------
// Dates

// Use z.date() to validate Date instances.

z.date().safeParse(new Date()); // success: true
z.date().safeParse("2022-01-12T06:15:00.000Z"); // success: false
console.log(
  z.date({
    error: (issue) => issue.input === undefined ? "Required" : "Invalid date",
  }).safeParse(12),
);
//------------------------------------------------------------------------------------------

console.log(z.date().min(new Date("1900-01-01"), { error: "Too old!" }));
console.log(z.date().max(new Date(), { error: "Too young!" }));
