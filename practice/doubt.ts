
1. const juxt = <A, B>(
  f: (...args: any[]) => B,
  g: (...args: any[]) => A,
) =>
(...args: any[]) => [f(...args), g(...args)];

this one is allowing to pust [f(...args), g(...args.reverse())]; i donot know why , here oreder does not matter only it need to be array the reverse will give Array.

2. const juxt = <A, B, C extends any[]>(
  f: (...args: C) => B,
  g: (...args: C) => A,
) =>
(...args: C) => [f(...args), g(...args)];

this one is showing error if you place [f(...args), g(...args.reverse())] , here C is any[] right it is similar like first one
, what is the difference i did not understand it

3. const juxt = <A, B, C extends unknown[]>(
  f: (...args: C) => B,
  g: (...args: C) => A,
) =>
(...args: C) => [f(...args), g(...args)];


