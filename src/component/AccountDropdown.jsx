"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

/* ----------------------------- Icons ------------------------------ */
const iconProps = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

const UserIcon = () => (
  <svg {...iconProps}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5" />
  </svg>
);
const BagIcon = () => (
  <svg {...iconProps}>
    <path d="M5 8h14l-1 12H6L5 8Z" />
    <path d="M9 8V6a3 3 0 0 1 6 0v2" />
  </svg>
);
const CancelIcon = () => (
  <svg {...iconProps}>
    <circle cx="12" cy="12" r="9" />
    <path d="m9 9 6 6M15 9l-6 6" />
  </svg>
);
const StarIcon = () => (
  <svg {...iconProps}>
    <path d="M12 2.5l2.9 6.2 6.8.8-5 4.7 1.3 6.7L12 17.5l-6 3.4 1.3-6.7-5-4.7 6.8-.8L12 2.5Z" />
  </svg>
);
const LogoutIcon = () => (
  <svg {...iconProps}>
    <path d="M9 4H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h4" />
    <path d="M16 8l4 4-4 4M20 12H9" />
  </svg>
);

/* ------------------------------ Data ------------------------------ */
const menuItems = [
  { label: "Manage My Account", href: "/account", icon: <UserIcon /> },
  { label: "My Order", href: "/account?tab=orders", icon: <BagIcon /> },
  { label: "My Cancellations", href: "/account?tab=cancellations", icon: <CancelIcon /> },
  { label: "My Reviews", href: "/account?tab=reviews", icon: <StarIcon /> },
];

/* ------------------------- Main Component ------------------------- */
/*
  Prop:
  - onLogout : Logout e click korle ja hobe (e.g. signOut())
*/
export default function AccountDropdown({ onLogout }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  // Bahire click korle ba Esc chaple bondho hobe
  useEffect(() => {
    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const handleKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  return (
    <div ref={ref} className="relative">
      {/* Account icon button */}
      <button
        type="button"
        aria-label="Account menu"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={`flex h-8 w-8 items-center justify-center rounded-full transition ${
          open ? "bg-[#DB4444] text-white" : "text-black"
        }`}
      >
        <UserIcon />
      </button>

      {/* Dropdown */}
      {open && (
        <div
          role="menu"
          className="absolute right-0 top-[calc(100%+12px)] z-50 w-[224px] rounded bg-black/60 px-5 py-4 text-white backdrop-blur-xl"
        >
          <ul className="flex flex-col gap-3">
            {menuItems.map((item) => (
              <li key={item.label} role="none">
                <Link
                  href={item.href}
                  role="menuitem"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-4 text-sm transition hover:opacity-70"
                >
                  {item.icon}
                  {item.label}
                </Link>
              </li>
            ))}
            <li role="none">
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setOpen(false);
                  onLogout?.();
                }}
                className="flex w-full items-center gap-4 text-left text-sm transition hover:opacity-70"
              >
                <LogoutIcon />
                Logout
              </button>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}