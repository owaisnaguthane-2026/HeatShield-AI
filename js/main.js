import { renderSharedChrome } from './navigation.js';
import { initI18n } from './i18n.js';
import { initSearch } from './search.js';
import { initConsentBanner } from './consent.js';

document.addEventListener('DOMContentLoaded', async () => {
  renderSharedChrome();
  await initI18n();
  initSearch();
  initConsentBanner();
});
