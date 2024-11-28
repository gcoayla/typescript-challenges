export type AnyOf<T extends readonly any[]> = T[number] extends false | 0 | '' | [] | Record<PropertyKey, never> ? false : true
