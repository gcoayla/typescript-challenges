export type Last<T extends any[]> 
    = T extends [...any[], infer TLast] ? TLast : never


