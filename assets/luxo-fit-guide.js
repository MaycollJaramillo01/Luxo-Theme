if (!customElements.get('luxo-fit-guide')) {
  customElements.define('luxo-fit-guide', class extends HTMLElement {
    connectedCallback() {
      this.controls?.abort();
      this.controls = new AbortController();
      const options = { signal: this.controls.signal };
      const model = this.querySelector('[data-fit-model]');
      const fields = Array.from(this.querySelectorAll('[data-fit-measurement]'));
      const units = Array.from(this.querySelectorAll('input[type="radio"]'));
      const measurements = new Map();
      const centimetersPerInch = 2.54;
      let currentUnit = units.find(input => input.checked)?.value || 'cm';

      const showModel = () => {
        this.querySelectorAll('[data-fit-product]').forEach(panel => {
          panel.hidden = panel.dataset.fitProduct !== model.value;
        });
      };
      if (model && model.options.length) {
        model.addEventListener('change', showModel, options);
        showModel();
      }
      this.querySelectorAll('[data-fit-interactive]').forEach(control => {
        if (control !== model?.closest('[data-fit-interactive]') || model.options.length) control.hidden = false;
      });

      const readMeasurement = field => {
        const input = field.valueAsNumber;
        if (!Number.isFinite(input) || input < 0) measurements.delete(field);
        else measurements.set(field, currentUnit === 'cm' ? input : input * centimetersPerInch);
      };
      fields.forEach(field => {
        readMeasurement(field);
        field.addEventListener('input', () => readMeasurement(field), options);
      });

      units.forEach(unit => unit.addEventListener('change', () => {
        if (!unit.checked || unit.value === currentUnit) return;
        currentUnit = unit.value;
        fields.forEach(field => {
          if (!measurements.has(field)) return;
          const centimeters = measurements.get(field);
          const displayed = currentUnit === 'cm' ? centimeters : centimeters / centimetersPerInch;
          field.value = String(Math.round(displayed * 100) / 100);
        });
      }, options));
    }

    disconnectedCallback() {
      this.controls?.abort();
    }
  });
}
