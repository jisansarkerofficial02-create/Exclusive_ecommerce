"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useStore } from "@/component/StoreProvider";

/* ------------------------------------------------------------------ */
/* Image path — public folder er bhitor tomar image er path boshao.    */
/* Faka ("") rakhle slot faka thakbe.                                  */
/* ------------------------------------------------------------------ */
const SIGNUP_IMAGE = "/images/signup.png";

/* ----------------------------- Icons ------------------------------ */
const GoogleIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
    <path fill="#4285F4" d="M23 12.3c0-.8-.1-1.500-.2-2.200H12v4.200h6.200a5.300 5.300 0 0 1-2.300 3.500v2.900h3.700c2.200-2 3.400-5 3.400-8.400Z" />
    <path fill="#34A853" d="M12 23.500c3.100 0 5.700-1 7.600-2.800l-3.700-2.900c-1 .7-2.300 1.100-3.900 1.100-3 0-5.500-2-6.400-4.700H1.800v3A11.500 11.500 0 0 0 12 23.500Z" />
    <path fill="#FBBC05" d="M5.600 14.200a6.900 6.900 0 0 1 0-4.400v-3H1.800a11.500 11.500 0 0 0 0 10.400l3.800-3Z" />
    <path fill="#EA4335" d="M12 5.400c1.700 0 3.200.6 4.400 1.700l3.300-3.300A11.500 11.500 0 0 0 1.800 6.800l3.800 3C6.500 7.400 9 5.400 12 5.400Z" />
  </svg>
);

/* ----------------------- Underline input field -------------------- */
function Field({ id, type = "text", placeholder, value, onChange, autoComplete, minLength }) {
  return (
    <input
      id={id}
      name={id}
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      autoComplete={autoComplete}
      minLength={minLength}
      aria-label={placeholder}
      required
      className="w-full border-0 border-b border-black/40 bg-transparent pb-2 text-base text-black placeholder:text-black/40 focus:border-black focus:outline-none"
    />
  );
}

/* ------------------------- Main Component ------------------------- */
export default function SignUpPage() {
  const router = useRouter();
  const { register, ready } = useStore();
  const [form, setForm] = useState({ name: "", identifier: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(form);
      router.push("/account");
    } catch (signupError) {
      setError(signupError.message);
    }
  };

  const handleGoogle = () => {
    setError("Google sign-up needs a configured OAuth provider. This local demo supports email or phone accounts.");
  };

  return (
    <section className="mt-10 -mb-10 grid w-full grid-cols-1 items-center lg:grid-cols-[minmax(0,805px)_1fr]">
      {/* ================= IMAGE SLOT (left) ================= */}
      <div className="relative hidden min-h-[781px] w-full overflow-hidden rounded-r bg-[#CBE4E8] lg:block">
        {SIGNUP_IMAGE && (
          <Image
            src={SIGNUP_IMAGE}
            alt="Shopping cart with a phone and shopping bags"
            fill
            priority
            sizes="(min-width: 1024px) 805px, 0px"
            className="object-cover"
          />
        )}
      </div>
      {/* ===================================================== */}

      {/* ----------------------- Form (right) ----------------------- */}
      <div className="flex justify-center px-6 pb-8 pt-16 lg:px-10">
        <div className="w-full max-w-[371px]">
          <h1 className="text-4xl font-medium tracking-[0.04em] text-black">Create an account</h1>
          <p className="mt-6 text-base text-black">Enter your details below</p>
          <p className="mt-2 text-sm text-black/60">Demo account is stored only in this browser; no server or payment account is connected.</p>
          {!ready && <p role="status" className="mt-2 text-sm text-black/60">Loading saved browser account data…</p>}

          <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-10">
            <Field
              id="name"
              placeholder="Name"
              value={form.name}
              onChange={handleChange}
              autoComplete="name"
            />
            <Field
              id="identifier"
              placeholder="Email or Phone Number"
              value={form.identifier}
              onChange={handleChange}
              autoComplete="username"
            />
            <Field
              id="password"
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              autoComplete="new-password"
              minLength={8}
            />

            {error && <p role="alert" className="-mb-6 text-sm text-[#DB4444]">{error}</p>}

            <div className="mt-2 flex flex-col gap-4">
              <button
                type="submit"
                disabled={!ready}
                className="h-14 w-full rounded bg-[#DB4444] text-base font-medium text-white transition hover:bg-[#c23a3a] disabled:cursor-not-allowed disabled:opacity-50"
              >
                Create Account
              </button>

              <button
                type="button"
                onClick={handleGoogle}
                className="flex h-14 w-full items-center justify-center gap-4 rounded border border-black/40 bg-white text-base text-black transition hover:bg-black/5"
              >
                <GoogleIcon />
                Sign up with Google
              </button>
            </div>
          </form>

          <p className="mt-8 flex items-center justify-center gap-4 text-base text-black/70">
            Already have account?
            <Link
              href="/login"
              className="border-b border-black/50 pb-0.5 font-medium text-black transition hover:border-black"
            >
              Log in
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}