export type TrimLeft<S extends string> =
    S extends ` ${infer Rest}` | `\t${infer Rest}` | `\n${infer Rest}`
        ? TrimLeft<Rest>
        : S
    