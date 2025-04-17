export type Concat<T extends any[], U extends any[]> = [...T,...U]


type prueba =Concat<[1, 2],[3,4]>