export type AppendToObject<T extends object, U extends keyof any, V> = {
  [K in keyof T | U]: K extends keyof T ? T[K] : V
}
