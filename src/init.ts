import { updateAirConfig, i18n, initPreferences } from '@gitcoffee/air-ui';
import { registerCommand } from '@gitcoffee/air-ui';
import { initApiClient, setTokenGetter } from '@gitcoffee/api';
import type { AirAction, AirPreferences, DeepPartial } from '@gitcoffee/air-ui';
import { useAirUserStore } from '@gitcoffee/air-ui';
import type { Router } from 'vue-router';
import { Modal } from '@gitcoffee/design-ui';

export { i18n };

const APP_ID = 'joycare';

const overridesPreferences: DeepPartial<AirPreferences> = {
  app: {
    name: import.meta.env.VITE_GLOB_APP_TITLE || '悦客',
    accessMode: 'frontend',
    loginExpiredMode: 'page',
    enableRefreshToken: false,
    defaultHomePath: '/csbot/dashboard',
    dynamicTitle: true,
    compact: false,
    contentCompact: 'wide',
    layout: 'sidebar-nav',
    locale: 'zh',
    navigationStyle: 'rounded',
  },
  theme: {
    mode: 'system',
    style: 'default',
  },
  watermark: {
    enable: false,
    content: '',
  },
  lockScreen: {
    enable: true,
    idleTimeout: 15 * 60 * 1000,
  },
};

let appRouter: Router | null = null;
let loginExpiredModalVisible = false;

export function initJoyCare() {
  const env = import.meta.env.PROD ? 'prod' : 'dev';
  const appVersion = '1.0.0';
  const namespace = `${APP_ID}-${appVersion}-${env}`;

  initPreferences({
    namespace,
    overrides: overridesPreferences,
  });

  initApiClientConfig();

  updateAirConfig({
    appName: '悦客',
    appCode: APP_ID,
    tenant: {
      enabled: true,
      defaultTenantId: '1',
      storageKey: `${APP_ID}-tenant-id`,
      routePrefix: false,
    },
  });

  registerAppCommands();
}

export function setupRouterForInterceptors(router: Router) {
  appRouter = router;
}

function initApiClientConfig() {
  const apiUrl = import.meta.env.VITE_GLOB_API_URL || '/api';
  const httpClient = import.meta.env.VITE_HTTP_CLIENT || 'fetch';

  setTokenGetter(() => {
    const userStore = useAirUserStore();
    return userStore.getToken || null;
  });

  initApiClient({
    baseUrl: apiUrl,
    adapterType: httpClient as any,
    autoDetect: !httpClient,
    headers: {
      'App-Id': APP_ID,
    },
  } as any);
}

export function handleUnauthorized() {
  const userStore = useAirUserStore();
  const token = userStore.getToken;

  if (!token) {
    redirectToLogin();
    return;
  }

  if (loginExpiredModalVisible) return;
  loginExpiredModalVisible = true;

  Modal.confirm({
    title: '登录已过期',
    content: '您的登录凭证已过期，请重新登录',
    okText: '重新登录',
    cancelText: '取消',
    onOk: () => {
      loginExpiredModalVisible = false;
      userStore.setToken(undefined);
      redirectToLogin();
    },
    onCancel: () => {
      loginExpiredModalVisible = false;
    },
  });
}

function redirectToLogin() {
  if (appRouter) {
    appRouter.push('/login');
  } else {
    window.location.href = '/login';
  }
}

function registerAppCommands() {
  registerCommand({
    trigger: '会话',
    description: '跳转到会话管理页面',
    handler: async () => [
      {
        id: `nav-session-${Date.now()}`,
        type: 'navigate',
        label: '跳转到会话管理',
        params: { path: '/csbot/session' },
      } as AirAction,
    ],
    examples: ['会话管理', '查看会话', '打开会话列表'],
  });

  registerCommand({
    trigger: '坐席',
    description: '跳转到坐席管理页面',
    handler: async () => [
      {
        id: `nav-agent-${Date.now()}`,
        type: 'navigate',
        label: '跳转到坐席管理',
        params: { path: '/csbot/agent' },
      } as AirAction,
    ],
    examples: ['坐席管理', '查看坐席', '打开坐席列表'],
  });

  registerCommand({
    trigger: '工单',
    description: '跳转到工单管理页面',
    handler: async () => [
      {
        id: `nav-ticket-${Date.now()}`,
        type: 'navigate',
        label: '跳转到工单管理',
        params: { path: '/csbot/ticket' },
      } as AirAction,
    ],
    examples: ['工单管理', '查看工单', '打开工单列表'],
  });

  registerCommand({
    trigger: '知识库',
    description: '跳转到知识库页面',
    handler: async () => [
      {
        id: `nav-knowledge-${Date.now()}`,
        type: 'navigate',
        label: '跳转到知识库',
        params: { path: '/csbot/knowledge' },
      } as AirAction,
    ],
    examples: ['知识库', '查看知识库', '打开知识库'],
  });

  registerCommand({
    trigger: 'AI客服',
    description: '跳转到AI客服页面',
    handler: async () => [
      {
        id: `nav-ai-${Date.now()}`,
        type: 'navigate',
        label: '跳转到AI客服',
        params: { path: '/csbot/ai' },
      } as AirAction,
    ],
    examples: ['AI客服', '查看AI客服', '打开AI客服'],
  });
}
