// export type IsAny<T> = T extends { type: any }
//   ? true
//   : false

export type IsAny<T> = 0 extends 1 & T ? true : false
