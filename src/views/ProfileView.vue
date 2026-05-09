<template>
  <div class="profile-view">
    <div class="profile-header">
      <div class="profile-avatar-section">
        <div class="avatar-wrapper">
          <div class="avatar-circle">
            <span class="avatar-text">{{ userInitial }}</span>
          </div>
          <div class="avatar-status"></div>
        </div>
        <div class="profile-info">
          <h2 class="profile-name">{{ userInfo.realName || userInfo.username }}</h2>
          <p class="profile-email">{{ userInfo.email || '未设置邮箱' }}</p>
          <div class="profile-roles">
            <span class="role-tag" v-for="role in userInfo.roles" :key="role">{{ role }}</span>
          </div>
        </div>
      </div>
    </div>

    <div class="profile-content">
      <div class="profile-section">
        <h3 class="section-title">基本信息</h3>
        <div class="info-grid">
          <div class="info-item">
            <span class="info-label">用户名</span>
            <span class="info-value">{{ userInfo.username || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">姓名</span>
            <span class="info-value">{{ userInfo.realName || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">邮箱</span>
            <span class="info-value">{{ userInfo.email || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">手机号</span>
            <span class="info-value">{{ userInfo.phone || '-' }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useAirUserStore } from '@gitcoffee/air-ui';

const userStore = useAirUserStore();

const userInfo = computed(() => userStore.userInfo || {} as any);

const userInitial = computed(() => {
  const name = userInfo.value.realName || userInfo.value.username || '';
  return name.charAt(0).toUpperCase();
});
</script>

<style scoped>
.profile-view {
  padding: 24px;
}
.profile-header {
  margin-bottom: 24px;
}
.profile-avatar-section {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 24px;
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 1px 3px rgba(0,0,0,0.08);
}
.avatar-wrapper {
  position: relative;
}
.avatar-circle {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
}
.avatar-text {
  font-size: 24px;
  font-weight: 600;
  color: white;
}
.avatar-status {
  position: absolute;
  bottom: 2px;
  right: 2px;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #52c41a;
  border: 2px solid white;
}
.profile-name {
  margin: 0;
  font-size: 20px;
  font-weight: 600;
}
.profile-email {
  color: #8c8c8c;
  margin: 4px 0 8px;
}
.role-tag {
  display: inline-block;
  padding: 2px 8px;
  border-radius: 4px;
  background: #f0f0f0;
  font-size: 12px;
  margin-right: 4px;
}
.profile-content {
  padding: 24px;
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 1px 3px rgba(0,0,0,0.08);
}
.section-title {
  margin: 0 0 16px;
  font-size: 16px;
  font-weight: 600;
}
.info-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}
.info-item {
  display: flex;
  flex-direction: column;
}
.info-label {
  font-size: 12px;
  color: #8c8c8c;
  margin-bottom: 4px;
}
.info-value {
  font-size: 14px;
}
</style>
