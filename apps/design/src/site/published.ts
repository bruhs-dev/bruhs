/**
 * The version of `@bruhs/theme` that npm has. Change it after each publish. While it is behind the version in this
 * repository, Get started and the plain-text guide say so, since what they describe can't be installed yet.
 */
export const PUBLISHED = "0.3.0";

/** What to tell a reader who is about to install a version npm lacks, or nothing when npm has this one. */
export function unpublished(version: string, published: string = PUBLISHED): string | undefined {
  if (version === published) return undefined;
  return `This describes version ${version}. npm still has ${published}, which lacks most of the classes and commands here.`;
}
