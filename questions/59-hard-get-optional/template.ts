export type GetOptional<T> = 
{ [Type in keyof T as {} extends Pick<T, Type> 
    ? Type
    : never
    ]: T[Type]
} 

// type example  = GetOptional<{x: number, y?:number}> //the same but not at the same time