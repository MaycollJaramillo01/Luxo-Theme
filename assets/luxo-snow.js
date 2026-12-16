(() => {
  const snow = document.querySelector('.luxo-snow');
  const toggle = document.querySelector('.luxo-snow-toggle');
  if (!snow || !toggle) return;

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const key = 'luxo:snow-off';
  let enabled = true;
  try {
    enabled = localStorage.getItem(key) !== '1';
  } catch { /* The switch still works with private storage disabled. */ }

  function placeSwitch() {
    const bar = document.querySelector('.luxo-announcement');
    if (bar) bar.after(toggle);
    else document.body.append(toggle);
  }

  function update() {
    toggle.hidden = reduced.matches;
    toggle.setAttribute('aria-pressed', String(enabled));
    snow.hidden = reduced.matches || !enabled;
    if (snow.hidden || snow.childElementCount) return;

    // Distribute the first twelve across the full width on small screens too.
    for (let i = 0; i < 28; i++) {
      const flake = document.createElement('i');
      const duration = 13 + Math.random() * 12;
      flake.style.left = ((i * 61.8 + 2) % 100) + '%';
      flake.style.width = (2 + Math.random() * 3.5) + 'px';
      flake.style.animationDuration = duration + 's';
      flake.style.animationDelay = -Math.random() * duration + 's';
      flake.style.setProperty('--drift', (Math.random() * 72 - 36) + 'px');
      snow.append(flake);
    }
  }

  toggle.addEventListener('click', () => {
    enabled = !enabled;
    try {
      if (enabled) localStorage.removeItem(key);
      else localStorage.setItem(key, '1');
    } catch { /* Keep the selection for this page. */ }
    update();
  });
  reduced.addEventListener('change', update);
  document.addEventListener('shopify:section:load', placeSwitch);
  placeSwitch();
  update();
})();
