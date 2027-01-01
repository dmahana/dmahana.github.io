// Applies a saved theme before first paint. BaseLayout inlines this file and hashes it for the policy.
try {
  const saved = localStorage.getItem('theme');
  if (saved === 'light' || saved === 'dark') document.documentElement.dataset.theme = saved;
} catch (error) {
  console.warn('Could not read the saved theme', error);
}
