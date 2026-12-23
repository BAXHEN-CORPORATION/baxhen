export type Language = "pt" | "en";

// The legacy "lang" cookie was also set for inferred languages and static files.
export const preferenceCookie = "baxhen-lang";
export const languageHeader = "x-baxhen-language";

export function resolveLanguage(
  choice: unknown,
  preference: unknown,
  acceptLanguage: string | null,
): Language {
  if (isLanguage(choice)) return choice;
  return isLanguage(preference) ? preference : browserLanguage(acceptLanguage);
}

export function isLanguage(value: unknown): value is Language {
  return value === "pt" || value === "en";
}

export function browserLanguage(header: string | null): Language {
  // Consider only the top preference. A secondary pt in a French browser
  // must not change its English fallback. Preserve order for equal weights.
  let highest = 0;
  let result: Language = "en";
  for (const range of (header ?? "").split(",")) {
    const [tag, weight] = range.trim().split(/\s*;\s*q\s*=\s*/i);
    const q = weight === undefined ? 1 : Number(weight);
    if (!tag || !(q > highest && q <= 1)) continue;
    result = /^pt(?:-[a-z0-9]{1,8})*$/i.test(tag) ? "pt" : "en";
    highest = q;
  }
  return result;
}
