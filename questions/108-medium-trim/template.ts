type WhiteSpaces = ' ' | '\t' | '\n';
export type Trim<S extends string> =
    S extends `${WhiteSpaces}${infer Rest}`
        ? Trim<Rest>
        : S extends `${infer Rest}${WhiteSpaces}`
            ? Trim<Rest>
            : S
    
