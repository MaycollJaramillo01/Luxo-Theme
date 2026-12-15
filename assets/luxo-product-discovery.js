document.addEventListener('click', (event) => {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const swatch = event.target.closest('[data-luxo-color]');
  const card = swatch?.closest('[data-luxo-preview-card]');
  if (!card) return;

  event.preventDefault();
  const image = card.querySelector('.luxo-card__image--primary');
  if (image && !image.dataset.originalSrc) {
    image.dataset.originalSrc = image.getAttribute('src');
    image.dataset.originalSrcset = image.getAttribute('srcset') || '';
  }
  if (image && swatch.dataset.luxoImage) {
    image.removeAttribute('srcset');
    image.src = swatch.dataset.luxoImage;
    card.classList.add('luxo-card--color-selected');
  } else if (image) {
    image.src = image.dataset.originalSrc;
    if (image.dataset.originalSrcset) image.srcset = image.dataset.originalSrcset;
    card.classList.remove('luxo-card--color-selected');
  }

  card.querySelectorAll('[data-luxo-color]').forEach((option) => {
    option.classList.toggle('is-selected', option === swatch);
    if (option === swatch) option.setAttribute('aria-current', 'true');
    else option.removeAttribute('aria-current');
  });
  card.querySelectorAll('.luxo-card__media, .luxo-card__title, a.luxo-card__quick-add').forEach((link) => {
    link.href = swatch.href;
  });
  card.querySelector('[data-luxo-color-status]').textContent = swatch.dataset.luxoImage
    ? swatch.dataset.luxoColor
    : swatch.dataset.luxoColorNoImage;
});

const mobileDiscovery = window.matchMedia('(max-width: 749px)');

function initDiscoveryExperiment(section) {
  if (!mobileDiscovery.matches || section.dataset.experimentReady) return;
  const variant = section.dataset.discoveryExperiment;
  if (variant === 'a') {
    const template = section.querySelector('template[data-personalized-products]');
    if (!template) return;
    section.querySelector('[data-discovery-heading]').textContent = template.dataset.heading;
    section.querySelector('[data-discovery-items]').replaceChildren(template.content.cloneNode(true));
  }
  section.dataset.experimentReady = 'true';
  if (!('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    if (window.Shopify?.customerPrivacy?.analyticsProcessingAllowed?.() && window.Shopify?.analytics?.publish) {
      Promise.resolve(window.Shopify.analytics.publish('luxo:home_recommendations_viewed', {
        experiment: 'home_recommendations_v1',
        variant
      })).catch(() => {});
    }
    observer.disconnect();
  }, { threshold: 0.25 });
  observer.observe(section.querySelector('[data-discovery-heading]'));
}

document.querySelectorAll('[data-discovery-experiment]').forEach(initDiscoveryExperiment);

