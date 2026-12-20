import { apiClient } from './api.js';
import { t } from './i18n.js';

/**
 * World Map & Geospatial Explorer (Leaflet.js)
 * Implements range-based spatial querying (bbox + zoom), layer toggles,
 * coordinate selection, loading/error states, and strict Real-Data-Only policy.
 */
document.addEventListener('DOMContentLoaded', () => {
  const mapEl = document.getElementById('explorer-map');
  if (!mapEl || typeof L === 'undefined') return;

  const datasetSelect = document.getElementById('explorer-dataset');
  const layerRadios = document.querySelectorAll('input[name="explorer-layer"]');
  const zoomOutEl = document.getElementById('info-zoom');
  const bboxOutEl = document.getElementById('info-bbox');
  const coordsOutEl = document.getElementById('info-coords');
  const statusBanner = document.getElementById('explorer-status');
  const statusText = document.getElementById('explorer-status-text');
  const loadingEl = document.getElementById('explorer-loading');
  const retryBtn = document.getElementById('explorer-retry');

  const map = L.map('explorer-map', {
    center: [20.5937, 78.9629], // Centered near India with global zoom context
    zoom: 4,
    minZoom: 2,
    maxZoom: 18
  });

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(map);

  L.control.scale({ imperial: false, metric: true }).addTo(map);

  let selectedMarker = null;
  let queryTimer = null;

  function getCurrentBbox() {
    const b = map.getBounds();
    return [
      Number(b.getWest().toFixed(4)),
      Number(b.getSouth().toFixed(4)),
      Number(b.getEast().toFixed(4)),
      Number(b.getNorth().toFixed(4))
    ];
  }

  function updateRangeReadout() {
    const bbox = getCurrentBbox();
    const zoom = map.getZoom();
    if (zoomOutEl) zoomOutEl.textContent = String(zoom);
    if (bboxOutEl) bboxOutEl.textContent = `[${bbox.join(', ')}]`;
    return { bbox, zoom };
  }

  async function querySpatialRange() {
    const { bbox, zoom } = updateRangeReadout();
    const dataset = datasetSelect ? datasetSelect.value : 'modis-lst';

    if (loadingEl) loadingEl.hidden = false;
    if (retryBtn) retryBtn.hidden = true;

    try {
      const result = await apiClient.getExplorerObservations({ bbox, zoom, dataset });
      if (statusBanner && statusText) {
        statusBanner.className = 'notice notice--warn';
        statusText.textContent = result.message || t('explorer.emptyState');
      }
    } catch (err) {
      if (statusBanner && statusText) {
        statusBanner.className = 'notice notice--error';
        statusText.textContent = `${t('explorer.errorFetch')} (${err.message})`;
      }
      if (retryBtn) retryBtn.hidden = false;
    } finally {
      if (loadingEl) loadingEl.hidden = true;
    }
  }

  function scheduleQuery() {
    updateRangeReadout();
    clearTimeout(queryTimer);
    queryTimer = setTimeout(querySpatialRange, 300);
  }

  map.on('moveend zoomend', scheduleQuery);

  map.on('click', (e) => {
    const lat = e.latlng.lat.toFixed(5);
    const lng = e.latlng.lng.toFixed(5);
    if (coordsOutEl) coordsOutEl.textContent = `${lat}, ${lng}`;

    if (selectedMarker) {
      selectedMarker.setLatLng(e.latlng);
    } else {
      selectedMarker = L.circleMarker(e.latlng, {
        radius: 6,
        color: '#1B3B2B',
        fillColor: '#2A6565',
        fillOpacity: 0.85,
        weight: 2
      }).addTo(map);
    }
    selectedMarker.bindPopup(`Selected Location<br>Lat: ${lat}, Lng: ${lng}`).openPopup();
  });

  if (datasetSelect) {
    datasetSelect.addEventListener('change', querySpatialRange);
  }

  layerRadios.forEach((radio) => {
    radio.addEventListener('change', (e) => {
      if (datasetSelect && e.target.dataset.datasetId) {
        datasetSelect.value = e.target.dataset.datasetId;
        querySpatialRange();
      }
    });
  });

  if (retryBtn) {
    retryBtn.addEventListener('click', querySpatialRange);
  }

  // Initial range query
  querySpatialRange();
});
