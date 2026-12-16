(() => {
  class MobileBuy extends HTMLElement {
    connectedCallback() {
      if (this.closest('quick-add-modal')) return;
      const product = this.closest('product-info');
      const submit = product?.querySelector('product-form button[name="add"]');
      if (!submit) return;
      const button = this.querySelector('button');
      const price = product.querySelector('.luxo-pdp__price');
      const sync = () => {
        const unavailable = submit.disabled || submit.getAttribute('aria-disabled') === 'true';
        button.disabled = unavailable;
        const amount = price?.querySelector('.price--on-sale .price-item--sale, .price:not(.price--on-sale) .price-item--regular');
        button.textContent = unavailable ? submit.innerText.trim() : [button.dataset.addLabel, amount?.textContent.trim()].filter(Boolean).join(' · ');
      };
      button.onclick = () => {
        if (!submit.disabled && submit.getAttribute('aria-disabled') !== 'true') submit.click();
      };
      this.changes = new MutationObserver(sync);
      this.changes.observe(submit, { attributes: true, childList: true, subtree: true });
      if (price) this.changes.observe(price, { childList: true, subtree: true });
      sync();
      if (!('IntersectionObserver' in window)) return;
      this.visibility = new IntersectionObserver(() => {
        this.hidden = submit.getBoundingClientRect().bottom > 0;
      });
      this.visibility.observe(submit);
      // A jump past the entire form can skip both intersection thresholds.
      this.visibility.observe(product.querySelector('.luxo-pdp__purchase'));
      this.visibility.observe(product.querySelector('.luxo-pdp__details'));
    }

    disconnectedCallback() {
      this.visibility?.disconnect();
      this.changes?.disconnect();
    }
  }
  customElements.define('luxo-mobile-buy', MobileBuy);

  const library = document.getElementById('LuxoLibrary');
  if (!library) return;
  const memory = {};
  function readList(key) {
    try {
      const items = JSON.parse(localStorage.getItem('luxo:' + key) || '[]');
      if (memory[key]) return memory[key];
      return Array.isArray(items) ? items.filter(item => typeof item === 'string' && item.length < 256).slice(0, 12) : [];
    } catch {
      return memory[key] || [];
    }
  }
  function storeList(key, items) {
    memory[key] = items.slice(0, 12);
    try {
      localStorage.setItem('luxo:' + key, JSON.stringify(memory[key]));
      delete memory[key];
    }
    catch { /* In private browsing keep the list in memory. */ }
  }
  const handle = document.querySelector('main .luxo-tools[data-viewed]')?.dataset.viewed;
  if (handle) storeList('recent', [handle, ...readList('recent').filter(item => item !== handle)]);

  function syncButtons() {
    const saved = readList('saved');
    document.querySelectorAll('[data-save]').forEach(button => {
      const active = saved.includes(button.dataset.save);
      button.hidden = false;
      button.setAttribute('aria-pressed', String(active));
      button.textContent = active ? button.dataset.removeText : button.dataset.saveText;
    });
    document.querySelectorAll('[data-library]').forEach(button => { button.hidden = false; });
  }
  let current;
  function showList(key) {
    current?.abort();
    current = new AbortController();
    const signal = current.signal;
    const items = library.querySelector('[data-items]');
    items.replaceChildren();
    const handles = readList(key);
    library.querySelector('[data-empty]').hidden = handles.length > 0;
    library.querySelectorAll('[data-library]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.library === key));
    });
    if (!library.open) library.showModal();
    handles.forEach(async handle => {
      const slot = document.createElement('div');
      slot.textContent = '…';
      items.append(slot);
      try {
        const url = window.Shopify.routes.root + 'products/' + encodeURIComponent(handle) + '?section_id=luxo-compare-item';
        const response = await fetch(url, {signal});
        const html = new DOMParser().parseFromString(await response.text(), 'text/html');
        const card = html.querySelector('[data-compare-item]');
        if (!response.ok || !card) throw new Error();
        slot.replaceChildren(card);
      } catch {
        if (signal.aborted) return;
        slot.textContent = library.dataset.failed;
      }
      if (key === 'saved') {
        const remove = document.createElement('button');
        remove.dataset.save = handle;
        remove.dataset.removeText = library.dataset.remove;
        slot.append(remove);
        syncButtons();
      }
    });
  }
  library.addEventListener('close', () => current?.abort());
  document.addEventListener('click', event => {
    const open = event.target.closest('[data-library]');
    if (open) showList(open.dataset.library);
    const save = event.target.closest('[data-save]');
    if (!save) return;
    const id = save.dataset.save;
    const entries = readList('saved');
    storeList('saved', entries.includes(id) ? entries.filter(value => value !== id) : [id, ...entries]);
    if (library.open) showList('saved');
    syncButtons();
  });
  document.addEventListener('product-info:loaded', syncButtons);
  document.addEventListener('shopify:section:load', syncButtons);
  window.addEventListener('pageshow', syncButtons);
  window.addEventListener('storage', syncButtons);
  syncButtons();
})();
