// const applyTwice = (f, x) => f(f(x));

const fFunction = <T>(value: T): T => value;

const applyTwice = <T1>(f: (args: T1) => T1, x: T1) => f(f(x));

applyTwice(fFunction, 123);

// ___________________________________________________________________________
// const flip = (f) => (a, b) => f(b, a);

// const flipFun = <T2, T1>(a: T2, b: T1): T1 | T2 => b;

// const repeat = (x: number, y: string) => y.repeat(x);
// flip tests
// const flippedRepeat = flip(repeat);
// const flippedMax = flip(Math.max);

const flip = <T1, T2, X>(f: (a: T1, b: T2) => X) => (a: T1, b: T2) => f(a, b);

// ___________________________________________________________________________
// const constantly = (x) => () => x;

// constantly tests
// const alwaysFive = constantly(5);
// const alwaysHello = constantly("hello");

const constantly = <T>(x: T) => () => x;

constantly(5)();

constantly("hello")();

// ___________________________________________________________________________
// const on = (f, g) => (x, y) => f(g(x), g(y));

const onFFunction = <T1>(a: T1, b: T1) => a;
const onGFunction = <T1>(value: T1): T1 => value;

const on =
  <T1>(f: (x: T1, y: T1) => T1, g: (value: T1) => T1) => (x: T1, y: T1) =>
    f(g(x), g(y));

// const sumLengths = on((a, b) => a + b, len)("hello", "nandu");
// const compareLengths = on((a, b) => a > b, len)("nandini", "sumi");

// ___________________________________________________________________________
// const pairWith = (f) => (x) => [x, f(x)];
// // pairWith tests
// const increment = (x: number) => x + 1;
// const len = (x: string) => x.length;
// const pairInc = pairWith(increment);
// const pairLen = pairWith(len);

// const pairFunction = <T>(a: T): T => a;

const pairWith = <T1, T2>(f: (x: T1) => T2) => (x: T1) => [x, f(x)];
// ___________________________________________________________________________

// const tap = (f) => (x) => {
//   f(x);
//   return x;
// };

// // tap tests
// const tappedInc = tap(increment);
// const tappedLog = tap(console.log);
// const increment = (x: number) => x + 1;

const tap = <T1, X>(f: (x: T1) => X) => (x: T1) => {
  f(x);
  return x;
};

// ___________________________________________________________________________

// const zipWith = (f, a1, a2) =>
//   a1.map((x, i) => f(x, a2[i]));

// // zipWith tests
// const summed = zipWith((a, b) => a + b, [1, 2], [3, 4]);
// const zippedStrings = zipWith((a, b) => a + b, ["a"], ["b"]);

const zipWith = <T1, T2>(
  f: (a1: T1, a2: T1) => T2,
  a1: T1[],
  a2: T1[],
) => a1.map((x, i) => f(x, a2[i]));

// ___________________________________________________________________________

// const prop = (key) => (obj) => obj[key];

// // prop tests
// const getName = prop("name");
// const getAge = prop("age");

const prop =
  <T1 extends string | number | symbol, T2>(key: T1) => (obj: Record<T1, T2>) =>
    obj[key];

// ___________________________________________________________________________

// const wrap = (f) => (x) => {
//   console.log(x);
//   const result = f(x);
//   console.log(result);
//   return result;
// };

// // wrap tests
// const wrappedInc = wrap(increment);
// const wrappedLen = wrap(len);

const wrap = <T1, P>(f: (x: T1) => P) => (x: T1) => {
  console.log(x);
  const result = f(x);
  console.log(result);
  return result;
};
// ___________________________________________________________________________

// const fork = (combine, f, g) => (x) =>
//   combine(f(x), g(x));

// fork tests
// const sumAndMultiply = fork(
//   (a, b) => a + b,
//   (x: number) => x + 1,
//   (x: number) => x * 2,
// );

// const evenAfterOps = fork(
//   (a, b) => a && b,
//   isEven,
//   compose(isEven, increment),
// );

const fork = <T1, T2, P>(
  combine: (a: T1, b: T2) => P,
  f: (x: P) => T1,
  g: (x: P) => T2,
) =>
(x: P) => combine(f(x), g(x));

// ___________________________________________________________________________
