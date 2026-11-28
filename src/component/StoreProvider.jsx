"use client";

import { createContext, startTransition, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const STORAGE_KEY = "exclusive-store-v1";
const StoreContext = createContext(null);

const EMPTY_STORE = {
  cart: [],
  wishlist: [],
  user: null,
  accounts: [],
  orders: [],
  subscribers: [],
  messages: [],
  coupon: null,
  language: "English",
};

export function getProductKey(product) {
  return String(
    product.key ||
      product.slug ||
      product.image ||
      product.images?.[0] ||
      `${product.name}-${product.price}`
  );
}

function getImage(product) {
  return product.image || product.images?.[0] || "";
}

function bytesToHex(bytes) {
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function hashPassword(password, salt) {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"]
  );
  const result = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt, iterations: 120000, hash: "SHA-256" },
    key,
    256
  );
  return bytesToHex(new Uint8Array(result));
}

function normalizeStore(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new Error("Saved store data has an invalid format.");
  }

  return {
    ...EMPTY_STORE,
    ...value,
    cart: Array.isArray(value.cart) ? value.cart : [],
    wishlist: Array.isArray(value.wishlist) ? value.wishlist : [],
    accounts: Array.isArray(value.accounts) ? value.accounts : [],
    orders: Array.isArray(value.orders) ? value.orders : [],
    subscribers: Array.isArray(value.subscribers) ? value.subscribers : [],
    messages: Array.isArray(value.messages) ? value.messages : [],
    user: value.user && typeof value.user === "object" ? value.user : null,
    coupon: value.coupon && typeof value.coupon === "object" ? value.coupon : null,
  };
}

export function useStore() {
  const store = useContext(StoreContext);
  if (!store) {
    throw new Error("useStore must be used inside StoreProvider.");
  }
  return store;
}

export default function StoreProvider({ children }) {
  const [data, setData] = useState(EMPTY_STORE);
  const [ready, setReady] = useState(false);
  const [notice, setNotice] = useState("");
  const [storageError, setStorageError] = useState("");
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const noticeTimer = useRef(null);

  const notify = useCallback((message) => {
    setNotice(message);
    clearTimeout(noticeTimer.current);
    noticeTimer.current = setTimeout(() => setNotice(""), 2800);
  }, []);

  const persistAuthentication = useCallback((nextData) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextData));
    } catch (error) {
      console.error("Could not save account changes:", error);
      setStorageError("Your browser could not save account changes. Check its storage settings.");
      throw new Error("Your account could not be saved in this browser.");
    }
    setData(nextData);
  }, []);

  useEffect(() => {
    let restoredData = EMPTY_STORE;
    let loadError = "";
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) restoredData = normalizeStore(JSON.parse(saved));
    } catch (error) {
      console.error("Could not load saved store data:", error);
      loadError = "Saved browser data could not be loaded. Some saved items may be unavailable.";
    }

    startTransition(() => {
      setData(restoredData);
      if (loadError) setStorageError(loadError);
      setReady(true);
    });

    return () => clearTimeout(noticeTimer.current);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
      console.error("Could not save store data:", error);
      startTransition(() =>
        setStorageError("Your browser could not save changes. Check its storage settings.")
      );
    }
  }, [data, ready]);

  const addToCart = useCallback(
    (product, quantity = 1, options = {}) => {
      if (!product?.name || !Number.isFinite(Number(product.price))) {
        notify("This product cannot be added to your cart.");
        return;
      }

      const variantKey = [options.color, options.size].filter(Boolean).join("-");
      const key = `${getProductKey(product)}${variantKey ? `:${variantKey}` : ""}`;
      const item = {
        ...product,
        key,
        image: getImage(product),
        qty: Math.max(1, Math.min(99, Math.floor(quantity))),
        options,
      };

      setData((current) => {
        const existing = current.cart.find((entry) => entry.key === key);
        return {
          ...current,
          cart: existing
            ? current.cart.map((entry) =>
                entry.key === key
                  ? { ...entry, qty: Math.min(99, entry.qty + item.qty) }
                  : entry
              )
            : [...current.cart, item],
        };
      });
      notify(`${product.name} added to cart.`);
    },
    [notify]
  );

  const removeFromCart = useCallback((key) => {
    setData((current) => ({ ...current, cart: current.cart.filter((item) => item.key !== key) }));
  }, []);

  const updateCartQuantity = useCallback((key, quantity) => {
    const nextQuantity = Math.max(1, Math.min(99, Math.floor(Number(quantity) || 1)));
    setData((current) => ({
      ...current,
      cart: current.cart.map((item) => (item.key === key ? { ...item, qty: nextQuantity } : item)),
    }));
  }, []);

  const toggleWishlist = useCallback(
    (product) => {
      if (!product?.name) {
        notify("This product cannot be saved to your wishlist.");
        return;
      }
      const key = getProductKey(product);
      const alreadySaved = data.wishlist.some((item) => item.key === key);
      setData((current) => {
        const exists = current.wishlist.some((item) => item.key === key);
        return {
          ...current,
          wishlist: exists
            ? current.wishlist.filter((item) => item.key !== key)
            : [...current.wishlist, { ...product, key, image: getImage(product) }],
        };
      });
      notify(
        alreadySaved
          ? `${product.name} removed from wishlist.`
          : `${product.name} added to wishlist.`
      );
    },
    [data.wishlist, notify]
  );

  const removeFromWishlist = useCallback((key) => {
    setData((current) => ({
      ...current,
      wishlist: current.wishlist.filter((item) => item.key !== key),
    }));
  }, []);

  const moveWishlistToCart = useCallback(() => {
    setData((current) => {
      const cart = [...current.cart];
      current.wishlist.forEach((product) => {
        const index = cart.findIndex((item) => item.key === product.key);
        if (index >= 0) cart[index] = { ...cart[index], qty: Math.min(99, cart[index].qty + 1) };
        else cart.push({ ...product, qty: 1 });
      });
      return { ...current, cart, wishlist: [] };
    });
    notify("Wishlist items moved to your cart.");
  }, [notify]);

  const applyCoupon = useCallback(
    (code) => {
      const normalizedCode = code.trim().toUpperCase();
      if (!normalizedCode) {
        notify("Enter a coupon code first.");
        return false;
      }
      if (!["SAVE10", "EXCLUSIVE10"].includes(normalizedCode)) {
        notify("That coupon code is not valid. Try SAVE10.");
        return false;
      }
      if (data.cart.length === 0) {
        notify("Add a product to your cart before applying a coupon.");
        return false;
      }
      setData((current) => ({ ...current, coupon: { code: normalizedCode, percent: 10 } }));
      notify("10% coupon applied.");
      return true;
    },
    [data.cart.length, notify]
  );

  const cancelOrder = useCallback(
    (orderId) => {
      const order = data.orders.find((entry) => entry.id === orderId);
      if (!order || order.status === "cancelled") {
        notify("This order cannot be cancelled.");
        return;
      }
      setData((current) => ({
        ...current,
        orders: current.orders.map((entry) =>
          entry.id === orderId ? { ...entry, status: "cancelled" } : entry
        ),
      }));
      notify(`${orderId} cancelled in this browser demo.`);
    },
    [data.orders, notify]
  );

  const clearCoupon = useCallback(() => {
    setData((current) => ({ ...current, coupon: null }));
  }, []);

  const register = useCallback(
    async ({ name, identifier, password }) => {
      if (!ready) throw new Error("Please wait for saved account data to load.");
      const normalizedIdentifier = identifier.trim().toLowerCase();
      const validEmail = /^\S+@\S+\.\S+$/.test(normalizedIdentifier);
      const validPhone = /^\+?[0-9\s()-]{7,20}$/.test(normalizedIdentifier);
      if (!name.trim() || (!validEmail && !validPhone) || password.length < 8) {
        throw new Error("Enter your name, email or phone, and a password of at least 8 characters.");
      }
      if (data.accounts.some((account) => account.identifier === normalizedIdentifier)) {
        throw new Error("An account with that email or phone already exists. Please log in.");
      }

      const salt = crypto.getRandomValues(new Uint8Array(16));
      const saltHex = bytesToHex(salt);
      const passwordHash = await hashPassword(password, salt);
      const account = {
        identifier: normalizedIdentifier,
        name: name.trim(),
        salt: saltHex,
        passwordHash,
        profile: { firstName: name.trim(), lastName: "", email: normalizedIdentifier, address: "" },
      };
      persistAuthentication({
        ...data,
        accounts: [...data.accounts, account],
        user: { ...account.profile, identifier: normalizedIdentifier },
      });
      notify("Account created. You are now signed in.");
    },
    [data, notify, persistAuthentication, ready]
  );

  const login = useCallback(
    async ({ identifier, password }) => {
      if (!ready) throw new Error("Please wait for saved account data to load.");
      const normalizedIdentifier = identifier.trim().toLowerCase();
      if (!normalizedIdentifier || !password) throw new Error("Enter your email or phone and password.");
      const account = data.accounts.find((entry) => entry.identifier === normalizedIdentifier);
      if (!account) throw new Error("No saved account matches that email or phone.");

      const passwordHash = await hashPassword(password, new Uint8Array(
        account.salt.match(/.{2}/g).map((byte) => parseInt(byte, 16))
      ));
      if (passwordHash !== account.passwordHash) throw new Error("The password is incorrect.");

      persistAuthentication({
        ...data,
        user: { ...account.profile, identifier: account.identifier },
      });
      notify("You are now signed in.");
    },
    [data, notify, persistAuthentication, ready]
  );

  const changePassword = useCallback(
    async ({ currentPassword, newPassword }) => {
      if (!data.user) throw new Error("Please sign in before changing your password.");
      const account = data.accounts.find((entry) => entry.identifier === data.user.identifier);
      if (!account) throw new Error("The saved account could not be found.");

      const currentHash = await hashPassword(
        currentPassword,
        new Uint8Array(account.salt.match(/.{2}/g).map((byte) => parseInt(byte, 16)))
      );
      if (currentHash !== account.passwordHash) throw new Error("Current password is incorrect.");
      if (newPassword.length < 8) throw new Error("New password must be at least 8 characters.");
      if (newPassword === currentPassword) throw new Error("Choose a different new password.");

      const salt = crypto.getRandomValues(new Uint8Array(16));
      const saltHex = bytesToHex(salt);
      const passwordHash = await hashPassword(newPassword, salt);
      setData((current) => ({
        ...current,
        accounts: current.accounts.map((entry) =>
          entry.identifier === data.user.identifier
            ? { ...entry, salt: saltHex, passwordHash }
            : entry
        ),
      }));
      notify("Password updated for this browser account.");
    },
    [data.accounts, data.user, notify]
  );

  const logout = useCallback(() => {
    setData((current) => ({ ...current, user: null }));
    notify("You have been signed out.");
  }, [notify]);

  const updateProfile = useCallback((profile) => {
    setData((current) => {
      const user = { ...current.user, ...profile };
      const accounts = current.accounts.map((account) =>
        account.identifier === current.user?.identifier ? { ...account, profile: user } : account
      );
      return { ...current, user, accounts };
    });
  }, []);

  const placeOrder = useCallback(
    (order) => {
      if (data.cart.length === 0) {
        notify("Your cart is empty.");
        return false;
      }
      const placedOrder = {
        ...order,
        id: `EX-${Date.now()}`,
        createdAt: new Date().toISOString(),
        status: "processing",
      };
      setData((current) => ({
        ...current,
        orders: [placedOrder, ...current.orders],
        cart: [],
        coupon: null,
      }));
      notify("Order placed successfully.");
      return placedOrder;
    },
    [data.cart.length, notify]
  );

  const saveSubscriber = useCallback(
    (email) => {
      const normalizedEmail = email.trim().toLowerCase();
      if (!/^\S+@\S+\.\S+$/.test(normalizedEmail)) throw new Error("Enter a valid email address.");
      if (data.subscribers.includes(normalizedEmail)) throw new Error("That email is already subscribed.");
      setData((current) => ({ ...current, subscribers: [...current.subscribers, normalizedEmail] }));
      notify("Thanks for subscribing.");
    },
    [data.subscribers, notify]
  );

  const saveContactMessage = useCallback(
    (message) => {
      setData((current) => ({
        ...current,
        messages: [{ ...message, createdAt: new Date().toISOString() }, ...current.messages],
      }));
      notify("Your message was saved in this browser.");
    },
    [notify]
  );

  const setLanguage = useCallback((language) => {
    if (!["English", "বাংলা"].includes(language)) {
      notify("That language is not available.");
      return;
    }
    setData((current) => ({ ...current, language }));
    notify(language === "বাংলা" ? "বাংলা selected. Full translation is not configured in this demo." : "English selected.");
  }, [notify]);

  const value = useMemo(
    () => ({
      ...data,
      ready,
      notice,
      storageError,
      notify,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      toggleWishlist,
      removeFromWishlist,
      moveWishlistToCart,
      applyCoupon,
      clearCoupon,
      register,
      login,
      changePassword,
      logout,
      updateProfile,
      placeOrder,
      cancelOrder,
      saveSubscriber,
      saveContactMessage,
      setLanguage,
      openQuickView: setQuickViewProduct,
    }),
    [
      data,
      ready,
      notice,
      storageError,
      notify,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      toggleWishlist,
      removeFromWishlist,
      moveWishlistToCart,
      applyCoupon,
      clearCoupon,
      register,
      login,
      changePassword,
      logout,
      updateProfile,
      placeOrder,
      cancelOrder,
      saveSubscriber,
      saveContactMessage,
      setLanguage,
    ]
  );

  return (
    <StoreContext.Provider value={value}>
      {children}
      {storageError && (
        <p role="alert" className="fixed bottom-4 left-4 z-[100] max-w-[90vw] rounded bg-red-700 px-4 py-3 text-sm text-white shadow-lg">
          {storageError}
        </p>
      )}
      {notice && (
        <p role="status" aria-live="polite" className="fixed bottom-6 left-1/2 z-[100] max-w-[90vw] -translate-x-1/2 rounded bg-black px-5 py-3 text-sm text-white shadow-lg">
          {notice}
        </p>
      )}
      {quickViewProduct && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/50 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setQuickViewProduct(null);
          }}
        >
          <section role="dialog" aria-modal="true" aria-labelledby="quick-view-title" className="relative w-full max-w-lg rounded bg-white p-6 shadow-xl">
            <button type="button" aria-label="Close quick view" onClick={() => setQuickViewProduct(null)} className="absolute right-4 top-4 text-2xl leading-none text-black/60 hover:text-black">
              &times;
            </button>
            <div className="grid gap-6 sm:grid-cols-[160px_1fr] sm:items-center">
              <div className="relative h-40 rounded bg-[#F5F5F5]">
                {getImage(quickViewProduct) && (
                  <Image src={getImage(quickViewProduct)} alt={quickViewProduct.name} fill sizes="160px" className="object-contain p-3" />
                )}
              </div>
              <div>
                <h2 id="quick-view-title" className="pr-8 text-xl font-semibold">{quickViewProduct.name}</h2>
                <p className="mt-3 text-lg font-medium text-[#DB4444]">${quickViewProduct.price}</p>
                {quickViewProduct.description && <p className="mt-3 text-sm text-black/70">{quickViewProduct.description}</p>}
                <div className="mt-5 flex flex-wrap gap-3">
                  <button type="button" onClick={() => addToCart(quickViewProduct)} className="rounded bg-[#DB4444] px-5 py-3 text-sm font-medium text-white hover:bg-[#c33d3d]">
                    Add To Cart
                  </button>
                  <button type="button" onClick={() => toggleWishlist(quickViewProduct)} className="rounded border border-black/30 px-5 py-3 text-sm font-medium hover:border-black">
                    Wishlist
                  </button>
                </div>
                <Link href="/productdetails" onClick={() => setQuickViewProduct(null)} className="mt-4 inline-block text-sm underline underline-offset-2">
                  View product details
                </Link>
              </div>
            </div>
          </section>
        </div>
      )}
    </StoreContext.Provider>
  );
}
