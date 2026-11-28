"use client";

import { startTransition, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Eye,
  EyeOff,
  CheckCircle2,
  MapPin,
  CreditCard,
  RotateCcw,
  XCircle,
  Heart,
  ShoppingBag,
  Star,
} from "lucide-react";
import { useStore } from "@/component/StoreProvider";

/* ------------------------------------------------------------------ */
/* data                                                                */
/* ------------------------------------------------------------------ */

const INITIAL_PROFILE = {
  firstName: "Md",
  lastName: "Rimel",
  email: "rimel1111@gmail.com",
  address: "Kingston, 5236, United State",
};

const EMPTY_PASSWORDS = {
  currentPassword: "",
  newPassword: "",
  confirmPassword: "",
};

const NAV = [
  {
    title: "Manage My Account",
    items: [
      { id: "profile", label: "My Profile" },
      { id: "address", label: "Address Book" },
      { id: "payment", label: "My Payment Options" },
    ],
  },
  {
    title: "My Orders",
    items: [
      { id: "orders", label: "Order History" },
      { id: "returns", label: "My Returns" },
      { id: "cancellations", label: "My Cancellations" },
      { id: "reviews", label: "My Reviews" },
    ],
  },
  { title: "My Wishlist", id: "wishlist", items: [] },
];

const TAB_TITLES = {
  profile: "Edit Your Profile",
  address: "Address Book",
  payment: "My Payment Options",
  orders: "Order History",
  returns: "My Returns",
  cancellations: "My Cancellations",
  reviews: "My Reviews",
  wishlist: "My Wishlist",
};

const EMPTY_PANELS = {
  payment: {
    icon: CreditCard,
    title: "No payment options saved",
    text: "Cards you save at checkout will appear here.",
  },
  returns: {
    icon: RotateCcw,
    title: "No returns yet",
    text: "Items you return will be listed here.",
  },
  cancellations: {
    icon: XCircle,
    title: "No cancellations",
    text: "Cancelled orders will show up here.",
  },
  reviews: {
    icon: Star,
    title: "No reviews yet",
    text: "Reviews you submit for purchased products will appear here.",
  },
  wishlist: {
    icon: Heart,
    title: "Your wishlist is empty",
    text: "Save the items you love and find them here later.",
    action: { label: "Continue Shopping", href: "/" },
  },
};

// flat list used for the mobile tab pills
const MOBILE_TABS = NAV.flatMap((g) =>
  g.items.length ? g.items : [{ id: g.id, label: g.title }]
);

/* ------------------------------------------------------------------ */
/* validation                                                          */
/* ------------------------------------------------------------------ */

function validate(profile, pw) {
  const e = {};

  if (!profile.firstName.trim()) e.firstName = "First name is required";
  if (!profile.lastName.trim()) e.lastName = "Last name is required";

  if (!profile.email.trim()) e.email = "Email is required";
  else if (!/^\S+@\S+\.\S+$/.test(profile.email))
    e.email = "Enter a valid email address";

  const wantsPasswordChange =
    pw.currentPassword || pw.newPassword || pw.confirmPassword;

  if (wantsPasswordChange) {
    if (!pw.currentPassword) e.currentPassword = "Enter your current password";

    if (!pw.newPassword) e.newPassword = "Enter a new password";
    else if (pw.newPassword.length < 8)
      e.newPassword = "Password must be at least 8 characters";
    else if (pw.newPassword === pw.currentPassword)
      e.newPassword = "New password must be different from the current one";

    if (!pw.confirmPassword) e.confirmPassword = "Confirm your new password";
    else if (pw.confirmPassword !== pw.newPassword)
      e.confirmPassword = "Passwords do not match";
  }

  return e;
}

/* ------------------------------------------------------------------ */
/* small UI pieces                                                     */
/* ------------------------------------------------------------------ */

const inputBase =
  "h-[50px] w-full rounded bg-[#F5F5F5] px-4 text-base text-black/60 outline-none transition placeholder:text-black/40 focus:text-black focus:ring-2 focus:ring-[#DB4444]/40 disabled:cursor-not-allowed";

function FieldWrap({ label, id, error, children }) {
  return (
    <div className="flex flex-col">
      {label && (
        <label htmlFor={id} className="mb-2 text-base text-black">
          {label}
        </label>
      )}
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm text-[#DB4444]">
          {error}
        </p>
      )}
    </div>
  );
}

function TextInput({ id, label, error, ...props }) {
  return (
    <FieldWrap label={label} id={id} error={error}>
      <input
        id={id}
        name={id}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`${inputBase} ${error ? "ring-2 ring-[#DB4444]" : ""}`}
        {...props}
      />
    </FieldWrap>
  );
}

function PasswordInput({ id, error, ...props }) {
  const [show, setShow] = useState(false);
  return (
    <FieldWrap id={id} error={error}>
      <div className="relative">
        <input
          id={id}
          name={id}
          type={show ? "text" : "password"}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`${inputBase} pr-12 ${error ? "ring-2 ring-[#DB4444]" : ""}`}
          {...props}
        />
        <button
          type="button"
          onClick={() => setShow((s) => !s)}
          aria-label={show ? "Hide password" : "Show password"}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-black/50 transition hover:text-black"
        >
          {show ? <EyeOff size={20} /> : <Eye size={20} />}
        </button>
      </div>
    </FieldWrap>
  );
}

function EmptyState({ icon: Icon, title, text, action }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F5F5F5]">
        <Icon size={28} className="text-black/60" />
      </span>
      <h3 className="text-lg font-medium text-black">{title}</h3>
      <p className="max-w-xs text-sm text-black/60">{text}</p>
      {action && (
        <Link
          href={action.href}
          className="mt-3 flex h-12 items-center justify-center rounded bg-[#DB4444] px-8 text-base font-medium text-white transition hover:bg-[#c33d3d]"
        >
          {action.label}
        </Link>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* page                                                                */
/* ------------------------------------------------------------------ */

export default function Account() {
  const { user, orders, updateProfile, changePassword, cancelOrder } = useStore();
  const searchParams = useSearchParams();
  const requestedTab = searchParams.get("tab");
  const [activeTab, setActiveTab] = useState("profile");

  const [savedProfile, setSavedProfile] = useState(INITIAL_PROFILE);
  const [profile, setProfile] = useState(INITIAL_PROFILE);
  const [passwords, setPasswords] = useState(EMPTY_PASSWORDS);

  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [saveError, setSaveError] = useState("");

  const errors = useMemo(() => validate(profile, passwords), [profile, passwords]);
  const showError = (key) => (touched[key] || submitted) && errors[key];

  const isDirty =
    Object.keys(profile).some((k) => profile[k] !== savedProfile[k]) ||
    Object.values(passwords).some(Boolean);

  // hide the success message after a few seconds
  useEffect(() => {
    if (!success) return;
    const t = setTimeout(() => setSuccess(false), 4000);
    return () => clearTimeout(t);
  }, [success]);

  useEffect(() => {
    if (requestedTab && Object.prototype.hasOwnProperty.call(TAB_TITLES, requestedTab)) {
      startTransition(() => setActiveTab(requestedTab));
    }
  }, [requestedTab]);

  useEffect(() => {
    if (!user) return;
    const nameParts = (user.name || "").trim().split(/\s+/);
    const accountProfile = {
      firstName: user.firstName || nameParts[0] || "",
      lastName: user.lastName || nameParts.slice(1).join(" "),
      email: user.email || user.identifier || "",
      address: user.address || "",
    };
    startTransition(() => {
      setSavedProfile(accountProfile);
      setProfile(accountProfile);
    });
  }, [user]);

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfile((p) => ({ ...p, [name]: value }));
    setSuccess(false);
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswords((p) => ({ ...p, [name]: value }));
    setSuccess(false);
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((t) => ({ ...t, [name]: true }));
  };

  const resetForm = () => {
    setProfile(savedProfile);
    setPasswords(EMPTY_PASSWORDS);
    setTouched({});
    setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setSaveError("");

    const firstError = Object.keys(errors)[0];
    if (firstError) {
      document.getElementById(firstError)?.focus();
      return;
    }

    const save = async () => {
      setSaving(true);
      try {
        if (Object.values(passwords).some(Boolean)) {
          await changePassword({
            currentPassword: passwords.currentPassword,
            newPassword: passwords.newPassword,
          });
        }
        updateProfile(profile);
      setSavedProfile(profile);
      setPasswords(EMPTY_PASSWORDS);
      setTouched({});
      setSubmitted(false);
      setSuccess(true);
      } catch (error) {
        setSaveError(error.message);
      } finally {
        setSaving(false);
      }
    };
    save();
  };

  const fullName = `${savedProfile.firstName} ${savedProfile.lastName}`.trim();
  const emptyPanel = EMPTY_PANELS[activeTab];

  if (!user) {
    return (
      <main className="mx-auto w-full max-w-[1170px] px-4 py-16 text-center">
        <h1 className="text-2xl font-semibold">Sign in to manage your account</h1>
        <p className="mt-3 text-black/60">Your profile and order history are saved to this browser account.</p>
        <div className="mt-6 flex justify-center gap-4">
          <Link href="/login" className="rounded bg-[#DB4444] px-6 py-3 font-medium text-white">Log in</Link>
          <Link href="/signup" className="rounded border border-black/30 px-6 py-3 font-medium">Create account</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-[1170px] px-4 pb-10 pt-10 lg:pb-[70px] lg:pt-20">
      {/* breadcrumb + welcome */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
        <nav aria-label="Breadcrumb" className="flex items-center gap-3">
          <Link href="/" className="text-black/50 transition hover:text-black">
            Home
          </Link>
          <span className="text-black/50">/</span>
          <span className="text-black">My Account</span>
        </nav>
        <p className="text-black">
          Welcome! <span className="text-[#DB4444]">{fullName}</span>
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:mt-20 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-20">
        {/* ---------- sidebar (desktop) ---------- */}
        <aside className="hidden lg:block">
          <nav aria-label="Account" className="flex flex-col gap-6">
            {NAV.map((group) => (
              <div key={group.title}>
                {group.id ? (
                  <button
                    type="button"
                    onClick={() => setActiveTab(group.id)}
                    className={`text-left text-base font-medium transition ${
                      activeTab === group.id ? "text-[#DB4444]" : "text-black hover:text-[#DB4444]"
                    }`}
                  >
                    {group.title}
                  </button>
                ) : (
                  <p className="text-base font-medium text-black">{group.title}</p>
                )}

                {group.items.length > 0 && (
                  <ul className="mt-4 flex flex-col gap-2 pl-8">
                    {group.items.map((item) => (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => setActiveTab(item.id)}
                          aria-current={activeTab === item.id ? "page" : undefined}
                          className={`text-left text-base transition ${
                            activeTab === item.id
                              ? "text-[#DB4444]"
                              : "text-black/50 hover:text-black"
                          }`}
                        >
                          {item.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </nav>
        </aside>

        {/* ---------- tabs (mobile / tablet) ---------- */}
        <nav
          aria-label="Account"
          className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:hidden"
        >
          {MOBILE_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm transition ${
                activeTab === tab.id
                  ? "border-[#DB4444] bg-[#DB4444] text-white"
                  : "border-black/20 bg-white text-black/70 hover:border-black/40"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        {/* ---------- content card ---------- */}
        <section className="min-w-0 rounded bg-white px-5 py-8 shadow-[0_1px_13px_rgba(0,0,0,0.1)] sm:px-10 lg:px-[80px] lg:py-10">
          <h1 className="text-xl font-medium leading-7 text-[#DB4444]">
            {TAB_TITLES[activeTab]}
          </h1>

          {/* profile form */}
          {activeTab === "profile" && (
            <form onSubmit={handleSubmit} noValidate className="mt-6">
              {success && (
                <div
                  role="status"
                  className="mb-6 flex items-center gap-2 rounded bg-green-50 px-4 py-3 text-sm text-green-700"
                >
                  <CheckCircle2 size={18} />
                  Your profile has been updated successfully.
                </div>
              )}
              {saveError && <p role="alert" className="mb-6 text-sm text-[#DB4444]">{saveError}</p>}

              <div className="grid grid-cols-1 gap-x-[50px] gap-y-6 sm:grid-cols-2">
                <TextInput
                  id="firstName"
                  label="First Name"
                  value={profile.firstName}
                  onChange={handleProfileChange}
                  onBlur={handleBlur}
                  placeholder="First name"
                  autoComplete="given-name"
                  error={showError("firstName")}
                />
                <TextInput
                  id="lastName"
                  label="Last Name"
                  value={profile.lastName}
                  onChange={handleProfileChange}
                  onBlur={handleBlur}
                  placeholder="Last name"
                  autoComplete="family-name"
                  error={showError("lastName")}
                />
                <TextInput
                  id="email"
                  label="Email"
                  type="email"
                  value={profile.email}
                  onChange={handleProfileChange}
                  onBlur={handleBlur}
                  placeholder="Email address"
                  autoComplete="email"
                  error={showError("email")}
                />
                <TextInput
                  id="address"
                  label="Address"
                  value={profile.address}
                  onChange={handleProfileChange}
                  onBlur={handleBlur}
                  placeholder="Your address"
                  autoComplete="street-address"
                  error={showError("address")}
                />
              </div>

              {/* password change */}
              <div className="mt-6 flex flex-col gap-4">
                <span className="text-base text-black">Password Changes</span>
                <PasswordInput
                  id="currentPassword"
                  value={passwords.currentPassword}
                  onChange={handlePasswordChange}
                  onBlur={handleBlur}
                  placeholder="Current Password"
                  autoComplete="current-password"
                  error={showError("currentPassword")}
                />
                <PasswordInput
                  id="newPassword"
                  value={passwords.newPassword}
                  onChange={handlePasswordChange}
                  onBlur={handleBlur}
                  placeholder="New Password"
                  autoComplete="new-password"
                  error={showError("newPassword")}
                />
                <PasswordInput
                  id="confirmPassword"
                  value={passwords.confirmPassword}
                  onChange={handlePasswordChange}
                  onBlur={handleBlur}
                  placeholder="Confirm New Password"
                  autoComplete="new-password"
                  error={showError("confirmPassword")}
                />
              </div>

              {/* actions */}
              <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-end sm:gap-8">
                <button
                  type="button"
                  onClick={resetForm}
                  disabled={saving || !isDirty}
                  className="h-14 px-4 text-base text-black transition hover:text-[#DB4444] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:text-black"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving || !isDirty}
                  className="h-14 w-full rounded bg-[#DB4444] text-base font-medium text-white transition hover:bg-[#c33d3d] disabled:cursor-not-allowed disabled:opacity-50 sm:w-[214px]"
                >
                  {saving ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          )}

          {/* address book */}
          {activeTab === "address" && (
            <div className="mt-6">
              <div className="flex flex-col gap-4 rounded border border-black/20 p-5 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F5F5F5]">
                    <MapPin size={20} className="text-black/70" />
                  </span>
                  <div>
                    <p className="text-base font-medium text-black">{fullName}</p>
                    <p className="mt-1 text-sm text-black/60">
                      {savedProfile.address || "No address added yet"}
                    </p>
                    <p className="mt-1 text-sm text-black/60">{savedProfile.email}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab("profile")}
                  className="h-10 rounded border border-[#DB4444] px-6 text-sm font-medium text-[#DB4444] transition hover:bg-[#DB4444] hover:text-white"
                >
                  Edit
                </button>
              </div>
            </div>
          )}

          {/* empty states */}
          {activeTab === "orders" && orders.length > 0 && (
            <ul className="mt-6 flex flex-col gap-4">
              {orders.map((order) => (
                <li key={order.id} className="rounded border border-black/15 p-4">
                  <div className="flex flex-wrap justify-between gap-2">
                    <span className="font-medium">{order.id}</span>
                    <span className="text-sm text-black/60">{new Date(order.createdAt).toLocaleDateString()}</span>
                  </div>
                  <p className="mt-2 text-sm text-black/70">{order.items.length} item(s) · ${order.total.toFixed(2)}</p>
                  <p className="mt-1 text-sm capitalize text-black/60">Status: {order.status}</p>
                  <p className="mt-1 text-xs text-black/50">Demo order; payment was not processed.</p>
                  {order.status !== "cancelled" && (
                    <button type="button" onClick={() => cancelOrder(order.id)} className="mt-3 text-sm text-[#DB4444] underline">
                      Cancel order
                    </button>
                  )}
                </li>
              ))}
            </ul>
          )}
          {activeTab === "orders" && orders.length === 0 && (
            <EmptyState icon={ShoppingBag} title="No orders yet" text="Orders you place from checkout will appear here." />
          )}
          {activeTab === "cancellations" && orders.some((order) => order.status === "cancelled") && (
            <ul className="mt-6 flex flex-col gap-4">
              {orders.filter((order) => order.status === "cancelled").map((order) => (
                <li key={order.id} className="rounded border border-black/15 p-4">
                  <p className="font-medium">{order.id}</p>
                  <p className="mt-2 text-sm text-black/70">${order.total.toFixed(2)} · Cancelled</p>
                </li>
              ))}
            </ul>
          )}
          {activeTab === "cancellations" && !orders.some((order) => order.status === "cancelled") && (
            <EmptyState {...EMPTY_PANELS.cancellations} />
          )}
          {emptyPanel && activeTab !== "cancellations" && <EmptyState {...emptyPanel} />}
        </section>
      </div>
    </main>
  );
}