export type TupleToUnion<T extends any[]> = T[number]


type Arr = ['1', '2', '3']

type a = TupleToUnion<Arr> // expected to be '1' | '2' | '3'
