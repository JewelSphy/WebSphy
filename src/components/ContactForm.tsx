"use client";

import { FormEvent, useState } from "react";
import { site } from "@/lib/site";

type Status = "idle" | "loading" | "success" | "error";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const fallbackError = `Could not send. Email ${site.email} or call ${site.phone}.`;

// Pull the form values into one object
function readFields(form: HTMLFormElement) {
  const data = new FormData(form);
  const get = (key: string) => String(data.get(key) || "").trim();
  return {
    name: get("name"),
    email: get("email"),
    company: get("company"),
    service: get("service") || "Not sure yet",
    budget: get("budget") || "Not sure yet",
    message: get("message"),
    website: get("website"), // hidden spam trap, real people leave it empty
    submittedFrom: typeof window !== "undefined" ? window.location.href : site.fullName,
  };
}

type Fields = ReturnType<typeof readFields>;

// Backup sender if Resend isn't set up on the server
async function sendWithWeb3Forms(fields: Fields) {
  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || site.web3formsAccessKey;
  const notes = [
    `NEW JEWELSPHY INQUIRY`,
    ``,
    `Name:     ${fields.name}`,
    `Email:    ${fields.email}`,
    `Company:  ${fields.company || "-"}`,
    `Service:  ${fields.service}`,
    `Budget:   ${fields.budget}`,
    ``,
    `PROJECT DETAILS`,
    fields.message,
    ``,
    `Sent from: ${fields.submittedFrom}`,
  ].join("\n");

  const res = await fetch(WEB3FORMS_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: accessKey,
      subject: `New JewelSphy inquiry: ${fields.service}`,
      from_name: "JewelSphy Website",
      replyto: fields.email,
      email: fields.email,
      name: fields.name,
      message: notes,
      botcheck: false,
    }),
  });
  const result = (await res.json().catch(() => ({}))) as { success?: boolean; message?: string };
  if (!res.ok || result.success === false) throw new Error(result.message || fallbackError);
}

// Try our own API (Resend) first, then fall back to Web3Forms
async function sendInquiry(fields: Fields) {
  const res = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(fields),
  });
  if (res.ok) return;

  const data = (await res.json().catch(() => ({}))) as { error?: string };
  if (data.error === "RESEND_NOT_CONFIGURED" || res.status === 503) {
    await sendWithWeb3Forms(fields);
    return;
  }
  throw new Error(data.error || fallbackError);
}

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = readFields(form);

    // Bot filled the trap: pretend it worked
    if (fields.website) {
      setStatus("success");
      form.reset();
      return;
    }

    setStatus("loading");
    setError("");
    try {
      await sendInquiry(fields);
      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : fallbackError);
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-xl border border-gold bg-bg-elevated p-9">
        <p className="text-2xl font-bold">Request sent.</p>
        <p className="prose-muted mt-3">Thanks! I’ll get back to you soon with next steps.</p>
        <button type="button" className="btn btn-ghost mt-6" onClick={() => setStatus("idle")}>
          Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="relative grid gap-[18px] rounded-xl border border-line bg-bg-elevated p-6 sm:grid-cols-2 md:p-9">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 opacity-0" />

      <div>
        <label className="label" htmlFor="name">Name</label>
        <input id="name" name="name" required className="input" autoComplete="name" placeholder="Your name" />
      </div>
      <div>
        <label className="label" htmlFor="email">Email</label>
        <input id="email" name="email" type="email" required className="input" autoComplete="email" placeholder="you@company.com" />
      </div>
      <div className="sm:col-span-2">
        <label className="label" htmlFor="company">
          Company or brand <span className="font-normal text-ink-dim">(optional)</span>
        </label>
        <input id="company" name="company" className="input" autoComplete="organization" placeholder="Company name" />
      </div>
      <div>
        <label className="label" htmlFor="service">What do you need?</label>
        <select id="service" name="service" className="select" defaultValue="Small business website">
          <option>Portfolio website</option>
          <option>Small business website</option>
          <option>Large business website</option>
          <option>Enterprise or custom web app</option>
          <option>Redesign</option>
          <option>Booking &amp; payments</option>
          <option>Not sure yet</option>
        </select>
      </div>
      <div>
        <label className="label" htmlFor="budget">Budget</label>
        <select id="budget" name="budget" className="select" defaultValue="Not sure yet">
          <option>Under $300</option>
          <option>$300 – $1,000</option>
          <option>$1,000 – $4,000</option>
          <option>$4,000 – $10,000</option>
          <option>$10,000+</option>
          <option>Not sure yet</option>
        </select>
      </div>
      <div className="sm:col-span-2">
        <label className="label" htmlFor="message">Project details</label>
        <textarea id="message" name="message" rows={5} required className="textarea" placeholder="What's the project, and when do you need it?" />
      </div>

      <button type="submit" className="btn btn-primary min-h-[52px] sm:col-span-2" disabled={status === "loading"}>
        {status === "loading" ? "Sending…" : "Send request"}
      </button>

      {status === "error" ? (
        <p className="text-sm text-red-300 sm:col-span-2" role="alert">{error}</p>
      ) : null}
    </form>
  );
}
