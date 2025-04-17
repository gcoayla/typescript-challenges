export type MyReadonly2<T, K extends keyof T = keyof T> = {
    readonly [P in K]: T[P]} & {[P in keyof T as P extends K ? never : P]: T[P]} extends infer R
    ? { [V in keyof R]: R[V] }
    : never

interface Todo {
  title: string
  description: string
  completed: boolean
}

type MyTodo = MyReadonly2<Todo, 'title'>

const todo: MyReadonly2<Todo, 'title' | 'description'> = {
  title: 'Hey',
  description: 'foobar',
  completed: false,
}

//todo.title = 'Hello' // Error: cannot reassign a readonly property
//todo.description = 'barFoo' // Error: cannot reassign a readonly property
todo.completed = true // OK
