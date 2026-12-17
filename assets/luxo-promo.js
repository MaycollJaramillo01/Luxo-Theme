(() => {
  const html = document.documentElement;
  const dialog = document.getElementById('LuxoPromoDialog');
  if (!dialog || !html.classList.contains('luxo-promo-on')) return;

  const preview = 'promoPreview' in html.dataset;
  const key = 'luxo:promo-seen';
  // Not on the cart: the shopper is already buying.
  if (location.pathname.startsWith('/cart')) return;
  try {
    if (!preview && sessionStorage.getItem(key)) return;
  } catch { /* Storage blocked: show it, close works the same. */ }

  setTimeout(() => {
    if (document.querySelector('dialog[open]')) return;
    dialog.showModal();
    try { sessionStorage.setItem(key, '1'); } catch { /* ignore */ }
  }, preview ? 600 : 3500);

  // Backdrop clicks land on the dialog element too; only close when outside its box.
  dialog.addEventListener('click', (event) => {
    const r = dialog.getBoundingClientRect();
    const outside = event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom;
    if (event.target === dialog && outside) dialog.close();
  });
})();
