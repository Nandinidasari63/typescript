interface B {
  add: (a: number, b: number) => number;
  a: 10;
  b: 67;
}
interface A {
  // B: B;
  add: (a: number, b: number) => number;
  x: 10;
}
function fun(args: Partial<A>) {
  console.log(args);
}

class Add implements A {
  add(a: number, b: number): number {
    console.log(this.x);
    return a + b;
  }
}

const obj = new Add();
obj.add(8, 9);
