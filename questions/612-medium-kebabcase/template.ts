export type KebabCase<S> =
  S extends `${infer R}${infer U}`
  ? U extends Uncapitalize<U>
  ? `${Uncapitalize<R>}${KebabCase<U>}`
  : `${Uncapitalize<R>}-${KebabCase<U>}`
  : S
