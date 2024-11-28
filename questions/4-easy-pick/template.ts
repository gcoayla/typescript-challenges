
// Also can add '= keyof T' in front of 'K extends keyof T' to get all values
// from T as default value, in case there is no keys provided 

export type MyPick<T, K extends keyof T> = {
  [key in K]: T[key]
}
