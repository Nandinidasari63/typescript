import * as z from "zod";

const FishEnum = z.enum(["Salmon", "Tuna", "Trout"]);

console.log(FishEnum.enum, FishEnum);
// => { Salmon: "Salmon", Tuna: "Tuna", Trout: "Trout" }

//------------------------------------------------------------------------------------------

// Enum-like object literals ({ [key: string]: string | number }) are supported.
const Fish = {
  Salmon: 0,
  Tuna: 1,
} as const;

const FishEnum = z.enum(Fish);
FishEnum.parse(Fish.Salmon); // => ✅
FishEnum.parse(0); // => ✅
FishEnum.parse(2); // => ❌

//------------------------------------------------------------------------------------------

enum Fish {
  Salmon = 0,
  Tuna = 1,
}

const FishEnum = z.enum(Fish);
FishEnum.parse(Fish.Salmon); // => ✅
FishEnum.parse(0); // => ✅
FishEnum.parse(2); // => ❌
