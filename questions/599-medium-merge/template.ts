export type Merge<F, S> = {
  [K in keyof F | keyof S]: K extends keyof S
    ? S[K]
    : K extends keyof F
    ? F[K]
    : [never]
}

// We start with "type Merge<F, S>". We will look for keys existing in both F and S, use the value type from S and when exhausted take the remaining keys from F.
// We iterate over the union of all keys: "keyof F | keyof S". This K is a mapped type over the union of those keys.
// We conditionally check first if the key K exists in S, if so we take the value from S[K].
// Then we check if the keys of K exist in F, fi so we take the value from F[K].
// When the keys are exhauste we end up with the fallback never.
