<template>
  <a-config-provider :locale="designLocale">
    <div class="app-root" :class="{ 'app-locked': isLocked }">
      <div
        v-if="watermarkEnabled"
        class="app-watermark"
        :style="watermarkStyle"
      ></div>
      <router-view v-slot="{ Component }">
        <transition name="page-fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </div>
  </a-config-provider>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue';
import { useRouter } from 'vue-router';
import { useAirLockStore, useAirUserStore, usePreferences } from '@gitcoffee/air-ui';
import { ConfigProvider, zhCN, enUS, zhTW } from '@gitcoffee/design-ui';

const router = useRouter();
const lockStore = useAirLockStore();
const userStore = useAirUserStore();
const { preferences } = usePreferences();

const localeMap: Record<string, any> = {
  zh: zhCN,
  en: enUS,
  'zh-TW': zhTW,
};

const designLocale = computed(() => localeMap[preferences.app.locale] || zhCN);

const isLocked = computed(() => lockStore.getLockInfo.isLock);

const watermarkEnabled = ref(false);

const watermarkStyle = computed(() => {
  const hidden: Record<string, string> = { display: 'none' };
  if (!watermarkEnabled.value) return hidden;

  const text = userStore.userInfo?.username || '悦客';
  const canvas = document.createElement('canvas');
  canvas.width = 240;
  canvas.height = 160;
  const ctx = canvas.getContext('2d');
  if (!ctx) return hidden;

  ctx.translate(120, 80);
  ctx.rotate((-20 * Math.PI) / 180);
  ctx.font = '14px -apple-system, sans-serif';
  ctx.fillStyle = 'rgba(0, 0, 0, 0.06)';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 0, 0);
  ctx.fillText(new Date().toLocaleDateString(), 0, 20);

  return {
    position: 'fixed' as const,
    inset: '0',
    zIndex: '9999',
    pointerEvents: 'none' as const,
    backgroundImage: `url(${canvas.toDataURL()})`,
    backgroundRepeat: 'repeat' as const,
    backgroundSize: '240px 160px',
  };
});

watch(isLocked, (locked) => {
  if (locked) {
    router.push('/lock');
  }
});

let idleTimer: ReturnType<typeof setTimeout> | null = null;

function resetIdleTimer() {
  if (idleTimer) clearTimeout(idleTimer);
  if (!isLocked.value && userStore.getToken) {
    idleTimer = setTimeout(() => {
      lockStore.lock('auto');
    }, preferences.lockScreen.idleTimeout);
  }
}

function onUserActivity() {
  resetIdleTimer();
}

onMounted(() => {
  lockStore.restoreLockInfo();
  if (isLocked.value) {
    router.push('/lock');
  }
  const events = ['mousedown', 'keydown', 'scroll', 'touchstart'];
  events.forEach((event) => {
    document.addEventListener(event, onUserActivity, { passive: true });
  });
  resetIdleTimer();
});

onUnmounted(() => {
  if (idleTimer) clearTimeout(idleTimer);
  const events = ['mousedown', 'keydown', 'scroll', 'touchstart'];
  events.forEach((event) => {
    document.removeEventListener(event, onUserActivity);
  });
});
</script>

<style>
html, body, #app {
  margin: 0;
  padding: 0;
  height: 100%;
  overflow-x: hidden;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
}

.page-fade-enter-active,
.page-fade-leave-active {
  transition: opacity 0.3s ease;
}

.page-fade-enter-from,
.page-fade-leave-to {
  opacity: 0;
}

.app-locked .app-watermark {
  display: none !important;
}
</style>
