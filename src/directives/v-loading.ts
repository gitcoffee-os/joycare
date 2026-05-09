import type { Directive, DirectiveBinding } from 'vue';

function createLoadingEl(): HTMLDivElement {
  const el = document.createElement('div');
  el.className = 'air-loading-mask';
  el.innerHTML = `
    <div class="air-loading-spinner">
      <svg viewBox="0 0 50 50" class="air-loading-svg">
        <circle cx="25" cy="25" r="20" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" class="air-loading-circle"></circle>
      </svg>
    </div>
  `;
  return el;
}

function toggleLoading(el: HTMLElement, binding: DirectiveBinding) {
  const mask = el.querySelector('.air-loading-mask') as HTMLDivElement | null;

  if (binding.value) {
    if (!mask) {
      el.style.position = el.style.position || 'relative';
      const loadingEl = createLoadingEl();
      el.appendChild(loadingEl);
    }
  } else {
    if (mask) {
      mask.remove();
    }
  }
}

export const vLoading: Directive = {
  mounted(el: HTMLElement, binding: DirectiveBinding) {
    toggleLoading(el, binding);
  },
  updated(el: HTMLElement, binding: DirectiveBinding) {
    toggleLoading(el, binding);
  },
};
