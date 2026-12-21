import { describe, it, expect, beforeEach } from "vitest";
import { render, screen, cleanup, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ZoiProvider, useZoi } from "@/components/zoi/ZoiProvider";
import {
  resolveConsent,
  buildReceipt,
  deriveState,
  writeConsent,
  readConsent,
  CONSENT_STORAGE_KEY,
  CONSENT_MAX_AGE_MS,
  DENIED_PREFERENCES,
  GRANTED_PREFERENCES,
} from "@/lib/zoi/consent";

describe("Zoi cookie consent model", () => {
  beforeEach(() => {
    cleanup();
    localStorage.clear();
    sessionStorage.clear();
  });

  it("denies all optional technologies by default when no record exists (deny-by-default)", () => {
    const resolved = resolveConsent(null);
    expect(resolved.state).toBe("unknown");
    expect(resolved.functional).toBe(false);
    expect(resolved.analytics).toBe(false);
  });

  it("treats an expired receipt as denied, pending a fresh choice", () => {
    const old = buildReceipt(GRANTED_PREFERENCES, "en", Date.now() - CONSENT_MAX_AGE_MS - 1000);
    const resolved = resolveConsent(old);
    expect(resolved.state).toBe("expired");
    expect(resolved.functional).toBe(false);
    expect(resolved.analytics).toBe(false);
  });

  it("derives accepted / rejected / partial states from preferences", () => {
    expect(deriveState({ functional: true, analytics: true })).toBe("accepted");
    expect(deriveState({ functional: false, analytics: false })).toBe("rejected");
    expect(deriveState({ functional: true, analytics: false })).toBe("partial");
  });

  it("records a minimal first-party receipt with policy version and expiry", () => {
    const receipt = writeConsent({ functional: true, analytics: false }, "en");
    expect(receipt.vendors).toEqual([]);
    expect(receipt.policyVersion).toBeTruthy();
    expect(receipt.expiresAt).toBeGreaterThan(receipt.timestamp);
    expect(readConsent()?.state).toBe("partial");
  });
});

function CookieConsumer({ onReady }: { onReady?: (ctx: ReturnType<typeof useZoi>) => void }) {
  const ctx = useZoi();
  if (onReady) onReady(ctx);
  return (
    <div>
      <button onClick={() => ctx.acceptAllCookies()}>Accept Cookies</button>
      <button onClick={() => ctx.rejectAllCookies()}>Reject Cookies</button>
      <button onClick={() => ctx.applyCookieConsent({ functional: true, analytics: false })}>Functional Only</button>
      <div data-testid="consent-state">{ctx.state.consentState}</div>
      <div data-testid="functional">{String(ctx.state.cookiePrefs.functional)}</div>
      <div data-testid="analytics">{String(ctx.state.cookiePrefs.analytics)}</div>
      <div data-testid="hydrated">{String(ctx.state.consentHydrated)}</div>
    </div>
  );
}

describe("ZoiProvider cookie consent integration", () => {
  beforeEach(() => {
    cleanup();
    localStorage.clear();
    sessionStorage.clear();
  });

  it("starts denied and resolves to unknown after hydration", async () => {
    render(
      <ZoiProvider>
        <CookieConsumer />
      </ZoiProvider>
    );
    await waitFor(() => expect(screen.getByTestId("hydrated").textContent).toBe("true"));
    expect(screen.getByTestId("consent-state").textContent).toBe("unknown");
    expect(screen.getByTestId("functional").textContent).toBe("false");
    expect(screen.getByTestId("analytics").textContent).toBe("false");
  });

  it("persists a receipt and enables optional storage on Accept All", async () => {
    render(
      <ZoiProvider>
        <CookieConsumer />
      </ZoiProvider>
    );
    await waitFor(() => expect(screen.getByTestId("hydrated").textContent).toBe("true"));
    await userEvent.click(screen.getByText("Accept Cookies"));

    expect(screen.getByTestId("consent-state").textContent).toBe("accepted");
    expect(screen.getByTestId("functional").textContent).toBe("true");
    expect(localStorage.getItem(CONSENT_STORAGE_KEY)).toBeTruthy();
    expect(readConsent()?.preferences).toEqual(GRANTED_PREFERENCES);
  });

  it("clears controllable optional storage on Reject All (withdrawal)", async () => {
    // Simulate previously stored conversation history.
    localStorage.setItem("zoi_chat_history", JSON.stringify([{ id: "x", title: "t", createdAt: 1, messages: [], persona: null }]));
    sessionStorage.setItem("zoi_session", JSON.stringify({ messages: [] }));

    render(
      <ZoiProvider>
        <CookieConsumer />
      </ZoiProvider>
    );
    await waitFor(() => expect(screen.getByTestId("hydrated").textContent).toBe("true"));
    await userEvent.click(screen.getByText("Reject Cookies"));

    expect(screen.getByTestId("consent-state").textContent).toBe("rejected");
    expect(localStorage.getItem("zoi_chat_history")).toBeNull();
    expect(sessionStorage.getItem("zoi_session")).toBeNull();
    expect(readConsent()?.preferences).toEqual(DENIED_PREFERENCES);
  });

  it("hydrates to the stored choice for a returning visitor", async () => {
    writeConsent({ functional: true, analytics: false }, "en");
    render(
      <ZoiProvider>
        <CookieConsumer />
      </ZoiProvider>
    );
    await waitFor(() => expect(screen.getByTestId("hydrated").textContent).toBe("true"));
    expect(screen.getByTestId("consent-state").textContent).toBe("partial");
    expect(screen.getByTestId("functional").textContent).toBe("true");
    expect(screen.getByTestId("analytics").textContent).toBe("false");
  });
});
