import { useEffect, useState } from "react";
import { COOKIE_EVENT, analyticsEnabled, getConsent, setConsent } from "../analytics";
import type { Consent } from "../analytics";

export default function CookieBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!analyticsEnabled()) return;
    setOpen(getConsent() === null);
    const show = () => setOpen(true);
    window.addEventListener(COOKIE_EVENT, show);
    return () => window.removeEventListener(COOKIE_EVENT, show);
  }, []);

  if (!open) return null;

  const choose = (value: Consent) => {
    setConsent(value);
    setOpen(false);
  };

  return (
    <div
      role="dialog"
      aria-label="Cookie preferences"
      className="fixed bottom-3 left-3 z-50 w-[calc(100%-1.5rem)] max-w-md rounded-2xl border-2 border-[#1f1a5c] bg-[#fcf7ea] p-4 shadow-[4px_4px_0_#1f1a5c] sm:p-5"
    >
      <p className="text-sm leading-relaxed text-[#1f1a5c]">
        We use cookies to see which pages people visit and how long they stay, so we can make SmartArt254 better.
        Nothing is collected unless you accept.{" "}
        <a href="/privacy" className="font-semibold text-[#d81b7f] underline underline-offset-2">
          Read our privacy policy
        </a>
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => choose("granted")}
          className="rounded-full bg-[#fdc61f] px-5 py-2 text-sm font-bold text-[#1f1a5c] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1f1a5c] focus-visible:ring-offset-2"
        >
          Accept cookies
        </button>
        <button
          type="button"
          onClick={() => choose("denied")}
          className="rounded-full border-2 border-[#1f1a5c] px-5 py-2 text-sm font-bold text-[#1f1a5c] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1f1a5c] focus-visible:ring-offset-2"
        >
          No thanks
        </button>
      </div>
    </div>
  );
}