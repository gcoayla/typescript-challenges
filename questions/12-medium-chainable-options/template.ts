type Chainable<T extends {} = {}> = {
  option<K extends string, P>(key: K, value: P): Chainable<T & { [key in K]: P }>
  get(): T
}

