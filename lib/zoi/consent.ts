/**
 * Zoi™ cookie / tracking consent model.
 *
 * Implements the storage-and-consent rules of the Group Global Cookie Consent &
 * Tracking Technologies Standard (19 December 2026) for the Zoi chat panel:
 *
 *  - Optional technologies default to OFF (deny-by-default). The resolver treats
 *    an unknown, expired or invalid record as "all optional denied" (§3 state
 *    machine: UNKNOWN / EXPIRED / INVALID → deny pending a fresh choice).
 *  - A minimal, pseudonymous consent receipt is recorded: purposes, vendors
 *    (first-party only), state, timestamp, policy / interface version, locale and
 *    expiry (§3). No IP or free identifiers are stored.
 *  - A six-month maximum review / renewal interval is applied; refusal is
 *    remembered for the same period (§4).
 *
 * The receipt itself is strictly-necessary storage (it is what lets us remember a
 * refusal), so it may be written without optional consent.
 */

export type ConsentCategoryId = "strictlyNecessary" | "functional" | "analytics";

/** §3 state machine, collapsed to the states the Zoi panel can be in. */
export type ConsentState = "unknown" | "accepted" | "rejected" | "partial" | "expired";

/** The optional categories the Zoi panel actually uses. Strictly-necessary is implicit and always on. */
export interface ConsentPreferences {
  /** Remember conversation history and session on this device (localStorage / sessionStorage). */
  functional: boolean;
  /** Anonymous, aggregated measurement of how the assistant is used. */
  analytics: boolean;
}

export interface ConsentReceipt {
  version: 1;
  state: ConsentState;
  preferences: ConsentPreferences;
  /** When the choice was made. */
  timestamp: number;
  /** timestamp + CONSENT_MAX_AGE_MS. */
  expiresAt: number;
  policyVersion: string;
  interfaceVersion: string;
  locale: string;
  /** First-party only; Zoi stores no third-party vendor identifiers. */
  vendors: string[];
  purposes: string[];
}

export const CONSENT_STORAGE_KEY = "zoi_cookie_consent";

/** Date of the Group Global Cookie Consent & Tracking Technologies Standard. */
export const POLICY_VERSION = "2026-12-19";
export const INTERFACE_VERSION = "zoi-1";

/** Six-month (183-day) maximum review / renewal interval (§4). */
export const CONSENT_MAX_AGE_MS = 1000 * 60 * 60 * 24 * 183;

export const DENIED_PREFERENCES: ConsentPreferences = { functional: false, analytics: false };
export const GRANTED_PREFERENCES: ConsentPreferences = { functional: true, analytics: true };

export interface ResolvedConsent {
  state: ConsentState;
  functional: boolean;
  analytics: boolean;
  receipt: ConsentReceipt | null;
}

function isValidReceipt(value: unknown): value is ConsentReceipt {
  if (!value || typeof value !== "object") return false;
  const rec = value as Record<string, unknown>;
  const prefs = rec.preferences as Record<string, unknown> | undefined;
  return (
    typeof rec.timestamp === "number" &&
    typeof rec.expiresAt === "number" &&
    !!prefs &&
    typeof prefs.functional === "boolean" &&
    typeof prefs.analytics === "boolean"
  );
}

/**
 * Resolve a stored receipt into effective permissions, deny-by-default.
 * Missing / invalid → "unknown" (deny); past expiry → "expired" (deny).
 */
export function resolveConsent(receipt: ConsentReceipt | null, now: number = Date.now()): ResolvedConsent {
  if (!receipt || !isValidReceipt(receipt)) {
    return { state: "unknown", functional: false, analytics: false, receipt: null };
  }
  if (now >= receipt.expiresAt) {
    return { state: "expired", functional: false, analytics: false, receipt };
  }
  return {
    state: receipt.state,
    functional: !!receipt.preferences.functional,
    analytics: !!receipt.preferences.analytics,
    receipt,
  };
}

export function deriveState(prefs: ConsentPreferences): ConsentState {
  if (prefs.functional && prefs.analytics) return "accepted";
  if (!prefs.functional && !prefs.analytics) return "rejected";
  return "partial";
}

function purposesFor(prefs: ConsentPreferences): string[] {
  const purposes = ["strictly_necessary"];
  if (prefs.functional) purposes.push("functional_preferences");
  if (prefs.analytics) purposes.push("analytics_performance");
  return purposes;
}

export function buildReceipt(prefs: ConsentPreferences, locale: string, now: number = Date.now()): ConsentReceipt {
  const preferences: ConsentPreferences = { functional: !!prefs.functional, analytics: !!prefs.analytics };
  return {
    version: 1,
    state: deriveState(preferences),
    preferences,
    timestamp: now,
    expiresAt: now + CONSENT_MAX_AGE_MS,
    policyVersion: POLICY_VERSION,
    interfaceVersion: INTERFACE_VERSION,
    locale,
    vendors: [],
    purposes: purposesFor(preferences),
  };
}

export function readConsent(): ConsentReceipt | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    return isValidReceipt(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function writeConsent(prefs: ConsentPreferences, locale: string): ConsentReceipt {
  const receipt = buildReceipt(prefs, locale);
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(receipt));
    } catch {
      // Storage unavailable (private mode / quota) — the in-memory choice still applies for this visit.
    }
  }
  return receipt;
}

export function clearConsent(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(CONSENT_STORAGE_KEY);
  } catch {
    // ignore
  }
}
