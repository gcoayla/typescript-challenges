export type Awaited<T> = T extends Promise<infer R> ? R extends Promise<any> ? Awaited<R> : R : T

type PromiseType = Awaited<Promise<string>>