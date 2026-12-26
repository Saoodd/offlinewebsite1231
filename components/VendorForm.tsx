"use client";

import { useState } from "react";

const CATEGORIES = ["Food", "Drinks", "Perfume", "Fashion", "Beauty", "Other"];

type State = "idle" | "sending" | "done" | "error";

export default function VendorForm() {
  const [state, setState] = useState<State>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setState("sending");
    setMessage("");
    try {
      const res = await fetch("/api/vendor-signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error || "Something went wrong. Please try again.");
      form.reset();
      setState("done");
    } catch (err) {
      setState("error");
      setMessage(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  if (state === "done") {
    return (
      <div className="form-done" role="status">
        <p className="tagline">Thank you.</p>
        <p className="intro">We&apos;ve got your details and we&apos;ll be in touch.</p>
        <button type="button" className="label link" onClick={() => setState("idle")}>
          Sign up another brand
        </button>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate={false}>
      <Field id="brand" label="Brand name" required autoComplete="organization" />
      <Field id="name" label="Your name" required autoComplete="name" />
      <Field id="phone" label="Phone (WhatsApp)" required type="tel" autoComplete="tel" inputMode="tel" />
      <Field id="email" label="Email" required type="email" autoComplete="email" />
      <Field id="instagram" label="Instagram" placeholder="@yourbrand" />

      <label className="field" htmlFor="category">
        <span className="label">Category</span>
        <select id="category" name="category" required defaultValue="">
          <option value="" disabled>
            Choose one
          </option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </label>

      <label className="field" htmlFor="description">
        <span className="label">What you sell</span>
        <textarea id="description" name="description" rows={3} maxLength={600} />
      </label>

      {/* Left empty by people; bots fill it in. */}
      <input className="hp" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <button type="submit" className="button-solid" disabled={state === "sending"}>
        {state === "sending" ? "Sending" : "Send"}
      </button>
      {state === "error" && (
        <p className="form-error" role="alert">
          {message}
        </p>
      )}
    </form>
  );
}

function Field({
  id,
  label,
  ...rest
}: { id: string; label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="field" htmlFor={id}>
      <span className="label">{label}</span>
      <input id={id} name={id} maxLength={200} {...rest} />
    </label>
  );
}
