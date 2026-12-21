import { sanitizeTelemetryProperties } from "@/lib/zoi/sanitizer";

export interface TelemetryEvent {
  name: string;
  properties?: Record<string, string | number | boolean>;
}

export interface Telemetry {
  track(event: TelemetryEvent): void;
  pageView(page: string): void;
}

function createNoopTelemetry(): Telemetry {
  return { track: () => {}, pageView: () => {} };
}

function createConsoleTelemetry(): Telemetry {
  return {
    track: (event) => console.log(`[Telemetry] ${event.name}`, event.properties ?? ""),
    pageView: (page) => console.log(`[Telemetry] Page view: ${page}`),
  };
}

let telemetry: Telemetry = createNoopTelemetry();

/**
 * Analytics & Performance consent gate. Optional technologies default to OFF
 * (deny-by-default per the Group Global Cookie Consent & Tracking Standard §3),
 * so no analytics event is emitted until the visitor opts in through the Zoi
 * cookie preferences. Withdrawing consent stops emission immediately.
 */
let analyticsConsent = false;

export function setAnalyticsConsent(granted: boolean): void {
  analyticsConsent = granted;
}

export function configureTelemetry(impl: Telemetry): void {
  telemetry = impl;
}

export function trackEvent(name: string, properties?: Record<string, string | number | boolean>): void {
  if (!analyticsConsent) return;
  const sanitizedProps = sanitizeTelemetryProperties(properties);
  telemetry.track({ name, properties: sanitizedProps });
}

export function trackPageView(page: string): void {
  if (!analyticsConsent) return;
  telemetry.pageView(page);
}

let initialized = false;

export function initTelemetry(): void {
  if (initialized) return;
  initialized = true;
  if (process.env.NODE_ENV === "development") {
    telemetry = createConsoleTelemetry();
  }
}
