"use client";

import { useState, type FormEvent } from "react";

/**
 * Accessible contact / admission enquiry form.
 * Submissions currently open the visitor's mail client; wire to an API route
 * or form service when the department provides one.
 */
export function ContactForm({
  id,
  heading,
  defaultSubject = "",
}: {
  id?: string;
  heading: string;
  defaultSubject?: string;
}) {
  const [status, setStatus] = useState<string | null>(null);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const subject = String(data.get("subject") ?? "");
    const message = String(data.get("message") ?? "");
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`,
    );
    window.location.href = `mailto:aids@skpec.edu.in?subject=${encodeURIComponent(subject)}&body=${body}`;
    setStatus(
      "Your email client should now open with the enquiry pre-filled. A direct submission channel will be enabled by the department soon.",
    );
  };

  const inputCls =
    "w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm shadow-sm focus:border-electric-500";

  return (
    <form
      id={id}
      onSubmit={onSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
      aria-label={heading}
    >
      <h2 className="font-display text-xl font-semibold text-navy-900">
        {heading}
      </h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`${id ?? "form"}-name`}
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Full Name <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${id ?? "form"}-name`}
            name="name"
            type="text"
            required
            autoComplete="name"
            className={inputCls}
          />
        </div>
        <div>
          <label
            htmlFor={`${id ?? "form"}-email`}
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Email <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${id ?? "form"}-email`}
            name="email"
            type="email"
            required
            autoComplete="email"
            className={inputCls}
          />
        </div>
        <div className="sm:col-span-2">
          <label
            htmlFor={`${id ?? "form"}-subject`}
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Subject <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${id ?? "form"}-subject`}
            name="subject"
            type="text"
            required
            defaultValue={defaultSubject}
            className={inputCls}
          />
        </div>
        <div className="sm:col-span-2">
          <label
            htmlFor={`${id ?? "form"}-message`}
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Message <span aria-hidden="true">*</span>
          </label>
          <textarea
            id={`${id ?? "form"}-message`}
            name="message"
            required
            rows={5}
            className={inputCls}
          />
        </div>
      </div>
      <button
        type="submit"
        className="mt-6 w-full rounded-xl bg-gradient-to-r from-electric-500 to-neon-indigo px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-electric-500/30 transition-transform hover:scale-[1.01] sm:w-auto"
      >
        Send Enquiry
      </button>
      {status && (
        <p role="status" className="mt-4 text-sm text-slate-600">
          {status}
        </p>
      )}
    </form>
  );
}
