export type MyExclude<T, U> = T extends U ? never: T

type Card = "square" | "circle"

type SquareCard = MyExclude<Card, "circle">