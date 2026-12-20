import { BASE, relPath } from './base.js';

/**
 * Shared Header, Active Navigation Indicators, Transparency Strip, Cookie Banner & Footer
 */
export function renderSharedChrome() {
  const path = relPath();

  const isActive = (prefix) => {
    if (prefix === '/') return path === '/' || path === '/index.html';
    return path.startsWith(prefix);
  };

  const headerTarget = document.getElementById('site-header-mount');
  if (headerTarget) {
    headerTarget.innerHTML = `
      <header class="site-header">
        <div class="container site-header__inner">
          <a href="${BASE}" class="brand-link" aria-label="HEATSHIELD AI Home">
            <span class="brand-dot" aria-hidden="true"></span>
            <span>HEATSHIELD AI</span>
          </a>

          <nav class="primary-nav" id="primary-nav" aria-label="Primary Navigation">
            <a href="${BASE}" class="primary-nav__link ${isActive('/') ? 'is-active' : ''}" data-i18n="nav.home">Home</a>
            <a href="${BASE}about/" class="primary-nav__link ${isActive('/about') ? 'is-active' : ''}" data-i18n="nav.about">About</a>
            <a href="${BASE}research/" class="primary-nav__link ${isActive('/research') ? 'is-active' : ''}" data-i18n="nav.research">Research</a>
            <a href="${BASE}data-sources/" class="primary-nav__link ${isActive('/data-sources') ? 'is-active' : ''}" data-i18n="nav.dataSources">Data Sources</a>
            <a href="${BASE}explorer/" class="primary-nav__link ${isActive('/explorer') ? 'is-active' : ''}" data-i18n="nav.explorer">Explorer</a>
            <a href="${BASE}team/" class="primary-nav__link ${isActive('/team') ? 'is-active' : ''}" data-i18n="nav.team">Team</a>
          </nav>

          <div class="header-controls">
            <div class="header-search">
              <label for="site-search-input" class="sr-only">Search</label>
              <input
                id="site-search-input"
                type="search"
                class="header-search__input"
                data-i18n-placeholder="nav.searchPlaceholder"
                placeholder="Search platform..."
                autocomplete="off"
              />
              <button
                type="button"
                id="site-search-clear"
                class="header-search__clear"
                data-i18n-aria="nav.searchClear"
                aria-label="Clear search"
              >&times;</button>
              <div id="site-search-results" class="search-results-dropdown" role="listbox" aria-label="Search results"></div>
            </div>

            <label for="lang-selector" class="sr-only">Language</label>
            <select id="lang-selector" class="lang-select" aria-label="Select Language">
              <option value="en-IN">EN (IN)</option>
              <option value="en-US">EN (US)</option>
              <option value="en-GB">EN (UK)</option>
              <option value="hi-IN">हिन्दी</option>
              <option value="mr-IN">मराठी</option>
            </select>

            <a href="${BASE}research/modules/multi-source-data-intelligence/" class="btn btn--primary btn--sm" style="border-radius: 8px;">Module 1A</a>

            <button
              type="button"
              id="mobile-nav-toggle"
              class="mobile-nav-toggle"
              aria-expanded="false"
              aria-controls="primary-nav"
              data-i18n="nav.menu"
            >Menu</button>
          </div>
        </div>

        <div class="transparency-strip" role="alert">
          <div class="container transparency-strip__inner">
            <span class="transparency-strip__badge" aria-hidden="true">&#9888; STUDENT RESEARCH NOTICE</span>
            <p class="transparency-strip__text">
              HEATSHIELD AI is a student-driven academic project under active development. Datasets, modules, or outputs may be incomplete or contain inaccuracies and should not be used for operational, medical, or emergency decisions.
            </p>
          </div>
        </div>
      </header>
    `;

    const toggle = document.getElementById('mobile-nav-toggle');
    const nav = document.getElementById('primary-nav');
    if (toggle && nav) {
      toggle.addEventListener('click', () => {
        const open = nav.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', String(open));
      });
    }
  }

  const footerTarget = document.getElementById('site-footer-mount');
  if (footerTarget) {
    footerTarget.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <div class="brand-link" style="margin-bottom: 0.6rem;">
                <span class="brand-dot" aria-hidden="true"></span>
                <span>HEATSHIELD AI</span>
              </div>
              <p style="font-size: 0.875rem; max-width: 340px;" data-i18n="footer.description">
                Scientific research platform for environmental heat intelligence, satellite data integration, and transparent geospatial analysis.
              </p>
              <div class="mono-value" style="font-size: 0.75rem; color: var(--hs-on-surface-variant);">
                USGS / NASA Landsat &bull; MODIS &bull; Copernicus Sentinel-3 &amp; DEM &bull; ECMWF ERA5-Land &bull; WorldPop
              </div>
            </div>
            <div>
              <div class="footer-heading" data-i18n="footer.colPlatform">Platform</div>
              <ul class="footer-list">
                <li><a href="${BASE}" data-i18n="nav.home">Home</a></li>
                <li><a href="${BASE}about/" data-i18n="nav.about">About</a></li>
                <li><a href="${BASE}explorer/" data-i18n="nav.explorer">Explorer</a></li>
                <li><a href="${BASE}team/" data-i18n="nav.team">Team</a></li>
              </ul>
            </div>
            <div>
              <div class="footer-heading" data-i18n="footer.colResearch">Research</div>
              <ul class="footer-list">
                <li><a href="${BASE}research/" data-i18n="nav.research">Research</a></li>
                <li><a href="${BASE}research/modules/multi-source-data-intelligence/">Module 1: Data Intelligence</a></li>
                <li><a href="${BASE}data-sources/" data-i18n="nav.dataSources">Data Sources</a></li>
                <li><a href="${BASE}maintenance/" data-i18n="footer.maintenance">System Status</a></li>
              </ul>
            </div>
            <div>
              <div class="footer-heading" data-i18n="footer.colLegal">Legal &amp; Governance</div>
              <ul class="footer-list">
                <li><a href="${BASE}privacy/" data-i18n="footer.privacy">Privacy Policy</a></li>
                <li><a href="${BASE}terms/" data-i18n="footer.terms">Terms &amp; Conditions</a></li>
                <li><a href="${BASE}cookies/" data-i18n="footer.cookies">Cookie Preferences</a></li>
                <li><a href="${BASE}consent/" data-i18n="footer.consentLink">Privacy Consent</a></li>
              </ul>
            </div>
          </div>
          <div class="footer-bottom">
            <span data-i18n="footer.copyright">&copy; 2026 HEATSHIELD AI Research Project. All rights reserved.</span>
            <span>Research Transparency &bull; Real-Data-Only Policy</span>
          </div>
        </div>
      </footer>

      <aside id="cookie-consent-banner" class="cookie-banner" role="dialog" aria-labelledby="cookie-banner-title">
        <h4 id="cookie-banner-title" data-i18n="consent.bannerTitle" style="margin-bottom: 0.5rem;">Cookie &amp; Privacy Preferences</h4>
        <p style="font-size: 0.85rem; margin-bottom: 0;" data-i18n="consent.bannerText">
          HEATSHIELD AI uses essential cookies for session preferences and language selection. Optional analytics remain disabled unless you provide explicit consent.
        </p>
        <div class="cookie-banner__actions">
          <button type="button" id="cookie-accept-all" class="btn btn--primary btn--sm" data-i18n="consent.acceptAll">Accept All</button>
          <button type="button" id="cookie-reject-optional" class="btn btn--secondary btn--sm" data-i18n="consent.rejectOptional">Reject Optional</button>
          <a href="${BASE}cookies/" class="btn btn--secondary btn--sm" data-i18n="consent.customize">Customize Preferences</a>
        </div>
      </aside>
    `;
  }
}
