export type GetRequired<T> 
= { [Type in keyof T as {} extends Pick<T, Type> 
    ? never
    : Type
    ]: T[Type]
} 

// type example  = GetRequired<{x: number, y?:number}>
