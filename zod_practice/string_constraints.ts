import * as z from "zod";

const schema = z.string();

// 1. minimum length
console.log(schema.min(3).safeParse("na"));
console.log(schema.min(3).safeParse("nandini"));

// 1. max length

console.log(schema.max(3).safeParse("nandini"));
console.log(schema.max(3).safeParse("na"));

//3. length of string

console.log(schema.length(5).safeParse("nandini"));
console.log(schema.length(5).safeParse("nandu"));

// this all are methods for string

z.string().max(5);
z.string().min(5);
z.string().length(5);
z.string().regex(/^[a-z]+$/);
z.string().startsWith("aaa");
z.string().endsWith("zzz");
z.string().includes("---");
z.string().uppercase();
z.string().lowercase();

// string formats

z.email();
z.uuid();
z.url();
z.httpUrl(); // http or https URLs only
z.hostname();
z.emoji(); // validates a single emoji character
z.base64();
z.base64url();
z.hex();
z.jwt();
z.nanoid();
z.cuid();
z.cuid2();
z.ulid();
z.ipv4();
z.ipv6();
z.mac();
z.cidrv4(); // ipv4 CIDR block
z.cidrv6(); // ipv6 CIDR block
z.hash("sha256"); // or "sha1", "sha384", "sha512", "md5"
z.iso.date();
z.iso.time();
z.iso.datetime();
z.iso.duration();
