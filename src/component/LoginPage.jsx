"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useStore } from "@/component/StoreProvider";

/* ------------------------------------------------------------------ */
/* Image path — public folder er bhitor tomar image er path boshao.    */
/* Faka ("") rakhle slot faka thakbe.                                  */
/* ------------------------------------------------------------------ */
const LOGIN_IMAGE = "/images/signup.png";

/* ----------------------- Underline input field -------------------- */
function Field({ id, type = "text", placeholder, value, onChange, autoComplete }) {
  return (
    <input
      id={id}
      name={id}
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      autoComplete={autoComplete}
      aria-label={placeholder}
      required
      className="w-full border-0 border-b border-black/40 bg-transparent pb-2 text-base text-black placeholder:text-black/40 focus:border-black focus:outline-none"
    />
  );
}

/* ------------------------- Main Component ------------------------- */
export default function LoginPage() {
  const router = useRouter();
  const { login, ready } = useStore();
  const [form, setForm] = useState({ identifier: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(form);
      router.push("/account");
    } catch (loginError) {
      setError(loginError.message);
    }
  };

  return (
    <section className="mt-10 -mb-10 grid w-full grid-cols-1 items-center lg:grid-cols-[minmax(0,805px)_1fr]">
      {/* ================= IMAGE SLOT (left) ================= */}
      <div className="relative hidden min-h-[781px] w-full overflow-hidden rounded-r bg-[#CBE4E8] lg:block">
        {LOGIN_IMAGE && (
          <Image
            src={LOGIN_IMAGE}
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
          <h1 className="text-4xl font-medium tracking-[0.04em] text-black">Log in to Exclusive</h1>
          <p className="mt-6 text-base text-black">Enter your details below</p>
          <p className="mt-2 text-sm text-black/60">Only accounts saved in this browser can sign in.</p>
          {!ready && <p role="status" className="mt-2 text-sm text-black/60">Loading saved browser account data…</p>}

          <form onSubmit={handleSubmit} className="mt-12 flex flex-col gap-10">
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
              autoComplete="current-password"
            />

            {error && <p role="alert" className="-mt-6 text-sm text-[#DB4444]">{error}</p>}

            <div className="mt-2 flex items-center justify-between gap-4">
              <button
                type="submit"
                disabled={!ready}
                className="h-14 rounded bg-[#DB4444] px-12 text-base font-medium text-white transition hover:bg-[#c23a3a] disabled:cursor-not-allowed disabled:opacity-50"
              >
                Log In
              </button>

              <button
                type="button"
                onClick={() => setError("Password reset requires an email service, which is not configured in this local demo.")}
                className="text-left text-base text-[#DB4444] transition hover:underline"
              >
                Forget Password?
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}