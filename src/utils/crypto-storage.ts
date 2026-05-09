const SECRET_KEY = '__joycare_secret__';

function encrypt(data: string): string {
  return btoa(
    encodeURIComponent(data)
      .split('')
      .map((c, i) => String.fromCharCode(c.charCodeAt(0) ^ SECRET_KEY.charCodeAt(i % SECRET_KEY.length)))
      .join('')
  );
}

function decrypt(data: string): string {
  const decoded = atob(data);
  return decodeURIComponent(
    decoded
      .split('')
      .map((c, i) => String.fromCharCode(c.charCodeAt(0) ^ SECRET_KEY.charCodeAt(i % SECRET_KEY.length)))
      .join('')
  );
}

export function encryptStorage(key: string, value: any): void {
  const raw = typeof value === 'string' ? value : JSON.stringify(value);
  try {
    localStorage.setItem(key, encrypt(raw));
  } catch {
    localStorage.setItem(key, raw);
  }
}

export function decryptStorage<T = any>(key: string): T | null {
  const data = localStorage.getItem(key);
  if (!data) return null;
  try {
    const decrypted = decrypt(data);
    try {
      return JSON.parse(decrypted) as T;
    } catch {
      return decrypted as unknown as T;
    }
  } catch {
    try {
      return JSON.parse(data) as T;
    } catch {
      return data as unknown as T;
    }
  }
}

export function removeEncryptedStorage(key: string): void {
  localStorage.removeItem(key);
}
