export type CamelCase<S> =
  S extends `${infer Head}-${infer Next}${infer Rest}`
    ? Next extends '-'
      ? `${Head}-${CamelCase<`-${Rest}`>}`
      : Next extends Uncapitalize<Next>
        ? `${Head}${Capitalize<Next>}${CamelCase<Rest>}`
        : `${Head}-${CamelCase<`${Next}${Rest}`>}`
    : S;