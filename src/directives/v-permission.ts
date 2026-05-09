import type { Directive, DirectiveBinding } from 'vue';
import { useAirPermissionStore } from '@gitcoffee/air-ui';

function checkPermission(el: HTMLElement, binding: DirectiveBinding) {
  const value = binding.value;
  if (!value) return;

  const permStore = useAirPermissionStore();
  const codes = permStore.getPermCodeList as string[];
  const requiredCodes = Array.isArray(value) ? value : [value];
  const hasPermission = requiredCodes.some((code: string) => codes.includes(code));

  if (!hasPermission) {
    el.parentNode?.removeChild(el);
  }
}

export const vPermission: Directive = {
  mounted(el: HTMLElement, binding: DirectiveBinding) {
    checkPermission(el, binding);
  },
  updated(el: HTMLElement, binding: DirectiveBinding) {
    checkPermission(el, binding);
  },
};
