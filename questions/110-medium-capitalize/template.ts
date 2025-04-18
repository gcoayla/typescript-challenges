export type MyCapitalize<
  T extends string
> = T extends `${infer First}${infer Rest}` ? `${Uppercase<First>}${Rest}` : T

// So firts of all, Capitalize<StringType> is a current TS utility type, so I will rename the type to a generic "MyCapitalize<T>" to avoid any verification issues.
// Then we will extend parameter T to a string to avoid any isses when resolving the type: MyCapitalize<T extends string>.
// Now we will extend T to a template literal adnd split the string into 2 parts.
// The first part will look for the first character in the string and match it to "infer First", and the rest will be matched to "infer Rest".
// Then conditionally we will use the utility type Uppercase to target First and leave Rest as is. If not it will keep T as is.
// This will resolve the conditional type and return the string with the first character capitalized, either changing it or leaving it as is in case it's already capitalized.
