"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

export type InquiryField = {
  name: string;
  label: string;
  hint?: string;
  /**
   * `check` is a single yes/no — V1 §9's "Être accompagnée dans mon choix".
   * Ticked, it sends `defaultValue` ("Oui"); unticked, nothing.
   */
  kind?: "text" | "email" | "textarea" | "file" | "choice" | "check" | "chips";
  required?: boolean;
  defaultValue?: string;
  /**
   * A numeral for fields that are a sequence rather than a list — the four
   * terms of a made-to-measure rug (report §11), which the client numbered.
   *
   * A numbered field does NOT print "(optional)". The numerals say these four
   * are the thing being asked for, and one line above the block says none of
   * them is required; repeating "(optional)" four times under a heading that
   * invites you to describe a rug makes the page's one commercial action read
   * as tentative.
   */
  no?: string;
  /**
   * `kind: "choice"` — the order panel's pickers (feedback, 25 Sept, after
   * benirugs.com): a closed row showing the current choice, opening onto the
   * options. `list` is one option per row with an optional colour swatch;
   * `grid` is two across, for sizes. `other` adds a last option that opens a
   * text box, because a made-to-measure rug can always be something the list
   * does not name.
   */
  /** `label` is what is shown when it differs from the value sent (V9: a size with its inches and feet). */
  options?: { value: string; label?: string; swatch?: string[] }[];
  layout?: "list" | "grid";
  other?: { label: string; hint: string };
  /** Shown in the closed row before anything is chosen. For `file`, the
      button's own words ("Ajouter une photo"). */
  placeholder?: string;
  /** Half the form's width from 700px — two short fields share a row. */
  half?: boolean;
};

/** Radio value that means "use the text box instead". */
const OTHER = "__other";

type InquiryFormProps = {
  fields: InquiryField[];
  /** Which of the server's fixed subjects this enquiry is sent under. */
  topic: "message" | "rug";
  instagram: string;
  /**
   * The WhatsApp number as digits, or null until the client supplies one. Held
   * as digits rather than a finished link because the handoff below has to
   * build a fresh one carrying whatever the visitor just typed.
   */
  whatsappDigits?: string | null;
  labels: {
    send: string;
    sending: string;
    sent: string;
    error: string;
    optional: string;
    viaInstagram: string;
    viaWhatsapp: string;
    /** §2 — shown when the photograph someone attached is too large to send. */
    photoTooBig: string;
    /** The file field's two states, in the page's language. */
    photoChange?: string;
    photoRemove?: string;
  };
};

type State = "idle" | "sending" | "sent" | "error";

/**
 * The enquiry form, for pieces and for Mrirt rugs.
 *
 * It posts to /api/enquiry, which hands the message to Resend. There is no
 * mailto: composing a mail in the visitor's own client asked someone who had
 * just typed their message to send it a second time from somewhere else.
 *
 * THE FORM ALWAYS RENDERS. An earlier version withheld the inputs until the
 * server could actually deliver, on the reasoning that a form which cannot send
 * is worse than none — the visitor believes they have written to someone and
 * then hears nothing. The client's call was that the page needs its form now
 * and the credentials follow, which is fair: a contact page without one reads
 * as unfinished.
 *
 * What makes that safe is the failure path. Nothing here ever claims to have
 * sent: "thank you" appears only on a 2xx from the route, and any failure —
 * including the 503 the route returns while Resend is unconfigured — keeps the
 * visitor's text on screen and HANDS IT ON. The WhatsApp link is rebuilt at that
 * moment carrying the whole message, so what they typed is not wasted; it walks
 * to a channel that works. That turns the fallback from an apology into a route,
 * and it means this page is already complete for a house that runs on WhatsApp,
 * with or without Resend.
 */
export default function InquiryForm({
  fields,
  topic,
  instagram,
  whatsappDigits,
  labels,
}: InquiryFormProps) {
  const [state, setState] = useState<State>("idle");
  const [tooBig, setTooBig] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const [photo, setPhoto] = useState<{ name: string; url: string } | null>(null);
  /** What the visitor typed, kept so a failed send can carry it onward. */
  const [written, setWritten] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  /* ?message=… (from a rug's page) opens the message already written. */
  useEffect(() => {
    const message = new URLSearchParams(window.location.search).get("message");
    const box = formRef.current?.querySelector<HTMLTextAreaElement>('textarea[name="message"]');
    if (message && box && !box.value) box.value = message;
  }, []);

  if (state === "sent") {
    return (
      <p className="lede inquiry-sent" role="status">
        {labels.sent}
      </p>
    );
  }

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);

    // Answered fields only, in the order they were asked. An empty field is
    // left out rather than sent as a blank line.
    const answered = fields
      .map((field) => {
        let value = String(data.get(field.name) ?? "").trim();
        // A choice answered with "other" sends what was typed in its box.
        if (field.kind === "choice" && value === OTHER) {
          value = String(data.get(`${field.name}${OTHER}`) ?? "").trim();
        }
        return { label: field.label, value };
      })
      .filter((field) => field.value.length > 0);

    setWritten(answered.map((f) => `${f.label}: ${f.value}`).join("\n"));
    /*
      §2 — the photograph of a piece someone is trying to find.

      Read here and sent as base64 in the same JSON body as the message, so it
      arrives as an attachment on the same email. A multipart upload would need
      its own endpoint and its own failure path; this keeps one route and one
      failure story, and 5 MB is far more than a phone photograph needs.
    */
    const file = fileRef.current?.files?.[0] ?? null;
    let photo: { filename: string; contentBase64: string } | null = null;

    if (file) {
      if (file.size > 5_000_000) {
        setTooBig(true);
        return;
      }
      setTooBig(false);
      const bytes = new Uint8Array(await file.arrayBuffer());
      let binary = "";
      // Chunked: String.fromCharCode(...bytes) blows the argument limit on
      // anything larger than a thumbnail.
      for (let i = 0; i < bytes.length; i += 8192) {
        binary += String.fromCharCode(...bytes.subarray(i, i + 8192));
      }
      photo = { filename: file.name, contentBase64: btoa(binary) };
    }

    setState("sending");

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic,
          fields: answered,
          replyTo: String(data.get("email") ?? ""),
          photo,
          // The honeypot travels with the rest; the server decides.
          company: String(data.get("company") ?? ""),
        }),
      });

      // "Sent" is only ever said on the server's word. A 503 — the route with
      // no Resend key behind it — lands here as a failure, which is the point.
      setState(response.ok ? "sent" : "error");
    } catch {
      // Offline, or the request never left. Either way the visitor needs the
      // other channels rather than a spinner.
      setState("error");
    }
  };

  /**
   * The handoff. wa.me takes the message in the query, so a send that failed
   * becomes a WhatsApp message already written rather than a dead end.
   */
  const handoff =
    whatsappDigits && written
      ? `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(written)}`
      : whatsappDigits
        ? `https://wa.me/${whatsappDigits}`
        : null;

  return (
    <form ref={formRef} className="inquiry" onSubmit={onSubmit}>
      {fields.map((field) => {
        const id = `inquiry-${field.name}`;
        const hintId = field.hint ? `${id}-hint` : undefined;

        return (
          field.kind === "chips" ? (
            <div
              key={field.name}
              role="radiogroup"
              aria-labelledby={`${id}-label`}
              className="inquiry-field inquiry-chips"
            >
              <p id={`${id}-label`} className="label inquiry-label">
                {field.label}
              </p>
              <div className="inquiry-chip-row">
                {(field.options ?? []).map((o, i) => (
                  <label key={o.value} className="inquiry-chip">
                    <input
                      type="radio"
                      name={field.name}
                      value={o.value}
                      defaultChecked={field.defaultValue ? field.defaultValue === o.value : i === 0}
                    />
                    <span className="display">{o.value}</span>
                  </label>
                ))}
              </div>
            </div>
          ) : field.kind === "choice" ? (
            <ChoiceField key={field.name} field={field} />
          ) : field.kind === "check" ? (
            <div
              key={field.name}
              className={`inquiry-field inquiry-check${field.no ? " inquiry-field-no" : ""}`}
            >
              {field.no && (
                <span className="label inquiry-no" aria-hidden="true">
                  {field.no}
                </span>
              )}
              <label className="inquiry-check-label" htmlFor={id}>
                <input
                  id={id}
                  name={field.name}
                  type="checkbox"
                  value={field.defaultValue ?? "1"}
                  className="inquiry-checkbox"
                />
                <span className="label">{field.label}</span>
              </label>
            </div>
          ) : (
          <div
            key={field.name}
            className={`inquiry-field${field.no ? " inquiry-field-no" : ""}${field.half ? " inquiry-field-half" : ""}${field.kind === "file" ? " inquiry-field-file" : ""}`}
          >
            {field.no && (
              <span className="label inquiry-no" aria-hidden="true">
                {field.no}
              </span>
            )}

            <label className="label inquiry-label" htmlFor={id}>
              {field.label}
              {!field.required && !field.no && (
                <span className="inquiry-optional"> ({labels.optional})</span>
              )}
            </label>

            {/* The hint sits ABOVE its input, not below it.

                Below, it lands under the field's own rule and immediately above
                the NEXT label, so on a form where every field carries one it
                reads as an instruction for the wrong box. A hint is what to put
                in the field; it has to come before the field. */}
            {field.hint && (
              <p id={hintId} className="inquiry-hint">
                {field.hint}
              </p>
            )}

            {field.kind === "file" ? (
              /* The system's file button speaks the browser's language
                 ("Choose file / No file chosen" on a French page). The real
                 input stays — it is what a keyboard and a screen reader use —
                 and is drawn as the site's own hairline button, with the
                 chosen photograph shown back at once. */
              <div className="inquiry-photo">
                <input
                  id={id}
                  ref={fileRef}
                  name={field.name}
                  type="file"
                  accept="image/*"
                  aria-describedby={hintId}
                  className="inquiry-file-input"
                  onChange={(e) => {
                    const f = e.currentTarget.files?.[0];
                    setTooBig(false);
                    setPhoto((prev) => {
                      if (prev) URL.revokeObjectURL(prev.url);
                      return f ? { name: f.name, url: URL.createObjectURL(f) } : null;
                    });
                  }}
                />
                {photo ? (
                  <div className="inquiry-photo-chosen">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={photo.url} alt="" className="inquiry-photo-thumb" />
                    <span className="inquiry-photo-name">{photo.name}</span>
                    <label htmlFor={id} className="link label inquiry-photo-action">
                      {labels.photoChange ?? "Change"}
                    </label>
                    <button
                      type="button"
                      className="link label inquiry-photo-action"
                      onClick={() => {
                        if (fileRef.current) fileRef.current.value = "";
                        setPhoto((prev) => {
                          if (prev) URL.revokeObjectURL(prev.url);
                          return null;
                        });
                      }}
                    >
                      {labels.photoRemove ?? "Remove"}
                    </button>
                  </div>
                ) : (
                  <label htmlFor={id} className="label inquiry-photo-add">
                    <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.1">
                      <rect x="2.5" y="4.5" width="15" height="11" />
                      <circle cx="7.5" cy="8.5" r="1.4" />
                      <path d="M3 14l4.5-4 3.5 3 2.5-2 4 3.5" />
                    </svg>
                    {field.placeholder ?? field.label}
                  </label>
                )}
              </div>
            ) : field.kind === "textarea" ? (
              <textarea
                id={id}
                name={field.name}
                rows={5}
                required={field.required}
                defaultValue={field.defaultValue}
                aria-describedby={hintId}
                className="inquiry-input"
              />
            ) : (
              <input
                id={id}
                name={field.name}
                type={field.kind === "email" ? "email" : "text"}
                required={field.required}
                defaultValue={field.defaultValue}
                // Real autofill hints: an enquiry form that will not fill in
                // from the keyboard is one people abandon on a phone.
                autoComplete={
                  field.kind === "email"
                    ? "email"
                    : field.name === "name"
                      ? "name"
                      : "off"
                }
                aria-describedby={hintId}
                className="inquiry-input"
              />
            )}

          </div>
          )
        );
      })}

      {/*
        The honeypot. Hidden from people, skipped by the keyboard, and left
        alone by autofill — but a bot that fills every input completes it, and
        the server drops the request.

        Hidden from sighted visitors ALONE would not do: a screen-reader user
        would be left filling in a field that silently discards their message.
        Hence aria-hidden and tabIndex -1 together, and CSS that moves it out of
        view rather than `display: none`, which is the first thing a bot checks.
      */}
      <div className="inquiry-trap" aria-hidden="true">
        <label htmlFor="inquiry-company">Company</label>
        <input
          id="inquiry-company"
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {tooBig && (
        <p className="inquiry-hint inquiry-toobig" role="alert">
          {labels.photoTooBig}
        </p>
      )}

      <div className="inquiry-actions">
        <button
          type="submit"
          // No `link` class: that draws the hairline rule this site uses for
          // text actions, and a rule under a filled plate is two treatments
          // fighting.
          className="label inquiry-send"
          disabled={state === "sending"}
        >
          {state === "sending" ? labels.sending : labels.send}
        </button>
      </div>

      {/* role="alert" so the failure is announced, not only drawn. The fields
          above are untouched, so nothing the visitor wrote is lost. */}
      {state === "error" && (
        <div className="inquiry-error" role="alert">
          <p className="prose">{labels.error}</p>
          <div className="inquiry-actions">
            {handoff && (
              <a
                href={handoff}
                className="link label"
                target="_blank"
                rel="noreferrer noopener"
              >
                {labels.viaWhatsapp}
              </a>
            )}
            <a
              href={instagram}
              className="link label"
              target="_blank"
              rel="noreferrer noopener"
            >
              {labels.viaInstagram}
            </a>
          </div>
        </div>
      )}
    </form>
  );
}

/**
 * One picker of the order panel. A closed row states the current choice (a
 * swatch and a name, or the placeholder); opening it shows every option.
 *
 * Real radio inputs, so it is a radio group to a keyboard and a screen reader
 * and only its drawing is ours. A labelled `role="radiogroup"` rather than
 * `<fieldset>`/`<legend>`: a legend will not sit in the numbered field's grid
 * column, and the numerals would stop lining up with the other terms. Choosing
 * closes the row, as Beni's does. Inputs inside a closed row stay in the DOM,
 * so the form still submits the choice.
 */
function ChoiceField({ field }: { field: InquiryField }) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const id = `inquiry-${field.name}`;
  const options = field.options ?? [];

  /*
   * Arriving from a rug's page ("Demander ce tapis"), the collection, colour
   * and size chosen there are in the URL under this field's name — so the form
   * opens already filled in, instead of asking for the same rug again
   * (client, 10 Oct). Only a value that is one of the options is taken.
   */
  useEffect(() => {
    const asked = new URLSearchParams(window.location.search).get(field.name);
    if (asked && options.some((o) => o.value === asked)) setValue(asked);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [field.name]);
  const chosen = options.find((o) => o.value === value);
  const isOther = value === OTHER;

  return (
    <div
      role="radiogroup"
      aria-labelledby={`${id}-label`}
      className={`inquiry-field inquiry-choice${field.no ? " inquiry-field-no" : ""}`}
    >
      {field.no && (
        <span className="label inquiry-no" aria-hidden="true">
          {field.no}
        </span>
      )}
      <p id={`${id}-label`} className="label inquiry-label">
        {field.label}
      </p>
      {field.hint && <p className="inquiry-hint">{field.hint}</p>}

      <button
        type="button"
        className="choice-current"
        aria-expanded={open}
        aria-controls={`${id}-options`}
        onClick={() => setOpen((o) => !o)}
      >
        {chosen?.swatch && <Swatch colours={chosen.swatch} />}
        <span className="label choice-current-text">
          {chosen ? (chosen.label ?? chosen.value) : isOther ? field.other?.label : field.placeholder}
        </span>
        <span className="choice-caret" aria-hidden="true" />
      </button>

      <div
        id={`${id}-options`}
        className={`choice-options choice-${field.layout ?? "list"}`}
        hidden={!open}
      >
        {options.map((option) => (
          <label key={option.value} className="choice-option">
            <input
              type="radio"
              name={field.name}
              value={option.value}
              checked={value === option.value}
              onChange={() => {
                setValue(option.value);
                setOpen(false);
              }}
            />
            {option.swatch && <Swatch colours={option.swatch} />}
            <span className="label">{option.label ?? option.value}</span>
          </label>
        ))}
        {field.other && (
          <label className="choice-option choice-option-other">
            <input
              type="radio"
              name={field.name}
              value={OTHER}
              checked={isOther}
              onChange={() => {
                setValue(OTHER);
                setOpen(false);
              }}
            />
            <span className="label">{field.other.label}</span>
          </label>
        )}
      </div>

      {field.other && (
        <div className="choice-other" hidden={!isOther}>
          <label className="inquiry-hint" htmlFor={`${id}-other`}>
            {field.other.hint}
          </label>
          <input
            id={`${id}-other`}
            name={`${field.name}${OTHER}`}
            type="text"
            autoComplete="off"
            className="inquiry-input"
          />
        </div>
      )}
    </div>
  );
}

/** The wool colours of a series, side by side — Beni's paired swatch. */
function Swatch({ colours }: { colours: string[] }) {
  return (
    <span className="choice-swatch" aria-hidden="true">
      {colours.map((c, i) => (
        <span key={i} style={{ background: c }} />
      ))}
    </span>
  );
}
