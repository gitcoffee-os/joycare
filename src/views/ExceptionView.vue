<template>
  <div class="exception-view">
    <div class="exception-content">
      <div class="exception-icon">
        <svg v-if="status === '404'" viewBox="0 0 24 24" width="80" height="80" fill="currentColor">
          <path d="M11 15h2v2h-2zm0-8h2v6h-2zm1-5C6.47 2 2 6.5 2 12a10 10 0 0010 10 10 10 0 0010-10A10 10 0 0012 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>
        </svg>
        <svg v-else-if="status === '403'" viewBox="0 0 24 24" width="80" height="80" fill="currentColor">
          <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/>
        </svg>
        <svg v-else viewBox="0 0 24 24" width="80" height="80" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
        </svg>
      </div>
      <h1 v-if="isErrorCode" class="exception-status">{{ status }}</h1>
      <h1 v-else class="exception-status-text">{{ titleText }}</h1>
      <p class="exception-message">{{ message }}</p>
      <div class="exception-actions">
        <button class="exception-btn" @click="goHome">返回首页</button>
        <button v-if="status !== 'offline'" class="exception-btn secondary" @click="goBack">返回上页</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const route = useRoute();
const router = useRouter();

const status = computed(() => (route.params.status as string) || '404');
const isErrorCode = computed(() => ['403', '404', '500'].includes(status.value));

const titleText = computed(() => {
  const map: Record<string, string> = { 'coming-soon': '即将上线', offline: '网络断开' };
  return map[status.value] || '出错了';
});

const message = computed(() => {
  const map: Record<string, string> = {
    '403': '抱歉，您没有权限访问此页面',
    '404': '抱歉，您访问的页面不存在',
    '500': '抱歉，服务器出了点问题',
    'coming-soon': '该功能正在开发中，敬请期待',
    offline: '网络连接已断开，请检查网络设置',
  };
  return map[status.value] || '抱歉，发生了未知错误';
});

function goHome() {
  router.push('/csbot/dashboard');
}

function goBack() {
  router.go(-1);
}
</script>

<style scoped>
.exception-view {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: 24px;
}
.exception-content {
  text-align: center;
}
.exception-icon {
  color: #6366f1;
  margin-bottom: 24px;
}
.exception-status {
  font-size: 72px;
  font-weight: 700;
  color: #6366f1;
  margin: 0;
}
.exception-status-text {
  font-size: 24px;
  font-weight: 600;
  margin: 0;
}
.exception-message {
  color: #8c8c8c;
  font-size: 16px;
  margin: 12px 0 32px;
}
.exception-actions {
  display: flex;
  gap: 12px;
  justify-content: center;
}
.exception-btn {
  padding: 8px 24px;
  border: none;
  border-radius: 6px;
  background: #6366f1;
  color: white;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.2s;
}
.exception-btn:hover {
  opacity: 0.9;
}
.exception-btn.secondary {
  background: transparent;
  color: #6366f1;
  border: 1px solid #6366f1;
}
</style>
