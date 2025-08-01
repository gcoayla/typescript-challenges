export declare function PromiseAll<T extends any[] >(values: readonly [...T]): Promise<{ 
    -readonly[K in keyof T]: T[K] extends Promise<infer Type>
        ? Type
        : T[K]
}>;
const result = PromiseAll([1, 2, Promise.resolve(3)])

// array ---> to a readonly array (tuple) ✅
// tuple ---> array (mutable) ❌

// T=> [number]
//[...T] => [number, number, number]

//promiselike

