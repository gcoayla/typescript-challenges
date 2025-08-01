export type Chainable<T = {}> = {
  option<K extends string, V>(key: K extends keyof T ? never: K, value: V)
    : Chainable<T & {[NewK in K]: V}>
  get(): T
}