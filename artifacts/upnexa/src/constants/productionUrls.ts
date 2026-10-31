/**
 * Canonical production hosts for UpNexa / Fanni.
 * Source of truth: docs/PRODUCTION_ARCHITECTURE.md (live: https://upnexa-eg.com).
 * Do not replace these with localhost, upnexa.com, or placeholder "#".
 */
export const PRODUCTION_URLS = {
  marketingOrigin: 'https://upnexa-eg.com',
  appWebOrigin: 'https://app.upnexa-eg.com',
  webLoginUrl: 'https://app.upnexa-eg.com/login',
  apkDownloadUrl: 'https://app.upnexa-eg.com/fanni.apk',
  apiOrigin: 'https://api.upnexa-eg.com',
  apiBaseUrl: 'https://api.upnexa-eg.com/api',
  healthzUrl: 'https://api.upnexa-eg.com/api/healthz',
  termsClientUrl: 'https://upnexa-eg.com/terms-client.html',
  termsTechUrl: 'https://upnexa-eg.com/terms-tech.html',
  /** Display metadata for the published APK (marketing page). */
  apkVersionLabel: 'v1.0.0',
  apkSizeLabelAr: '100.3 ميجابايت',
  apkSizeLabelEn: '100.3 MB',
} as const;

export type ProductionUrlKey = keyof typeof PRODUCTION_URLS;
