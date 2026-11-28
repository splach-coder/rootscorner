import { Fragment } from "react";
import { CONTACT_EMAIL } from "@/lib/site";

/**
 * Text that may contain the house's contact address (feedback V8: shipping
 * questions must reach the house by a clickable email). Every occurrence of
 * CONTACT_EMAIL becomes a mailto link; the rest is plain text.
 */
export default function EmailText({ text }: { text: string }) {
  const parts = text.split(CONTACT_EMAIL);
  return parts.map((part, i) => (
    <Fragment key={i}>
      {part}
      {i < parts.length - 1 && (
        <a href={`mailto:${CONTACT_EMAIL}`} className="link">
          {CONTACT_EMAIL}
        </a>
      )}
    </Fragment>
  ));
}
