import type { PiniaPluginContext } from 'pinia';
import { encryptStorage, decryptStorage } from '@/utils/crypto-storage';

interface PersistOptions {
  key?: string;
  paths?: string[];
  encrypt?: boolean;
}

export function piniaPersistPlugin({ store, options }: PiniaPluginContext) {
  const persistOpts: PersistOptions | false = (options as any).persist;

  if (!persistOpts) return;

  const {
    key = store.$id,
    paths,
    encrypt = false,
  } = typeof persistOpts === 'object' ? persistOpts : {};

  const storedData = encrypt
    ? decryptStorage(key)
    : localStorage.getItem(key);

  if (storedData) {
    let parsed: any;
    try {
      parsed = typeof storedData === 'string' ? JSON.parse(storedData) : storedData;
    } catch {
      parsed = storedData;
    }

    if (paths && paths.length > 0) {
      const patch: Record<string, any> = {};
      paths.forEach((path) => {
        if (parsed && parsed[path] !== undefined) {
          patch[path] = parsed[path];
        }
      });
      store.$patch(patch);
    } else {
      store.$patch(parsed);
    }
  }

  store.$subscribe((_mutation, state) => {
    let dataToSave: any;
    if (paths && paths.length > 0) {
      dataToSave = {};
      paths.forEach((path) => {
        dataToSave[path] = (state as any)[path];
      });
    } else {
      dataToSave = { ...state };
    }

    if (encrypt) {
      encryptStorage(key, dataToSave);
    } else {
      localStorage.setItem(key, JSON.stringify(dataToSave));
    }
  });
}
