type IsCapitalizedLetter<T extends string> =
    T extends Uppercase<T>
        ? T extends Lowercase<T>
            ? false
            : true 
        : false;

export type KebabCase<S, IsFirst = true> = S extends `${infer First}${infer Rest}`
    ? IsFirst extends true
        ? `${Lowercase<First>}${KebabCase<Rest, false>}`
        : IsCapitalizedLetter<First> extends true
            ? `-${Lowercase<First>}${KebabCase<Rest, false>}`
            : `${First}${KebabCase<Rest, false>}`
    : S

// type KebabCaseHelper<S> = S extends `${infer First}${infer Rest}`
//     ? IsCapitalizedLetter<First> extends true
//         ? `-${Lowercase<First>}${KebabCaseHelper<Rest>}`
//         : `${First}${KebabCaseHelper<Rest>}`
//     : S

// export type KebabCase<S> = KebabCaseHelper<S> extends `-${infer Rest}`
//     ? KebabCaseHelper<S> extends '-'
//         ? S
//         : KebabCaseHelper<Rest>
//     : KebabCaseHelper<S>
