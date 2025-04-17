export type MyReadonly2<T, K extends keyof T = keyof T> = Omit<T, K> &
  Readonly<Pick<T, K>>

// First we start with MyReadonly2<T,K>, we extend K to the keys present in T and in case K is not provided we default it to the keys of T.
// Then we create an intersection, first with an Omit that excludes all keys of T from K in one mutable part.
// In the other part we define it as readonly to avoid mutations and pick specifically the keys from K from T.
// This intersection returns specifically the keys from T as readonly in case K is not provided, and in case K is provided it will return just the keys of K that are present in T.
