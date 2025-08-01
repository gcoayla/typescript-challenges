export type Diff<O, O1> = 
    [Exclude<keyof O1, keyof O>] extends [never]
        ? [Exclude<keyof O, keyof O1>] extends [never]
            ? never
            : {[Key in Exclude<keyof O, keyof O1>]: O[Key] }
        : {[Key in Exclude<keyof O1, keyof O>]: O1[Key] }
