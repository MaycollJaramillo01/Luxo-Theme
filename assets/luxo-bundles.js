// Keep native form submission and let Shopify validate inventory at checkout.
(() => {
  function update(bundle) {
    const selects = Array.from(bundle.querySelectorAll('select'));
    if (!selects.length) return;
    const shots = bundle.querySelectorAll('.luxo-bundle__shot');
    let total = 0;
    for (const [index, select] of selects.entries()) {
      const option = select.selectedOptions[0];
      if (!option?.value) continue;
      select.closest('li').querySelector('[data-item-price]').textContent = option.dataset.money;
      const image = shots[index]?.querySelector('img');
      if (option.dataset.image && image && image.getAttribute('src') !== option.dataset.image) {
        image.removeAttribute('srcset');
        image.src = option.dataset.image;
      }
      total += Number(option.dataset.price);
    }
    // Keep Shopify's original money format for fixed-price sets.
    if (!bundle.hasAttribute('data-variable-price')) return;
    const pricing = bundle.querySelector('.luxo-bundle__pricing');
    const ready = selects.every(select => select.value);
    pricing.hidden = !ready;
    if (!ready) return;
    const currency = bundle.dataset.currency;
    const format = new Intl.NumberFormat(currency === 'USD' ? 'en-US' : document.documentElement.lang, {
      style: 'currency', currency
    });
    const money = cents => format.format(cents / 100) + (currency === 'USD' ? ' USD' : '');
    const was = pricing.querySelector('.luxo-bundle__was');
    if (was) was.textContent = money(total);
    const net = Math.round(total * (100 - Number(bundle.dataset.discount)) / 100);
    pricing.querySelector('.luxo-bundle__total').textContent = money(net);
  }

  function init(root) {
    root.querySelectorAll('[data-bundle]').forEach(bundle => {
      if (bundle.dataset.ready) return;
      bundle.dataset.ready = 'true';
      bundle.addEventListener('change', () => update(bundle));
      update(bundle);
    });
  }
  init(document);
  document.addEventListener('shopify:section:load', event => init(event.target));
})();
