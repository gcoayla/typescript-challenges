export type AppendArgument<Fn extends Function, A> 
    = Fn extends (...args: infer Args) => infer Returns
        ? (...args: [...Args, A]) => Returns
        : never
