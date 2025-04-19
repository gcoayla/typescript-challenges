export type DeepReadonly<T> = T extends (...args: any[]) => any ? T : // If 'T' is a function, return it as is.
    {
        readonly [P in keyof T]: T[P] extends object ? DeepReadonly<T[P]> : T[P]
    }
