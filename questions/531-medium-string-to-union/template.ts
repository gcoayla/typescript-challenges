export type StringToUnion<T extends string> = 
    T extends `${infer First}${infer _Rest}`
        ? First | StringToUnion<_Rest>
        : never

// type hello = StringToUnion<"hello">
// type hello2 = 'h' | 'e' | 'l' | 'l' | 'o' //'h' | 'e' | 'l' | 'o'