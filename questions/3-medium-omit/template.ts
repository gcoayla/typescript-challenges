export type MyOmit<T, K> = {
  [U in keyof T as U extends K ? never : U]: T[U]   
}
