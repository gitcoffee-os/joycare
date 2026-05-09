<template>
  <AirLayout>
    <template #header-actions>
      <button
        class="header-btn session-trigger-btn"
        @click="goToSession"
        title="会话工作台"
      >
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
          <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/>
        </svg>
        <span class="session-label">工作台</span>
      </button>
    </template>
  </AirLayout>

  <AirTabsBar class="air-tabs-bar-fixed" />
</template>

<script setup lang="ts">
import { watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { AirLayout, useAirTabsStore } from '@gitcoffee/air-ui';
import AirTabsBar from '../components/AirTabsBar.vue';

const route = useRoute();
const router = useRouter();
const tabsStore = useAirTabsStore();

function goToSession() {
  router.push('/csbot/session');
}

watch(
  () => route.path,
  () => {
    if (route.name && !route.meta?.hideTab) {
      tabsStore.addTab(route);
    }
  },
  { immediate: true }
);
</script>

<style scoped>
.session-trigger-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 6px 12px;
  border: none;
  border-radius: 6px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  cursor: pointer;
  font-size: 13px;
  transition: all 0.2s;
}
.session-trigger-btn:hover {
  opacity: 0.9;
  transform: translateY(-1px);
}
.session-label {
  font-weight: 500;
}
</style>
