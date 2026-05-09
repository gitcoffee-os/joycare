import type { Directive, DirectiveBinding } from 'vue';
import { useAirUserStore, useAirPermissionStore } from '@gitcoffee/air-ui';

type AuthType = 'role' | 'code' | 'any';

function checkAuth(el: HTMLElement, binding: DirectiveBinding) {
  const value = binding.value;
  const modifier: AuthType = binding.modifiers.role
    ? 'role'
    : binding.modifiers.code
    ? 'code'
    : 'any';

  if (!value) return;

  const userStore = useAirUserStore();
  const permStore = useAirPermissionStore();

  let hasAuth = false;

  if (modifier === 'role') {
    const roles = userStore.getRoleList;
    const requiredRoles = Array.isArray(value) ? value : [value];
    hasAuth = requiredRoles.some((role: string) => roles.includes(role));
  } else if (modifier === 'code') {
    const codes = permStore.getPermCodeList as string[];
    const requiredCodes = Array.isArray(value) ? value : [value];
    hasAuth = requiredCodes.some((code: string) => codes.includes(code));
  } else {
    const roles = userStore.getRoleList;
    const codes = permStore.getPermCodeList as string[];
    const required = Array.isArray(value) ? value : [value];
    hasAuth = required.some(
      (item: string) => roles.includes(item) || codes.includes(item)
    );
  }

  if (!hasAuth) {
    el.parentNode?.removeChild(el);
  }
}

export const vAuth: Directive = {
  mounted(el: HTMLElement, binding: DirectiveBinding) {
    checkAuth(el, binding);
  },
  updated(el: HTMLElement, binding: DirectiveBinding) {
    checkAuth(el, binding);
  },
};
