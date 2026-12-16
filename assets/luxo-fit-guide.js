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

      const output = this.querySelector('output');
      const rows = Array.from(this.querySelectorAll('tr[data-waist]'));
      const within = (value, bounds) => {
        let range;
        try {
          range = JSON.parse(bounds);
        } catch {
          return false;
        }
        return Array.isArray(range) && range.length === 2 && range.every(Number.isFinite)
          && range[0] > 0 && range[0] <= value && value <= range[1];
      };
      const recommend = () => {
        if (!output) return;
        const [waist, hips] = fields.map(field => measurements.get(field));
        const matches = rows.filter(row => {
          const match = within(waist, row.dataset.waist) && within(hips, row.dataset.hips);
          row.classList.toggle('is-match', match);
          return match;
        });
        output.textContent = !waist || !hips ? '' : matches.length === 1
          ? output.dataset.match + ' · ' + matches[0].cells[0].textContent
          : output.dataset.help;
      };

      const readMeasurement = field => {
        const input = field.valueAsNumber;
        if (!Number.isFinite(input) || input < 0) measurements.delete(field);
        else measurements.set(field, currentUnit === 'cm' ? input : input * centimetersPerInch);
      };
      fields.forEach(field => {
        readMeasurement(field);
        field.addEventListener('input', () => {
          readMeasurement(field);
          recommend();
        }, options);
      });
      recommend();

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
