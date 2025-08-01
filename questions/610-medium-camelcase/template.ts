export type CamelCase<S> = S extends `${infer First}-${infer ToCamelCase}${infer Rest}`
    ? ToCamelCase extends Lowercase<ToCamelCase>
        ? ToCamelCase extends Capitalize<ToCamelCase>
            ? `${First}-${CamelCase<`${ToCamelCase}${Rest}`>}`
            : `${First}${Uppercase<ToCamelCase>}${CamelCase<Rest>}`
        : `${First}-${ToCamelCase}${CamelCase<Rest>}`
    : S

// type example = CamelCase<"foo--bar----baz">