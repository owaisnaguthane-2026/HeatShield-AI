/**
 * Cookie & Privacy Consent Manager
 * Essential cookies are strictly separated from optional analytics/marketing.
 * Optional tracking is never activated without explicit user consent.
 */
const CONSENT_KEY = 'heatshield_cookie_consent_v1';

export function getConsentPreferences() {
  try {
    const raw = localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function saveConsentPreferences({ analytics = false, marketing = false }) {
  const prefs = {
    essential: true,
    analytics: Boolean(analytics),
    marketing: Boolean(marketing),
    updatedAt: new Date().toISOString()
  };
  localStorage.setItem(CONSENT_KEY, JSON.stringify(prefs));
  hideBanner();
  return prefs;
}

function hideBanner() {
  const banner = document.getElementById('cookie-consent-banner');
  if (banner) banner.classList.remove('is-visible');
}

export function initConsentBanner() {
  const banner = document.getElementById('cookie-consent-banner');
  if (!banner) return;

  const existing = getConsentPreferences();
  if (!existing) {
    banner.classList.add('is-visible');
  }

  const acceptBtn = document.getElementById('cookie-accept-all');
  const rejectBtn = document.getElementById('cookie-reject-optional');

  if (acceptBtn) {
    acceptBtn.addEventListener('click', () => {
      saveConsentPreferences({ analytics: true, marketing: true });
    });
  }

  if (rejectBtn) {
    rejectBtn.addEventListener('click', () => {
      saveConsentPreferences({ analytics: false, marketing: false });
    });
  }
}
