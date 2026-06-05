import * as z from "zod";

const userSchema = z.object({
  name: z.string(),
  age: z.number(),
});

const user = {
  name: 23,
  age: 20,
};

console.log(userSchema.safeParse(user));
console.log(userSchema.parse({ name: "", age: 90 }));
