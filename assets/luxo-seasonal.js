function observeMobileRecommendationExposure(target, variant, mobile, signal, isQa = false) {
  if (!['a', 'b'].includes(variant) || !('IntersectionObserver' in window)) return;

  let visible = false;
  let dispatched = false;
  const sendExposure = () => {
    if (dispatched || signal.aborted || !visible || !mobile.matches) return;
    const shopify = window.Shopify;
    if (!shopify?.customerPrivacy?.analyticsProcessingAllowed?.() || !shopify.analytics?.publish) return;

    dispatched = true;
    observer.disconnect();
    const eventName = isQa ? 'luxo:home_recommendations_qa_viewed' : 'luxo:home_recommendations_viewed';
    Promise.resolve(shopify.analytics.publish(eventName, {
      experiment: 'home_recommendations_v1',
      variant,
    })).catch(() => {});
  };

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting && entry.intersectionRatio >= 0.25;
    sendExposure();
  }, { threshold: 0.25 });

  document.addEventListener('visitorConsentCollected', sendExposure, { signal });
  mobile.addEventListener('change', sendExposure, { signal });
  signal.addEventListener('abort', () => observer.disconnect(), { once: true });
  observer.observe(target);

  const shopify = window.Shopify;
  if (!shopify?.customerPrivacy) {
    shopify?.loadFeatures?.([{ name: 'consent-tracking-api', version: '1.0' }], (error) => {
      if (!error) sendExposure();
    });
  }
}

if (!customElements.get('luxo-seasonal-tabs')) {
  customElements.define('luxo-seasonal-tabs', class extends HTMLElement {
    connectedCallback() {
      if (this.ready) return;
      const list = this.querySelector('[data-tablist]');
      if (!list) return;
      this.ready = true;

      const listeners = new AbortController();
      const options = { signal: listeners.signal };
      const mobile = window.matchMedia('(max-width: 749px)');
      const links = Array.from(list.querySelectorAll('a[href^="#"]'));
      const entries = links.map((link) => ({
        link,
        panel: document.getElementById(link.hash.slice(1)),
      })).filter(({ panel }) => panel && this.contains(panel));

      list.setAttribute('role', 'tablist');
      entries.forEach(({ link, panel }) => {
        link.setAttribute('role', 'tab');
        link.setAttribute('aria-controls', panel.id);
        panel.setAttribute('role', 'tabpanel');
        panel.setAttribute('aria-labelledby', link.id);
        panel.tabIndex = 0;
      });

      const select = (entry, focus = false) => {
        entries.forEach(({ link, panel }) => {
          const selected = link === entry.link;
          link.setAttribute('aria-selected', String(selected));
          link.tabIndex = selected ? 0 : -1;
          panel.hidden = !selected;
        });
        if (focus) entry.link.focus();
      };

      entries.forEach((entry) => {
        entry.link.addEventListener('click', (event) => {
          event.preventDefault();
          select(entry);
        }, options);
        entry.link.addEventListener('keydown', (event) => {
          const visible = entries.filter(({ link }) => !link.hidden);
          const index = visible.indexOf(entry);
          const next = {
            ArrowRight: (index + 1) % visible.length,
            ArrowLeft: (index + visible.length - 1) % visible.length,
            Home: 0,
            End: visible.length - 1,
          }[event.key];
          if (next === undefined) return;
          event.preventDefault();
          select(visible[next], true);
        }, options);
      });

      const adjust = () => {
        entries.forEach(({ link }) => { link.hidden = !mobile.matches && link.hasAttribute('data-personal'); });
        const current = entries.find(({ link }) => !link.hidden && link.getAttribute('aria-selected') === 'true');
        const first = entries.find(({ link }) => !link.hidden);
        if (first) select(current || first);
      };
      adjust();
      mobile.addEventListener('change', adjust, options);
      this.cleanup = () => listeners.abort();

      const preview = this.closest('[data-luxo-qa]')?.dataset.luxoQa;
      const qaRequested = new URLSearchParams(window.location.search).get('luxo_ab_qa') === '1';
      const showQaVariant = preview === 'b' || (preview === 'a' && entries.some(({ link }) => link.hasAttribute('data-personal')));
      if (qaRequested && showQaVariant) {
        observeMobileRecommendationExposure(list, preview, mobile, listeners.signal, true);
      } else {
        observeMobileRecommendationExposure(list, this.dataset.seasonalExperiment, mobile, listeners.signal);
      }
    }

    disconnectedCallback() {
      this.cleanup?.();
      this.ready = false;
    }
  });
}

