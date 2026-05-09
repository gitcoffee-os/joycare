import { createApp } from 'vue';
import { createPinia } from 'pinia';
import { DesignUI } from '@gitcoffee/design-ui';
import 'virtual:uno.css';
import App from './App.vue';
import { createJoyCareRouter } from './router';
import { initJoyCare, i18n, setupRouterForInterceptors, handleUnauthorized } from './init';
import { vAuth, vLoading, vPermission } from './directives';
import { vAccess, setupHttpInterceptors, setComponentMapping } from '@gitcoffee/air-ui';
import { piniaPersistPlugin } from './utils/pinia-persist';
import { antDesignVueAdapter, setCurrentAdapter, registerAdapter } from '@gitcoffee/crudbot';
import { componentMapping as extensionComponentMapping, registerComponentMapping } from '@gitcoffee/air-engine/extension';

import * as AirCsbot from '@gitcoffee/air-engine/csbot';

const csbotComponents: Record<string, any> = {
  '/csbot/dashboard/index.vue': AirCsbot.DashboardManagement,
  '/csbot/session/index.vue': AirCsbot.SessionManagement,
  '/csbot/agent/index.vue': AirCsbot.AgentManagement,
  '/csbot/channel/index.vue': AirCsbot.ChannelManagement,
  '/csbot/ticket/index.vue': AirCsbot.TicketManagement,
  '/csbot/knowledge/index.vue': AirCsbot.KnowledgeManagement,
  '/csbot/ai/index.vue': AirCsbot.AiManagement,
  '/csbot/quickreply/index.vue': AirCsbot.QuickReplyManagement,
  '/csbot/tag/index.vue': AirCsbot.TagManagement,
};

Object.entries(csbotComponents).forEach(([path, component]) => {
  if (component) {
    registerComponentMapping(path, component);
  }
});

setComponentMapping(extensionComponentMapping);

registerAdapter(antDesignVueAdapter);
setCurrentAdapter('ant-design-vue');

async function bootstrap() {
  initJoyCare();

  const app = createApp(App);
  const pinia = createPinia();
  pinia.use(piniaPersistPlugin);

  app.use(pinia);
  app.use(i18n);
  app.use(DesignUI);

  app.directive('auth', vAuth);
  app.directive('access', vAccess);
  app.directive('loading', vLoading);
  app.directive('permission', vPermission);

  const router = createJoyCareRouter();
  app.use(router);

  setupRouterForInterceptors(router);
  setupHttpInterceptors(router, { onUnauthorized: handleUnauthorized });

  app.mount('#app');

  const loadingEl = document.getElementById('app-loading');
  if (loadingEl) {
    loadingEl.style.display = 'none';
  }
}

bootstrap().catch((err) => {
  console.error('Application bootstrap failed:', err);
});
