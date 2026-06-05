interface todo {
  title: string;
  description: string;
}

function updatedTodo(todo: todo, updatedTodo: { id: 1; name: "another Wash" }) {
  console.log({ ...todo, ...updatedTodo });
}

const todo1 = {
  title: "organize desk",
  description: "clear clutter",
};

const todo2 = updatedTodo(todo1, {
  description: "throw out trash",
// });
// let x: any = 10;
// x.toUpperCase(); // ❌ runtime crash

let x: unknown;

x.toUpperCase();   // ❌ error