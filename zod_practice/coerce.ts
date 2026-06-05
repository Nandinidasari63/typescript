import * as z from "zod";

const schema = z.coerce.string();
console.log(typeof schema, schema);
console.log(schema.parse("number"));

const tuna = z.literal("tuna");
const twelve = z.literal(12);
const twobig = z.literal(2n);
const tru = z.literal(true);
tuna.parse("tuna");
tuna.parse("abc"); // it wil cause eror we are telling we need only the literal tuna.
