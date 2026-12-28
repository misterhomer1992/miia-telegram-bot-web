/** Class list in the prototype's names: module classes are hashed, the rest stay global. */
export function cx(styles: Readonly<Record<string, string>>, names: string): string {
  return names
    .split(" ")
    .map((name) => styles[name] ?? name)
    .join(" ");
}
