export type Pop<T extends any[]> = 
T extends [...infer StartElements, infer _LastItem]
  ? StartElements
  : never
