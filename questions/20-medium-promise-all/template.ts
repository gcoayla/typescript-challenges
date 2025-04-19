export declare function PromiseAll<T extends unknown[]>(
    values: readonly [...T],
): Promise<{ [P in keyof T]: T[P] extends Promise<infer R> ? R : T[P] }>;

// You should change the target library to 'esnext' in your tsconfig.json file to use 'Promise.all'.
// You can do this by adding the following line to your tsconfig.json file:
// "target": "ESNext",