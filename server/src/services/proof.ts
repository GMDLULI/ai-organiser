const clean = (s: string) => s.toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, " ").trim();

/** True only if the AI's quote really appears in the note. */
export function isProven(quote: string, note: string) {
  return clean(quote).length > 0 && clean(note).includes(clean(quote));
}
