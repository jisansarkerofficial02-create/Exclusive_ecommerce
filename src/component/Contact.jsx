"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Phone, Mail, CheckCircle2 } from "lucide-react";
import { useStore } from "@/component/StoreProvider";

/* ------------------------------------------------------------------ */
/* data                                                                */
/* ------------------------------------------------------------------ */

const CONTACT_INFO = {
  phone: "+8801611112222",
  emails: ["customer@exclusive.com", "support@exclusive.com"],
};

const EMPTY_FORM = { name: "", email: "", phone: "", message: "" };

function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = "Please enter your name";
  if (!v.email.trim()) e.email = "Please enter your email";
  else if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email = "Enter a valid email address";
  if (!v.phone.trim()) e.phone = "Please enter your phone number";
  else if (!/^\+?[0-9\s-]{7,15}$/.test(v.phone.trim()))
    e.phone = "Enter a valid phone number";
  return e;
}

/* ------------------------------------------------------------------ */
/* small UI pieces                                                     */
/* ------------------------------------------------------------------ */

const fieldBase =
  "w-full rounded bg-[#F5F5F5] px-4 text-base text-black outline-none transition placeholder:text-black/50 focus:ring-2 focus:ring-[#DB4444]/40 disabled:cursor-not-allowed disabled:opacity-60";

function FieldError({ id, message }) {
  if (!message) return null;
  return (
    <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm text-[#DB4444]">
      {message}
    </p>
  );
}

function InfoBlock({ icon: Icon, title, children }) {
  return (
    <div className="sm:flex-1 lg:flex-none">
      <div className="flex items-center gap-4">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#DB4444] text-white">
          <Icon size={20} />
        </span>
        <h2 className="text-base font-medium leading-6 text-black">{title}</h2>
      </div>
      <div className="mt-6 flex flex-col gap-4 text-sm leading-[21px] text-black">
        {children}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* page                                                                */
/* ------------------------------------------------------------------ */

export default function Contact() {
  const { saveContactMessage } = useStore();
  const [values, setValues] = useState(EMPTY_FORM);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);

  const [submitError, setSubmitError] = useState("");

  const errors = useMemo(() => validate(values), [values]);
  const showError = (key) => (touched[key] || submitted) && errors[key];

  // hide the success message after a few seconds
  useEffect(() => {
    if (!success) return;
    const t = setTimeout(() => setSuccess(false), 5000);
    return () => clearTimeout(t);
  }, [success]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    setSuccess(false);
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((t) => ({ ...t, [name]: true }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setSubmitError("");

    const firstError = Object.keys(errors)[0];
    if (firstError) {
      document.getElementById(firstError)?.focus();
      return;
    }

    setSending(true);
    try {
      saveContactMessage(values);
      setValues(EMPTY_FORM);
      setTouched({});
      setSubmitted(false);
      setSuccess(true);
    } catch (error) {
      setSubmitError(error.message);
    } finally {
      setSending(false);
    }
  };

  const inputClass = (key) =>
    `${fieldBase} h-[50px] ${showError(key) ? "ring-2 ring-[#DB4444]" : ""}`;

  return (
    <main className="mx-auto w-full max-w-[1170px] px-4 pb-16 pt-6 lg:pb-[70px]">
      {/* breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-3 text-sm">
        <Link href="/" className="text-black/50 transition hover:text-black">
          Home
        </Link>
        <span className="text-black/50">/</span>
        <span className="text-black">Contact</span>
      </nav>

      <div className="mt-12 grid grid-cols-1 gap-[30px] lg:mt-[74px] lg:grid-cols-[340px_minmax(0,1fr)]">
        {/* ---------- left: contact info ---------- */}
        <aside className="rounded bg-white px-6 py-8 shadow-[0_1px_13px_rgba(0,0,0,0.1)] sm:px-[35px] sm:py-10">
          <div className="flex flex-col sm:flex-row lg:flex-col">
            <InfoBlock icon={Phone} title="Call To Us">
              <p>We are available 24/7, 7 days a week.</p>
              <p>
                Phone:{" "}
                <a
                  href={`tel:${CONTACT_INFO.phone}`}
                  className="transition hover:text-[#DB4444]"
                >
                  {CONTACT_INFO.phone}
                </a>
              </p>
            </InfoBlock>

            {/* divider */}
            <div className="my-8 h-px w-full bg-black/40 sm:mx-8 sm:my-0 sm:h-auto sm:w-px lg:mx-0 lg:my-8 lg:h-px lg:w-full" />

            <InfoBlock icon={Mail} title="Write To US">
              <p>Fill out our form and we will contact you within 24 hours.</p>
              {CONTACT_INFO.emails.map((email) => (
                <p key={email}>
                  Email:{" "}
                  <a
                    href={`mailto:${email}`}
                    className="break-all transition hover:text-[#DB4444]"
                  >
                    {email}
                  </a>
                </p>
              ))}
            </InfoBlock>
          </div>
        </aside>

        {/* ---------- right: form ---------- */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="min-w-0 rounded bg-white px-6 py-8 shadow-[0_1px_13px_rgba(0,0,0,0.1)] sm:px-8"
        >
          {success && (
            <div
              role="status"
              className="mb-6 flex items-center gap-2 rounded bg-green-50 px-4 py-3 text-sm text-green-700"
            >
              <CheckCircle2 size={18} />
              Your message has been saved in this browser. Live delivery needs a backend.
            </div>
          )}
          {submitError && <p role="alert" className="mb-6 text-sm text-[#DB4444]">{submitError}</p>}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <input
                id="name"
                name="name"
                type="text"
                value={values.name}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Your Name *"
                autoComplete="name"
                disabled={sending}
                aria-invalid={!!showError("name")}
                aria-describedby={showError("name") ? "name-error" : undefined}
                className={inputClass("name")}
              />
              <FieldError id="name" message={showError("name")} />
            </div>

            <div>
              <input
                id="email"
                name="email"
                type="email"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Your Email *"
                autoComplete="email"
                disabled={sending}
                aria-invalid={!!showError("email")}
                aria-describedby={showError("email") ? "email-error" : undefined}
                className={inputClass("email")}
              />
              <FieldError id="email" message={showError("email")} />
            </div>

            <div>
              <input
                id="phone"
                name="phone"
                type="tel"
                value={values.phone}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Your Phone *"
                autoComplete="tel"
                disabled={sending}
                aria-invalid={!!showError("phone")}
                aria-describedby={showError("phone") ? "phone-error" : undefined}
                className={inputClass("phone")}
              />
              <FieldError id="phone" message={showError("phone")} />
            </div>
          </div>

          <textarea
            id="message"
            name="message"
            value={values.message}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Your Message"
            disabled={sending}
            className={`${fieldBase} mt-8 h-[160px] resize-none py-4 sm:h-[207px]`}
          />

          <div className="mt-8 flex justify-end">
            <button
              type="submit"
              disabled={sending}
              className="h-14 w-full rounded bg-[#DB4444] text-base font-medium text-white transition hover:bg-[#c33d3d] disabled:cursor-not-allowed disabled:opacity-60 sm:w-[215px]"
            >
              {sending ? "Sending..." : "Send Message"}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}