export const escape = (value: string) => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
// Select values become class and type names. Keep only letters and hyphens.
export const slug = (value: string) => value.toLowerCase().replace(/[^a-z]+/g, "-");
