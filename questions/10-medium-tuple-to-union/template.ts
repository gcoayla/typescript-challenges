export type TupleToUnion<T extends readonly unknown[]> = T[number]

// So we have the generic type TupleToUnion<T>, first we extend T to a readonly array of unkown types, this ensure support as a tuple.
// To return the tuple values as unions we just access the array's index as T[number] and we will return all the valus of the array as a union.
