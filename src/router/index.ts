import { createRouter, createWebHistory } from 'vue-router';
import type { RouteRecordRaw } from 'vue-router';
import {
  setupRouterGuard,
  PageEnum,
} from '@gitcoffee/air-ui';
import {
  Login,
  Register,
  ForgotPassword,
  Lock,
  OAuth2Callback,
} from '@gitcoffee/account-ui';
import { getAirEngineRoutes } from '@gitcoffee/air-engine/routes';
import AppLayout from '../layouts/AppLayout.vue';

const SettingsView = () => import('../views/SettingsView.vue');
const ProfileView = () => import('../views/ProfileView.vue');
const ExceptionView = () => import('../views/ExceptionView.vue');

const businessRoutes: RouteRecordRaw[] = getAirEngineRoutes(['csbot']);

const routes: RouteRecordRaw[] = [
  {
    path: PageEnum.BASE_LOGIN,
    name: 'Login',
    component: Login,
    meta: { title: '登录', public: true, ignoreAuth: true },
  },
  {
    path: PageEnum.BASE_REGISTER,
    name: 'Register',
    component: Register,
    meta: { title: '注册', public: true, ignoreAuth: true },
  },
  {
    path: '/forgot-password',
    name: 'ForgotPassword',
    component: ForgotPassword,
    meta: { title: '忘记密码', public: true, ignoreAuth: true },
  },
  {
    path: '/lock',
    name: 'Lock',
    component: Lock,
    meta: { title: '锁屏', public: true, ignoreAuth: true },
  },
  {
    path: '/oauth2/callback',
    name: 'OAuth2Callback',
    component: OAuth2Callback,
    meta: { title: 'OAuth2 授权回调', public: true, ignoreAuth: true },
  },
  {
    path: '/dashboard',
    redirect: '/csbot/dashboard',
  },
  {
    path: '/',
    component: AppLayout,
    redirect: '/csbot/dashboard',
    meta: { requiresAuth: true },
    children: [
      {
        path: 'settings',
        name: 'Settings',
        component: SettingsView,
        meta: { title: '系统设置', icon: 'SettingOutlined' },
      },
      {
        path: 'profile',
        name: 'Profile',
        component: ProfileView,
        meta: { title: '个人中心', icon: 'UserOutlined', hideMenu: true },
      },
      ...businessRoutes,
    ],
  },
  {
    path: '/exception/:status',
    name: 'Exception',
    component: ExceptionView,
    meta: { title: '异常页面', public: true },
  },
];

export function createJoyCareRouter() {
  const router = createRouter({
    history: createWebHistory(),
    routes,
    strict: true,
    scrollBehavior: () => ({ left: 0, top: 0 }),
  });

  setupRouterGuard(router);

  return router;
}

export default createJoyCareRouter;
