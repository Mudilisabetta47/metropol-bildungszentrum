export type AnalyticsEventName =
  | "lead_submit"
  | "course_inquiry"
  | "callback_request"
  | "phone_click"
  | "whatsapp_click"
  | "funding_inquiry"
  | "registration_complete";

export interface SafeEventParameters {
  course_slug?: string;
  location_slug?: string;
  source_path?: string;
}

const CONSENT_SETTINGS_KEY = "metropol_cookie_settings";

export function hasAnalyticsConsent() {
  try {
    const stored = localStorage.getItem(CONSENT_SETTINGS_KEY);
    if (!stored) return false;
    return JSON.parse(stored).analytics === true;
  } catch {
    return false;
  }
}

export function trackEvent(name: AnalyticsEventName, parameters: SafeEventParameters = {}) {
  if (!hasAnalyticsConsent()) return false;

  const safeParameters: SafeEventParameters = {};
  if (parameters.course_slug) safeParameters.course_slug = parameters.course_slug;
  if (parameters.location_slug) safeParameters.location_slug = parameters.location_slug;
  if (parameters.source_path) safeParameters.source_path = parameters.source_path;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: name, ...safeParameters });
  return true;
}
