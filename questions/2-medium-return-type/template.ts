export type MyReturnType<T extends Function> = T extends (...props: any) => infer R ? R : never
