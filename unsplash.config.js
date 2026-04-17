// Unsplash API Configuration
// Access Key is safe for client-side use (read-only)
// Secret Key is for server-side OAuth — never expose in frontend

const UNSPLASH_CONFIG = {
  accessKey: "T24nIicKdSDtIV4fjC3cyIggBAQ-zzpwdAeFfYb2HHs",
  baseUrl: "https://api.unsplash.com",
};

// Helper: Search photos by query
async function unsplashSearch(query, count = 1) {
  const url = `${UNSPLASH_CONFIG.baseUrl}/search/photos?query=${encodeURIComponent(query)}&per_page=${count}&client_id=${UNSPLASH_CONFIG.accessKey}`;
  const res = await fetch(url);
  const data = await res.json();
  return data.results; // Array of photo objects
}

// Helper: Get a random photo by query
async function unsplashRandom(query) {
  const url = `${UNSPLASH_CONFIG.baseUrl}/photos/random?query=${encodeURIComponent(query)}&client_id=${UNSPLASH_CONFIG.accessKey}`;
  const res = await fetch(url);
  return await res.json(); // Single photo object
}

// Photo object has:
//   .urls.regular  — ~1080px wide
//   .urls.small    — ~400px wide
//   .urls.thumb    — thumbnail
//   .alt_description
//   .user.name     — photographer credit (required by Unsplash guidelines)
//   .links.html    — link to photo page (required for attribution)
