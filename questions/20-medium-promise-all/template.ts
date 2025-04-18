export declare function PromiseAll<T extends readonly any[]>(values: readonly [...T]): Promise<{
    [K in keyof T]: T[K] extends PromiseLike<infer R> ? R : T[K];
  }>;
