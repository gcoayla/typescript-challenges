export type AppendToObject<T, U extends PropertyKey, V> = T extends object
    ? T extends Function
        ? never
        : {[Key in keyof T | U]: Key extends keyof T ? T[Key] : V}
    : T;

// type example = AppendToObject<{a: number}, "papeto", number | "estrin">
