<template>
  <div class="air-tabs-bar" v-if="tabList.length > 0">
    <div class="tabs-scroll">
      <div
        v-for="tab in tabList"
        :key="tab.path"
        class="tab-item"
        :class="{ active: isActive(tab), affix: tab.affix }"
        @click="handleClick(tab)"
        @contextmenu.prevent="handleContextMenu($event, tab)"
      >
        <span class="tab-title">{{ tab.title }}</span>
        <span
          v-if="!tab.affix"
          class="tab-close"
          @click.stop="handleClose(tab)"
        >
          <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
          </svg>
        </span>
      </div>
    </div>

    <div class="tabs-actions">
      <button class="action-btn" title="关闭其他" @click="handleCloseOther">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
          <path d="M5 13h14v-2H5v2zm-2 4h14v-2H3v2zm4-8h14V7H7v2z"/>
        </svg>
      </button>
      <button class="action-btn" title="关闭全部" @click="handleCloseAll">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
          <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
        </svg>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useAirTabsStore } from '@gitcoffee/air-ui';
import type { TabItem } from '@gitcoffee/air-ui';

const router = useRouter();
const route = useRoute();
const tabsStore = useAirTabsStore();

const tabList = computed(() => tabsStore.getTabList);

function isActive(tab: TabItem) {
  return tab.path === route.path;
}

function handleClick(tab: TabItem) {
  router.push(tab.fullPath || tab.path);
}

function handleClose(tab: TabItem) {
  const closedIndex = tabsStore.closeTab(tab);
  if (isActive(tab) && closedIndex !== undefined) {
    const remaining = tabsStore.getTabList;
    const nextTab = remaining[closedIndex] || remaining[closedIndex - 1];
    if (nextTab) {
      router.push(nextTab.fullPath || nextTab.path);
    } else {
      router.push('/');
    }
  }
}

function handleCloseOther() {
  const currentTab = tabList.value.find((t) => t.path === route.path);
  if (currentTab) {
    tabsStore.closeOtherTabs(currentTab);
  }
}

function handleCloseAll() {
  tabsStore.closeAllTabs();
  const firstTab = tabsStore.getTabList[0];
  if (firstTab) {
    router.push(firstTab.fullPath || firstTab.path);
  } else {
    router.push('/');
  }
}

function handleContextMenu(e: MouseEvent, tab: TabItem) {
  e.preventDefault();
}
</script>

<style scoped>
.air-tabs-bar {
  display: flex;
  align-items: center;
  height: 40px;
  padding: 0 12px;
  background: var(--color-surface-elevated);
  border-bottom: 1px solid var(--color-border-subtle);
  gap: 4px;
  flex-shrink: 0;
}

.tabs-scroll {
  display: flex;
  align-items: center;
  gap: 4px;
  overflow-x: auto;
  flex: 1;
  scrollbar-width: none;
}

.tabs-scroll::-webkit-scrollbar {
  display: none;
}

.tab-item {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px 12px;
  border-radius: 6px;
  font-size: 13px;
  color: var(--color-text-secondary);
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.2s;
  border: 1px solid transparent;
  user-select: none;
}

.tab-item:hover {
  color: var(--color-text-primary);
  background: var(--color-surface-base);
}

.tab-item.active {
  color: var(--color-primary);
  background: rgba(99, 102, 241, 0.06);
  border-color: var(--color-primary);
}

.tab-item.affix .tab-close {
  display: none;
}

.tab-title {
  line-height: 1;
}

.tab-close {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  border-radius: 4px;
  color: var(--color-text-muted);
  transition: all 0.15s;
}

.tab-close:hover {
  color: var(--color-error);
  background: rgba(239, 68, 68, 0.1);
}

.tabs-actions {
  display: flex;
  align-items: center;
  gap: 2px;
  flex-shrink: 0;
}

.action-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 6px;
  border: none;
  background: transparent;
  color: var(--color-text-muted);
  cursor: pointer;
  transition: all 0.2s;
}

.action-btn:hover {
  color: var(--color-text-primary);
  background: var(--color-surface-base);
}
</style>
