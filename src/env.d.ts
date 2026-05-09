/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_PORT: string;
  readonly VITE_GLOB_APP_TITLE: string;
  readonly VITE_GLOB_SHORT_NAME: string;
  readonly VITE_GLOB_API_URL: string;
  readonly VITE_USE_MOCK: string;
  readonly VITE_HTTP_CLIENT: 'fetch' | 'axios' | 'uniapp';
  readonly VITE_BUILD_COMPRESS: 'none' | 'gzip' | 'brotli';
  readonly VITE_DROP_CONSOLE: string;
  readonly VITE_GLOB_UPLOAD_URL: string;
  readonly VITE_GLOB_BASE_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

import 'pinia';
