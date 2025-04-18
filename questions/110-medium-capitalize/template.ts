export type Capitalize<S extends string> = S extends `${infer FirstLetter}${infer Rest}` 
? `${Uppercase<FirstLetter>}${Rest}` 
: S;


type Capitalized = Capitalize<'hello world'> // expected to be 'Hello world'
