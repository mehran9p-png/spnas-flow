// Apply the existing preference before styles and first paint.
try {
 if (JSON.parse(localStorage.getItem('nova:v1:theme')) === 'dark') {
  document.documentElement.dataset.theme='dark';
  document.querySelector('meta[name=color-scheme]').content='dark';
  document.querySelector('meta[name=theme-color]').content='#14131c';
 }
} catch { /* The HTML defaults to light even if storage is blocked. */ }
