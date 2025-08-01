export type Flatten<T extends unknown[]> = T extends [infer First, ...infer Rest]
    ? First extends unknown[]
        ? [...Flatten<First>, ...Flatten<Rest>]
        : [First, ...Flatten<Rest>]
    : [];

// type xd = Flatten<[1,2,[3]]>
// -> [FistA: 1, RestA: [2, [3]]
//      |-> [FistA: 1, Flatter<RestA: [2, [3]]>]
//          |-> [FistA: 1, FistB: 2, RestB: [[3]]]
//              |-> [FistA: 1, FistB: 2, Flatter<RestB: [[3]]>]
//                  |-> [FistA: 1, FistB: 2, FirstC: [[3]], RestC: ]
//                      |-> [FistA: 1, FistB: 2, FirstC: Flatten<[[3]]>, RestD: Flatten<>]
//                          |-> [FistA: 1, FistB: 2, FirstD: [3],       RestC: never, RestD: never]
//                              |=> [FistA: 1, FistB: 2, FirstE: 3, RestE: Flatten<>, RestC: never, RestD: never]
//                                     |=> [FistA: 1, FistB: 2, FirstE: 3]