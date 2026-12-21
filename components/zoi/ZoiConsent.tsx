"use client";

import { useState } from "react";
import { useZoi } from "./ZoiProvider";

const TEAL = "#008882";
const NAVY = "#263D88";

interface CategoryDef {
  id: "strictlyNecessary" | "functional" | "analytics";
  title: string;
  description: string;
  alwaysOn?: boolean;
}

// Only the purposes the Zoi panel actually uses are rendered (Cookie Standard
// §2: "Render only applicable purposes"). Zoi has no advertising/personalisation.
const CATEGORIES: CategoryDef[] = [
  {
    id: "strictlyNecessary",
    title: "Strictly Necessary",
    description:
      "Keeps the Zoi panel secure and working during your visit. These are always active and never used for optional tracking.",
    alwaysOn: true,
  },
  {
    id: "functional",
    title: "Functional & Preferences",
    description:
      "Remembers your conversation history and session on this device so you can return to it. Stored only on your browser.",
  },
  {
    id: "analytics",
    title: "Analytics & Performance",
    description:
      "Anonymous, aggregated measurement of how Zoi is used, so we can improve the assistant. No conversation content is collected.",
  },
];

function Switch({
  checked,
  disabled,
  onChange,
  label,
}: {
  checked: boolean;
  disabled?: boolean;
  onChange: (next: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => !disabled && onChange(!checked)}
      style={{
        position: "relative",
        width: "40px",
        height: "24px",
        flexShrink: 0,
        borderRadius: "999px",
        border: "none",
        padding: 0,
        cursor: disabled ? "not-allowed" : "pointer",
        background: checked ? TEAL : "#CBD5E1",
        opacity: disabled ? 0.65 : 1,
        transition: "background 0.2s ease",
      }}
    >
      <span
        style={{
          position: "absolute",
          top: "3px",
          left: checked ? "19px" : "3px",
          width: "18px",
          height: "18px",
          borderRadius: "50%",
          background: "#FFFFFF",
          boxShadow: "0 1px 3px rgba(15,23,42,0.3)",
          transition: "left 0.2s ease",
        }}
      />
    </button>
  );
}

const equalButtonBase: React.CSSProperties = {
  flex: 1,
  minWidth: "120px",
  boxSizing: "border-box",
  padding: "11px 14px",
  fontSize: "13.5px",
  fontWeight: 600,
  borderRadius: "10px",
  cursor: "pointer",
  fontFamily: "var(--font-jakarta), sans-serif",
  lineHeight: 1.1,
  transition: "all 0.2s ease",
};

// Reject and Accept carry equal visual weight and effort (Cookie Standard §2:
// equal prominence for approval and refusal). They differ only in colour.
const rejectButtonStyle: React.CSSProperties = {
  ...equalButtonBase,
  border: `1.5px solid ${NAVY}`,
  background: "#FFFFFF",
  color: NAVY,
};

const acceptButtonStyle: React.CSSProperties = {
  ...equalButtonBase,
  border: `1.5px solid ${TEAL}`,
  background: TEAL,
  color: "#FFFFFF",
};

export default function ZoiConsent() {
  const { state } = useZoi();

  const managerOpen = state.consentManagerOpen;
  const needsChoice =
    state.consentHydrated && (state.consentState === "unknown" || state.consentState === "expired");

  if (!managerOpen && !needsChoice) return null;

  // The preference centre is remounted each time it opens, so its toggle state
  // initialises from the saved choice without a synchronising effect. Optional
  // categories are never pre-ticked when no choice exists yet (§2).
  if (managerOpen) {
    return (
      <PreferenceCenter
        initialFunctional={state.cookiePrefs.functional}
        initialAnalytics={state.cookiePrefs.analytics}
      />
    );
  }

  return <FirstLayerNotice />;
}

function PreferenceCenter({
  initialFunctional,
  initialAnalytics,
}: {
  initialFunctional: boolean;
  initialAnalytics: boolean;
}) {
  const { acceptAllCookies, rejectAllCookies, applyCookieConsent, closeCookieManager } = useZoi();
  const [functional, setFunctional] = useState(initialFunctional);
  const [analytics, setAnalytics] = useState(initialAnalytics);

  const valueFor = (id: CategoryDef["id"]): boolean =>
    id === "strictlyNecessary" ? true : id === "functional" ? functional : analytics;
  const setFor = (id: CategoryDef["id"], next: boolean) => {
    if (id === "functional") setFunctional(next);
    else if (id === "analytics") setAnalytics(next);
  };

  return (
    <div
      role="region"
      aria-label="Privacy and cookie preferences"
      style={{
        flex: 1,
        overflowY: "auto",
        background: "#FFFFFF",
        padding: "18px",
        display: "flex",
        flexDirection: "column",
        gap: "14px",
      }}
    >
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "12px" }}>
          <div>
            <h2 style={{ margin: 0, fontSize: "16px", fontWeight: 700, color: "#0F172A", letterSpacing: "-0.01em" }}>
              Privacy &amp; Cookie Preferences
            </h2>
            <p style={{ margin: "4px 0 0", fontSize: "12.5px", color: "#64748B", lineHeight: 1.5 }}>
              Choose which optional technologies Zoi may use. You can change this at any time.
            </p>
          </div>
          <button
            type="button"
            onClick={closeCookieManager}
            aria-label="Close preferences"
            title="Close"
            style={{
              width: "30px",
              height: "30px",
              flexShrink: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "1px solid #E2E8F0",
              borderRadius: "8px",
              background: "#FFFFFF",
              color: "#64748B",
              cursor: "pointer",
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {CATEGORIES.map((cat) => (
            <div
              key={cat.id}
              style={{
                border: "1px solid #E5E7EB",
                borderRadius: "12px",
                padding: "14px",
                background: "#F9FAFB",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
                <span style={{ fontSize: "13.5px", fontWeight: 700, color: "#0F172A" }}>{cat.title}</span>
                {cat.alwaysOn ? (
                  <span
                    style={{
                      fontSize: "10.5px",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.04em",
                      color: TEAL,
                      background: "#E6F4F1",
                      padding: "4px 8px",
                      borderRadius: "6px",
                    }}
                  >
                    Always active
                  </span>
                ) : (
                  <Switch
                    checked={valueFor(cat.id)}
                    onChange={(next) => setFor(cat.id, next)}
                    label={`${cat.title} — optional`}
                  />
                )}
              </div>
              <p style={{ margin: "6px 0 0", fontSize: "12px", color: "#4B5563", lineHeight: 1.5 }}>
                {cat.description}
              </p>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => applyCookieConsent({ functional, analytics })}
          style={{
            ...equalButtonBase,
            flex: "unset",
            width: "100%",
            padding: "12px",
            fontSize: "14px",
            border: "none",
            background: `linear-gradient(135deg, ${NAVY} 0%, #1A2B66 100%)`,
            color: "#FFFFFF",
            boxShadow: "0 3px 10px rgba(38,61,136,0.25)",
          }}
        >
          Save My Preferences
        </button>

        <div style={{ display: "flex", gap: "10px" }}>
          <button type="button" onClick={rejectAllCookies} style={rejectButtonStyle}>
            Reject All Optional
          </button>
          <button type="button" onClick={acceptAllCookies} style={acceptButtonStyle}>
            Accept All Optional
          </button>
        </div>

        <p style={{ margin: 0, fontSize: "11.5px", color: "#64748B", lineHeight: 1.5, textAlign: "center" }}>
          See our{" "}
          <a href="/cookie-settings" style={{ color: NAVY, fontWeight: 600 }}>
            Cookie Policy
          </a>{" "}
          and{" "}
          <a href="/privacy-center" style={{ color: NAVY, fontWeight: 600 }}>
            Privacy Policy
          </a>
          .
        </p>
      </div>
  );
}

// ---- First layer: master notice -------------------------------------------
function FirstLayerNotice() {
  const { acceptAllCookies, rejectAllCookies, openCookieManager } = useZoi();
  return (
    <div
      role="region"
      aria-label="Cookie notice"
      style={{
        flexShrink: 0,
        borderBottom: "1px solid #E2E8F0",
        background: "linear-gradient(180deg, #F8FAFC 0%, #FFFFFF 100%)",
        padding: "14px 16px",
      }}
    >
      <div style={{ fontSize: "13.5px", fontWeight: 700, color: "#0F172A", marginBottom: "4px" }}>
        Your privacy matters
      </div>
      <p style={{ margin: "0 0 10px", fontSize: "12.5px", color: "#4B5563", lineHeight: 1.55 }}>
        Zoi uses essential storage to keep this chat working. With your permission, it can also remember your
        conversation on this device and measure how the assistant is used. You can accept, reject, or choose your
        preferences — and change your choice any time.
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "10px" }}>
        <button type="button" onClick={rejectAllCookies} style={rejectButtonStyle}>
          Reject All Optional
        </button>
        <button type="button" onClick={acceptAllCookies} style={acceptButtonStyle}>
          Accept All Optional
        </button>
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }}>
        <button
          type="button"
          onClick={openCookieManager}
          style={{
            background: "none",
            border: "none",
            padding: 0,
            fontSize: "12.5px",
            fontWeight: 600,
            color: NAVY,
            textDecoration: "underline",
            cursor: "pointer",
            fontFamily: "var(--font-jakarta), sans-serif",
          }}
        >
          Manage Preferences
        </button>
        <span style={{ fontSize: "11.5px", color: "#64748B" }}>
          <a href="/cookie-settings" style={{ color: NAVY, fontWeight: 600 }}>
            Cookie Policy
          </a>{" "}
          ·{" "}
          <a href="/privacy-center" style={{ color: NAVY, fontWeight: 600 }}>
            Privacy Policy
          </a>
        </span>
      </div>
    </div>
  );
}
