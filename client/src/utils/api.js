const API_BASE = '/api';

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, options);
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Request failed: ${res.status}`);
  }
  if (res.status === 204) return null;
  return res.json();
}

export function fetchAssets() {
  return request('/assets');
}

export function fetchAsset(id) {
  return request(`/assets/${id}`);
}

export function uploadAsset(file, tags = []) {
  const formData = new FormData();
  formData.append('file', file);
  if (tags.length) formData.append('tags', tags.join(','));

  return request('/assets', { method: 'POST', body: formData });
}

export function deleteAsset(id) {
  return request(`/assets/${id}`, { method: 'DELETE' });
}

export function createShareLink(assetId) {
  return request('/share', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ assetId }),
  });
}

export function fetchSharedAsset(token) {
  return request(`/share/${token}`);
}
