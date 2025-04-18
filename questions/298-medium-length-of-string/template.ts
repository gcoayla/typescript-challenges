export type LengthOfString<
  S extends string,
  T extends string[] = []
> = S extends `${infer First}${infer Rest}`
  ? LengthOfString<Rest, [...T, First]>
  : T['length']

// We start with "LengthOfString<S extends string>", we add to it a tuple called T: "T extends string[] = []".
// We will use T, that starts empty, to move all the characters from S and count each of them.
// We split the string S into a "${inferFirst}" and "${infer Rest}", which would be the first character of the string and the rest.
// Our recursion will be "LengthOfString<Rest, [...T, First]>", we add the character in "First" to the array T and continue with the next character in "Rest" until the loop finishes.
// Finally, when the string is fully consumed we return the length of the tuple T using the property "length", working even for empty S strings and returning 0.
