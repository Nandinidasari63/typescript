// // const compose = (f,g) => (...args) => f(g(...args));
// type Numbers = number[];
// const fFun = (args: Numbers) => args;
// const gFun = (args: Numbers) => args;

// const compose =
//   (f: (args: Numbers) => Numbers, g: (args: Numbers) => Numbers) =>
//   (args: Numbers): Numbers => f(g(args));

// compose(fFun, gFun)([1, 2, 3, 4, 5]);
// compose(fFun, gFun)(["1", "2", "3", "4", "5"]);
// ------------------------------------------------------------------

// const composeFn = (f, g) => (...args) => f(g(...args));

// const fFun = <T2>(args: T2) => args;
// const gFun = <T1, T2>(args: T1): T2 => args;
const increment = (x: number) => x + 1;
const isEven = (x: number): boolean => x % 2 === 0;
const repeat = (x: number, y: string) => y.repeat(x);
const len = (x: string) => x.length;
const not = (x: boolean) => !x;
const toUpper = (x: string) => x.toUpperCase();
const firstChar = (x: string) => x[0];
const toStr = (x: number) => x.toString();

const compose =
  <T1>(f: (args: any) => T1, g: (...args: any[]) => any) => (args: any[]) =>
    f(g(...args));

// / compose tests
const addTwo = compose(increment, increment);
const isOneAboveEven = compose(isEven, increment);
const isMaxEven = compose(isEven, Math.max);
const isMaxOdd = compose(not, isMaxEven);
const isRepeatedEven = compose(isEven, compose(len, repeat));
const shoutLength = compose(len, toUpper);
const firstCharIsEvenLength = compose(isEven, compose(len, firstChar));
const stringifiedIncrement = compose(toStr, increment);

// ------------------------------------------------------------------
