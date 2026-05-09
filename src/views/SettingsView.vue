<template>
  <div class="settings-view">
    <div class="page-header">
      <div class="header-content">
        <h1 class="page-title">
          <span class="title-prefix">&gt;_</span> 系统设置
        </h1>
        <p class="page-desc">配置系统参数与偏好设置</p>
      </div>
    </div>

    <div class="settings-sections">
      <section class="settings-card">
        <h3 class="section-title">客服设置</h3>
        <div class="setting-item">
          <div class="setting-info">
            <span class="setting-label">自动分配会话</span>
            <span class="setting-desc">新会话自动分配给在线坐席</span>
          </div>
          <label class="toggle">
            <input type="checkbox" v-model="autoAssign" />
            <span class="toggle-slider"></span>
          </label>
        </div>
        <div class="setting-item">
          <div class="setting-info">
            <span class="setting-label">会话超时提醒</span>
            <span class="setting-desc">会话长时间未响应时提醒坐席</span>
          </div>
          <label class="toggle">
            <input type="checkbox" v-model="sessionTimeout" />
            <span class="toggle-slider"></span>
          </label>
        </div>
        <div class="setting-item">
          <div class="setting-info">
            <span class="setting-label">满意度评价</span>
            <span class="setting-desc">会话结束后邀请客户评价</span>
          </div>
          <label class="toggle">
            <input type="checkbox" v-model="satisfactionSurvey" />
            <span class="toggle-slider"></span>
          </label>
        </div>
      </section>

      <section class="settings-card">
        <h3 class="section-title">外观设置</h3>
        <div class="setting-item">
          <div class="setting-info">
            <span class="setting-label">深色模式</span>
            <span class="setting-desc">切换深色/浅色主题</span>
          </div>
          <label class="toggle">
            <input type="checkbox" v-model="darkMode" />
            <span class="toggle-slider"></span>
          </label>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const autoAssign = ref(true);
const sessionTimeout = ref(true);
const satisfactionSurvey = ref(false);
const darkMode = ref(false);
</script>

<style scoped>
.settings-view {
  padding: 24px;
}
.page-header {
  margin-bottom: 24px;
}
.page-title {
  font-size: 20px;
  font-weight: 600;
  margin: 0;
}
.title-prefix {
  color: #6366f1;
  font-family: monospace;
}
.page-desc {
  color: #8c8c8c;
  margin-top: 4px;
}
.settings-sections {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.settings-card {
  padding: 20px;
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 1px 3px rgba(0,0,0,0.08);
}
.section-title {
  margin: 0 0 16px 0;
  font-size: 16px;
  font-weight: 600;
}
.setting-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 0;
  border-bottom: 1px solid #f0f0f0;
}
.setting-item:last-child {
  border-bottom: none;
}
.setting-info {
  display: flex;
  flex-direction: column;
}
.setting-label {
  font-size: 14px;
  font-weight: 500;
}
.setting-desc {
  font-size: 12px;
  color: #8c8c8c;
  margin-top: 2px;
}
.toggle {
  position: relative;
  display: inline-block;
  width: 44px;
  height: 24px;
}
.toggle input {
  opacity: 0;
  width: 0;
  height: 0;
}
.toggle-slider {
  position: absolute;
  cursor: pointer;
  inset: 0;
  background-color: #ccc;
  transition: 0.3s;
  border-radius: 24px;
}
.toggle-slider::before {
  position: absolute;
  content: "";
  height: 18px;
  width: 18px;
  left: 3px;
  bottom: 3px;
  background-color: white;
  transition: 0.3s;
  border-radius: 50%;
}
.toggle input:checked + .toggle-slider {
  background-color: #6366f1;
}
.toggle input:checked + .toggle-slider::before {
  transform: translateX(20px);
}
</style>
