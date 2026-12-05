import { isNative } from "./native";

const GA_ID = import.meta.env.VITE_GA_ID;
const CONSENT_KEY = "smartart254_cookie_consent";

export const COOKIE_EVENT = "smartart254:cookie-settings";

export type Consent = "granted" | "denied";

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}

let loaded = false;

export function analyticsEnabled() {
  return Boolean(GA_ID) && !isNative;
}

export function getConsent(): Consent | null {
  try {
    const value = localStorage.getItem(CONSENT_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

function storeConsent(value: Consent) {
  try {
    localStorage.setItem(CONSENT_KEY, value);
  } catch {
    return;
  }
}

function setDisabled(disabled: boolean) {
  (window as unknown as Record<string, unknown>)[`ga-disable-${GA_ID}`] = disabled;
}

function loadGtag() {
  if (!GA_ID) return;
  setDisabled(false);
  if (loaded) return;
  loaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", GA_ID);
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);
}

function clearGaCookies() {
  const host = window.location.hostname;
  const root = `.${host.split(".").slice(-2).join(".")}`;
  const scopes = ["", `; domain=${host}`, `; domain=${root}`];
  document.cookie.split(";").forEach((entry) => {
    const name = entry.split("=")[0].trim();
    if (name !== "_ga" && !name.startsWith("_ga_")) return;
    scopes.forEach((scope) => {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${scope}`;
    });
  });
}

export function initAnalytics() {
  if (!analyticsEnabled()) return;
  if (getConsent() === "granted") loadGtag();
}

export function setConsent(value: Consent) {
  storeConsent(value);
  if (value === "granted") {
    loadGtag();
  } else {
    setDisabled(true);
    clearGaCookies();
  }
}

export function openCookieSettings() {
  window.dispatchEvent(new Event(COOKIE_EVENT));
}