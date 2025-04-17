export type Awaited <T> = T extends (...args: any[]) => infer R
? Awaited<R>
: T extends Promise<infer U>
? Awaited<U>
: T
