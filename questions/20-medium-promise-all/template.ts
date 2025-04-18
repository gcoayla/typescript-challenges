type MyAwaitedType<T> = T extends (...args: any[]) => infer R
  ? MyAwaitedType<R>
  : T extends Promise<infer U>
  ? MyAwaitedType<U>
  : T

type PromiseAll<T extends any[]> = Promise<
  {
    [K in keyof T]: MyAwaitedType<T[K]>
  }
>

export declare function PromiseAll<T extends any[]>(values: T): PromiseAll<T>
