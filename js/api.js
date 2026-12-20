import { url } from './base.js';

const API_BASE = (window.HEATSHIELD_API_BASE || url('api/v1')).replace(/\/$/, '');

/**
 * Centralized API Client for HEATSHIELD AI
 * Enforces async/await, try/catch, and honest error propagation (no fake fallbacks).
 */
export class ApiError extends Error {
  constructor(status, message, details = null) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.details = details;
  }
}

async function request(endpoint, options = {}) {
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    },
    ...options
  };

  try {
    const response = await fetch(endpoint, config);
    const contentType = response.headers.get('content-type') || '';
    const data = contentType.includes('application/json') ? await response.json() : null;

    if (!response.ok) {
      throw new ApiError(
        response.status,
        data?.message || `Request failed with status ${response.status}`,
        data
      );
    }

    return data;
  } catch (err) {
    if (err instanceof ApiError) throw err;
    throw new ApiError(0, err?.message || 'Network connection failed.');
  }
}

export const apiClient = {
  getHealth: () => request(API_BASE + '/health'),
  getDatasets: (category = '') => {
    const qs = category ? `?category=${encodeURIComponent(category)}` : '';
    return request(`${API_BASE}/datasets${qs}`);
  },
  getExplorerObservations: ({ bbox, zoom, dataset }) => {
    const params = new URLSearchParams({
      bbox: bbox.join(','),
      zoom: String(zoom),
      dataset
    });
    return request(`${API_BASE}/explorer/observations?${params.toString()}`);
  },
  submitConsent: (payload) =>
    request(API_BASE + '/consent', {
      method: 'POST',
      body: JSON.stringify(payload)
    })
};
