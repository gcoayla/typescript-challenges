export type MyReturnType<T> = T extends (...args: any[])=> infer RTypes 
    ? RTypes
    : unknown
