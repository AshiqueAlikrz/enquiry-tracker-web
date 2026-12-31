/** Reads named text fields. Anything missing, or a file, becomes "". */
export function readFields<K extends string>(formData: FormData, names: readonly K[]) {
  const entries = names.map((name) => {
    const value = formData.get(name);
    return [name, typeof value === "string" ? value : ""];
  });
  return Object.fromEntries(entries) as Record<K, string>;
}
