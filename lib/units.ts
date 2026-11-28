/**
 * Centimetres to inches and feet (feedback V9, 26 Nov: "afficher les mesures
 * en centimètres et en pouces, avec les dimensions en pieds pour les tailles
 * américaines").
 *
 * The house's centimetres are never changed: the conversion is only added
 * beside them. 1 in = 2.54 cm exactly; inches are rounded to the nearest
 * whole inch (a tenth under 10 in), feet are written the American way, 5'3".
 */
type Lang = "fr" | "en";

const inches = (cm: number) => cm / 2.54;

function fmtIn(cm: number, locale: Lang): string {
  const v = inches(cm);
  const n = v >= 10 ? Math.round(v) : Math.round(v * 10) / 10;
  return locale === "fr" ? String(n).replace(".", ",") : String(n);
}

function fmtFt(cm: number): string {
  const total = Math.round(inches(cm));
  const ft = Math.floor(total / 12);
  const rest = total % 12;
  return rest ? `${ft}′${rest}″` : `${ft}′`;
}

const unitIn = (locale: Lang) => (locale === "fr" ? "po" : "in");
const num = (s: string) => parseFloat(s.trim().replace(",", "."));

/** A run of centimetre figures, "40 cm" or "60 × 90 cm" (any space, incl. NBSP). */
const CM_RUN = /(\d+(?:[.,]\d+)?(?:\s*×\s*\d+(?:[.,]\d+)?)*)\s*cm\b/g;

/** "Hauteur : 40 cm" → "Hauteur : 40 cm (16 po)". Text without cm is returned as is. */
export function withInches(value: string, locale: Lang): string {
  return value.replace(CM_RUN, (whole, run: string) => {
    const nums = run.split("×").map(num);
    if (nums.some((n) => !Number.isFinite(n) || n <= 0)) return whole;
    return `${whole} (${nums.map((n) => fmtIn(n, locale)).join(" × ")} ${unitIn(locale)})`;
  });
}

/** A rug size: "160 × 230 cm" → "160 × 230 cm · 63 × 91 in · 5′3″ × 7′7″". */
export function rugSizeLabel(size: string, locale: Lang): string {
  const m = size.trim().match(/^(\d+(?:[.,]\d+)?)\s*×\s*(\d+(?:[.,]\d+)?)\s*cm$/);
  if (!m) return size;
  const a = num(m[1]);
  const b = num(m[2]);
  return `${size} · ${fmtIn(a, locale)} × ${fmtIn(b, locale)} ${unitIn(locale)} · ${fmtFt(a)} × ${fmtFt(b)}`;
}
