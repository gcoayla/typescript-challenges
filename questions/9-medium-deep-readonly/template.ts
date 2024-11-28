export type DeepReadonly<T> = keyof T extends never ? T :
  {
    readonly [key in keyof T]: DeepReadonly<T[key]>
  }