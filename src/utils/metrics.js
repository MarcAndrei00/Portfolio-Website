// Simple local metrics using localStorage (no backend)
const KEY = 'portfolio-metrics';

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || { counters: {}, downloads: [] };
  } catch (e) {
    return { counters: {}, downloads: [] };
  }
}

function save(data) {
  localStorage.setItem(KEY, JSON.stringify(data));
}

export function incrementCounter(name) {
  const data = load();
  data.counters[name] = (data.counters[name] || 0) + 1;
  save(data);
  return data.counters[name];
}

export function getCounter(name) {
  const data = load();
  return data.counters[name] || 0;
}

export function trackDownload(file) {
  const data = load();
  data.downloads.push({ file, at: Date.now() });
  save(data);
}

export function copyEmail(email) {
  navigator.clipboard.writeText(email).then(() => {
    // Could add toast; for now use alert fallback
    alert('Email copied to clipboard');
  }).catch(() => {
    alert('Copy failed');
  });
}
