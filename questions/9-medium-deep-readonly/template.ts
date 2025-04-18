export type DeepReadonly<T> =  T extends (...args: any[]) => any ? T : 
    T extends object ? { readonly [K in keyof T]: DeepReadonly<T[K]> } : T


type X = {
  a: () => 22
  b: string
  c: {
    d: boolean
    e: {
      g: {
        h: {
          i: true
          j: 'string'
        }
        k: 'hello'
      }
    }
  }
}

type Todo =  DeepReadonly<X> 
