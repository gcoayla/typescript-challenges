export type AppendArgument<Fn, A> =
  Fn extends (...args: infer U) =>
    infer R
  ? (...args: [...rest: U, x: A]) => R
  : Fn