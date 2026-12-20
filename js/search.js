import { t } from './i18n.js';
import { url } from './base.js';

/**
 * Website-Wide Search Index
 * Links directly to real pages, modules, datasets, and legal docs.
 */
const SEARCH_INDEX = [
  { title: 'Home — HEATSHIELD AI', category: 'Page', url: '/', keywords: 'heat intelligence home overview' },
  { title: 'About HEATSHIELD AI & Methodology', category: 'Page', url: '/about/', keywords: 'about purpose objectives limitations who does what' },
  { title: 'Research Framework (6 Modules)', category: 'Research', url: '/research/', keywords: 'research framework modules overview' },
  { title: 'Module 1: Multi-Source Data Intelligence', category: 'Research Module', url: '/research/modules/multi-source-data-intelligence/', keywords: 'module 1 multi source satellite lst modis sentinel era5 worldpop' },
  { title: '1A. Satellite & Environmental Data Integration', category: 'Research Subsection', url: '/research/modules/multi-source-data-intelligence/#section-1a', keywords: '1a satellite lst land surface temperature meteorological elevation population' },
  { title: '1B. Data Quality & Preprocessing', category: 'Research Subsection', url: '/research/modules/multi-source-data-intelligence/#section-1b', keywords: '1b quality preprocessing cloud missing spatial resolution feature extraction' },
  { title: 'Data Sources Registry', category: 'Data', url: '/data-sources/', keywords: 'modis sentinel-3 era5-land worldpop copernicus dem worldcover' },
  { title: 'World Map & Geospatial Explorer', category: 'Explorer', url: '/explorer/', keywords: 'map leaflet explorer bounding box layers coordinates lst' },
  { title: 'Team & Who Does What', category: 'Team', url: '/team/', keywords: 'team contributors roles responsibilities' },
  { title: 'Privacy Policy (DPDP 2023 & GDPR)', category: 'Legal', url: '/privacy/', keywords: 'privacy policy dpdp gdpr data protection rights' },
  { title: 'Terms and Conditions', category: 'Legal', url: '/terms/', keywords: 'terms conditions liability intellectual property' },
  { title: 'Cookie Policy & Preferences', category: 'Legal', url: '/cookies/', keywords: 'cookies essential analytics preferences' },
  { title: 'Privacy Consent & Age Confirmation', category: 'Legal', url: '/consent/', keywords: 'consent 18+ age confirmation permissions' },
  { title: 'System Maintenance Status', category: 'System', url: '/maintenance/', keywords: 'maintenance status 503 outage' }
];

export function initSearch() {
  const input = document.getElementById('site-search-input');
  const clearBtn = document.getElementById('site-search-clear');
  const dropdown = document.getElementById('site-search-results');

  if (!input || !dropdown) return;

  let activeIndex = -1;

  function renderResults(query) {
    const q = query.trim().toLowerCase();
    activeIndex = -1;

    if (!q) {
      dropdown.classList.remove('is-open');
      dropdown.innerHTML = '';
      if (clearBtn) clearBtn.classList.remove('is-visible');
      return;
    }

    if (clearBtn) clearBtn.classList.add('is-visible');

    const matches = SEARCH_INDEX.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );

    if (matches.length === 0) {
      dropdown.innerHTML = `<div class="search-item"><span class="search-item__meta">${t('nav.noResults', 'No matching pages or datasets found.')}</span></div>`;
    } else {
      dropdown.innerHTML = matches
        .slice(0, 8)
        .map(
          (item, idx) => `
          <a href="${url(item.url)}" class="search-item" role="option" data-index="${idx}">
            <span class="search-item__title">${item.title}</span>
            <span class="search-item__meta">${item.category}</span>
          </a>
        `
        )
        .join('');
    }
    dropdown.classList.add('is-open');
  }

  input.addEventListener('input', (e) => renderResults(e.target.value));

  input.addEventListener('keydown', (e) => {
    const items = dropdown.querySelectorAll('a.search-item');
    if (e.key === 'Escape') {
      dropdown.classList.remove('is-open');
      input.blur();
      return;
    }
    if (!items.length) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      activeIndex = (activeIndex + 1) % items.length;
      items[activeIndex].focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      activeIndex = (activeIndex - 1 + items.length) % items.length;
      items[activeIndex].focus();
    }
  });

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      input.value = '';
      renderResults('');
      input.focus();
    });
  }

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.header-search')) {
      dropdown.classList.remove('is-open');
    }
  });
}
