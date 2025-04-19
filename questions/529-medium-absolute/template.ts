export type Absolute<T extends number | string | bigint> =
    `${T}` extends `${infer R}`
    ? R extends `-${infer S}`
    ? S
    : R
    : never;