export type TupleToUnion<T extends any[]> = T[number]

type tupleExample = TupleToUnion<[123, '456', true]>
