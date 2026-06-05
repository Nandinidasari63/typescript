// without generic type identity
// const identity = (value: number | string) => {
//   return value;
// };

// identity(34);
// identity("nandu");
// identity([1, 2, 3]);

//Identity with generic type

const identity = <T>(value: T): T => {
  console.log(value);
  return value;
};

identity(34);
identity("hello");
identity([1, 2, 3, 4]);

const identityArrays = <T>(value: T[]): T[] => {
  console.log(value.length);
  return value;
};

identityArrays(34);
identityArrays("hello");
identityArrays([1, 2, 3, 4]);
