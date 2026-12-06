(() => {
  const root = document.documentElement;
  const themeBtn = document.getElementById('theme-toggle');
  const probeBtn = document.getElementById('probe-btn');
  const probeResult = document.getElementById('probe-result');
  const counterBtn = document.getElementById('counter-btn');
  const counterValue = document.getElementById('counter-value');
  const originEl = document.getElementById('origin-url');
  const loadedAtEl = document.getElementById('loaded-at');

  let count = 0;

  if (originEl) originEl.textContent = window.location.origin;
  if (loadedAtEl) loadedAtEl.textContent = new Date().toISOString();

  themeBtn?.addEventListener('click', () => {
    const isDark = root.getAttribute('data-theme') === 'dark';
    if (isDark) {
      root.removeAttribute('data-theme');
      themeBtn.textContent = 'Switch to Dark Mode';
    } else {
      root.setAttribute('data-theme', 'dark');
      themeBtn.textContent = 'Switch to Light Mode';
    }
  });

  counterBtn?.addEventListener('click', () => {
    count += 1;
    if (counterValue) counterValue.textContent = String(count);
  });

  probeBtn?.addEventListener('click', async () => {
    if (!probeResult) return;
    probeResult.textContent = 'Probing origin response…';
    const start = performance.now();
    try {
      const response = await fetch(window.location.href, { method: 'HEAD', cache: 'no-store' });
      const elapsedMs = Math.round(performance.now() - start);
      const via = response.headers.get('via') || response.headers.get('x-cache') || 'Direct / local origin';
      probeResult.replaceChildren();
      const statusStrong = document.createElement('strong');
      statusStrong.textContent = `HTTP ${response.status}`;
      const latencyCode = document.createElement('code');
      latencyCode.textContent = `${elapsedMs}ms`;
      const viaCode = document.createElement('code');
      viaCode.textContent = via;
      probeResult.append(statusStrong, ' in ', latencyCode, ' · Edge/Cache: ', viaCode);
    } catch (error) {
      probeResult.textContent = `Probe failed: ${error instanceof Error ? error.message : 'Unknown error'}`;
    }
  });
})();
