export type KebabCase<S, First extends boolean = true> =
  S extends `${infer Head}${infer Tail}`
    ? Head extends Lowercase<Head>
      ? `${Head}${KebabCase<Tail, false>}`
      : First extends true
        ? `${Lowercase<Head>}${KebabCase<Tail, false>}`
        : `-${Lowercase<Head>}${KebabCase<Tail, false>}`
    : S;
