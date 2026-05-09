import { defineConfig, loadEnv } from 'vite';
import vue from '@vitejs/plugin-vue';
import UnoCSS from 'unocss/vite';
import { resolve } from 'path';
import viteCompression from 'vite-plugin-compression';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd());
  const isProd = mode === 'production';

  const plugins: any[] = [
    vue(),
    UnoCSS(),
  ];

  if (isProd && env.VITE_BUILD_COMPRESS === 'gzip') {
    plugins.push(viteCompression({
      verbose: true,
      disable: false,
      threshold: 10240,
      algorithm: 'gzip',
      ext: '.gz',
    }));
  }

  if (isProd && env.VITE_BUILD_COMPRESS === 'brotli') {
    plugins.push(viteCompression({
      verbose: true,
      disable: false,
      threshold: 10240,
      algorithm: 'brotliCompress',
      ext: '.br',
    }));
  }

  return {
    base: env.VITE_GLOB_BASE_URL || '/',
    plugins,
    resolve: {
      conditions: ['development'],
      alias: {
        '@': resolve(__dirname, 'src'),
      },
    },
    server: {
      host: '0.0.0.0',
      port: Number(env.VITE_PORT) || 3100,
      allowedHosts: ['joycare.exmay.com', '127.0.0.1', 'localhost'],
      open: true,
      proxy: {
        '/api': {
          target: 'http://localhost:8080',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, ''),
        },
      },
      warmup: {
        clientFiles: ['./src/main.ts', './src/App.vue', './src/router/index.ts'],
      },
    },
    optimizeDeps: {
      include: [
        'vue',
        'vue-router',
        'pinia',
        'ant-design-vue',
        '@ant-design/icons-vue',
        'vue-i18n',
        'dayjs',
      ],
    },
    build: {
      target: 'es2022',
      cssTarget: 'chrome80',
      chunkSizeWarningLimit: 2000,
      rollupOptions: {
        output: {
          chunkFileNames: 'js/[name]-[hash].js',
          entryFileNames: 'js/[name]-[hash].js',
          assetFileNames: '[ext]/[name]-[hash].[ext]',
          manualChunks(id) {
            if (id.includes('node_modules')) {
              if (id.includes('ant-design-vue') || id.includes('@ant-design')) {
                return 'antd';
              }
              if (id.includes('vue') || id.includes('pinia') || id.includes('@vue')) {
                return 'vue';
              }
              if (id.includes('dayjs')) {
                return 'dayjs';
              }
              if (id.includes('echarts')) {
                return 'echarts';
              }
              return 'vendor';
            }
          },
        },
      },
      minify: 'terser',
      terserOptions: {
        compress: {
          drop_console: env.VITE_DROP_CONSOLE === 'true',
          drop_debugger: true,
          pure_funcs: env.VITE_DROP_CONSOLE === 'true' ? ['console.log', 'console.info'] : [],
        },
      },
      reportCompressedSize: false,
      sourcemap: !isProd,
    },
  };
});
