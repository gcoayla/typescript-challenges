export type MyReadonly<T> = {
    readonly [P in keyof T]: T[P]
}

type Book = {
    id: number
    title: string
}

type readonlyBook = MyReadonly<Book>

const book: readonlyBook = {
    id: 1,
    title: "My Book"
}

//book.title = "book"