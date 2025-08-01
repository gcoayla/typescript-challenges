import { ThrowStatement } from "../../node_modules/typescript/lib/typescript"

export type If<C extends boolean, T, F> = C extends true ? T : F
