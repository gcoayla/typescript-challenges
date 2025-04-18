export type AnyOf<T extends readonly any[]> = 
  T extends [infer First, ...infer Rest extends any[]]
    ? First extends false | 0 | '' | [] | { [key: string]: never } | null | undefined
      ? AnyOf<Rest>
      : true
    : false;
