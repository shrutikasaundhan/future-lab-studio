const TOKEN_KEY = 'fls_auth_token';
const USER_KEY = 'fls_auth_user';

export function getStoredToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setStoredToken(token) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  }
}

export function getStoredUser() {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function setStoredUser(user) {
  if (user) {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(USER_KEY);
  }
}

const API_BASE = (
  import.meta.env.VITE_API_URL ||
  (import.meta.env.PROD ? 'https://future-lab-studio.onrender.com' : '')
).replace(/\/+$/, '');

async function apiRequest(path, options = {}) {
  const token = getStoredToken();
  const isFormData = options.body instanceof FormData;
  const headers = {
    ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
    ...(options.headers || {}),
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.error || `Request failed (${res.status})`);
    err.status = res.status;
    throw err;
  }
  return data;
}

export const api = {
  signIn: (email, password) =>
    apiRequest('/api/auth/signin', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  signUp: (fullName, email, password) =>
    apiRequest('/api/auth/signup', {
      method: 'POST',
      body: JSON.stringify({ fullName, email, password }),
    }),

  me: () => apiRequest('/api/auth/me'),

  getReleases: () => apiRequest('/api/releases'),

  createRelease: ({
    title,
    artistName,
    artistEmail,
    releaseType,
    genre,
    releaseDate,
    language,
    labelName,
    composer,
    platforms,
    audioFile,
    artworkFile,
  }) => {
    const formData = new FormData();
    formData.append('title', title);
    formData.append('artistName', artistName);
    if (artistEmail) formData.append('artistEmail', artistEmail);
    formData.append('releaseType', releaseType);
    formData.append('genre', genre);
    if (releaseDate) formData.append('releaseDate', releaseDate);
    if (language) formData.append('language', language);
    if (labelName) formData.append('labelName', labelName);
    if (composer) formData.append('composer', composer);
    if (platforms) formData.append('platforms', JSON.stringify(platforms));
    if (audioFile) formData.append('audioFile', audioFile);
    if (artworkFile) formData.append('artworkFile', artworkFile);

    return apiRequest('/api/releases', {
      method: 'POST',
      body: formData,
    });
  },

  deleteRelease: (id) =>
    apiRequest(`/api/releases/${id}`, {
      method: 'DELETE',
    }),
};
