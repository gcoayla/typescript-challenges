export type AnyOf<T extends readonly any[]>
    = Exclude< T[number], 0 | false | "" | [] | Record<PropertyKey, never>> extends never
        ? false
        : true

// {} es muy amplio:
// string extends {} // true (¡un string extiende {}!)
// number extends {} // true
// { name: 'test' } extends {} // true

// // Record<PropertyKey, never> es específico:
// string extends Record<PropertyKey, never> // false
// { name: 'test' } extends Record<PropertyKey, never> // false
// {} extends Record<PropertyKey, never> // true ✅