export type Includes<T extends readonly any[], U> 
= T extends [infer TType, ...infer RestT] 
    ? Equal<TType, U> extends true ? true : Includes<RestT, U>
    : false
    
