export type StringToUnion<T extends string> =
  T extends `${infer U}${infer L}` ? U | StringToUnion<L> : never 
