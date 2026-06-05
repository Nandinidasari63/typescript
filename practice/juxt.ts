// const juxt = (f,g) => (...args) => [f(...args),g(...args)]
// const bothMath = juxt(increment, increment);
// const mathPair = juxt(increment, (x: number) => x * 2);
// const evenAndOdd = juxt(isEven, compose(not, isEven));
// const maxAndMin = juxt(Math.max, Math.min);
// const lengthAndFirst = juxt(len, firstChar);

// const juxt = <T1, T2>(
//   f: (...args: any[]) => T1,
//   g: (...args: any[]) => T2,
// ) =>
// (...args: any[]) => [f(...args), g(...args.reverse())];

// const juxt = <A, B>(
//   f: (...args: any[]) => B,
//   g: (...args: any[]) => A,
// ) =>
// (...args: any[]) => [f(...args), g(...args)];

// const juxt = <A, B, C extends any[]>(
//   f: (...args: C) => B,
//   g: (...args: C) => A,
// ) =>
// (...args: C) => [f(...args), g(...args)];

const juxt = <A, B, C extends unknown[]>(
  f: (...args: C) => B,
  g: (...args: C) => A,
) =>
(...args: C) => [f(...args), g(...args)];
