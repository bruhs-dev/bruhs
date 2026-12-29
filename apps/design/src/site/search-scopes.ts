export const scopes = ["All", "Components", "Patterns", "Tokens", "Icons"] as const;
export type Scope = typeof scopes[number];
