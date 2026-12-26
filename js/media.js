// 图片压缩、壁纸二进制存储（IndexedDB）与站点图标工具
// 通过 Canvas 将图片压缩/重编码为 JPEG Blob（限制最大宽度，避免 IndexedDB 占用过大）
function compressImage(file, options = {}) {
  const { maxWidth = 2560, quality = 0.85 } = options;
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        let { width, height } = img;
        if (width > maxWidth) {
          height = Math.round(height * (maxWidth / width));
          width = maxWidth;
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        const mime = file.type === 'image/webp' ? 'image/webp' : 'image/jpeg';
        canvas.toBlob(
          (blob) => blob ? resolve(blob) : reject(new Error('图片压缩失败')),
          mime,
          quality
        );
      };
      img.onerror = () => reject(new Error('图片加载失败'));
      img.src = e.target.result;
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

// 压缩自定义标题图片为 PNG DataURL（保留透明通道，适合 Logo 类图片）
function compressLogoImage(file, options = {}) {
  const { maxWidth = 600 } = options;
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        let { width, height } = img;
        if (width > maxWidth) {
          height = Math.round(height * (maxWidth / width));
          width = maxWidth;
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        try {
          resolve(canvas.toDataURL('image/png'));
        } catch (err) {
          reject(err);
        }
      };
      img.onerror = () => reject(new Error('图片加载失败'));
      img.src = e.target.result;
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

// IndexedDB 封装：用 Blob 直接存壁纸二进制（配额远大于 localStorage 的 5MB，且无 base64 膨胀）
const WallpaperDB = {
  _db: null,
  _initPromise: null,

  init() {
    if (this._db) return Promise.resolve(this._db);
    if (this._initPromise) return this._initPromise;
    this._initPromise = new Promise((resolve, reject) => {
      const req = indexedDB.open('LitestartWallpaper', 1);
      req.onupgradeneeded = (e) => {
        e.target.result.createObjectStore('blob', { keyPath: 'key' });
      };
      req.onsuccess = (e) => {
        this._db = e.target.result;
        resolve(this._db);
      };
      req.onerror = () => reject(req.error);
    });
    return this._initPromise;
  },

  async save(blob, key) {
    await this.init();
    return new Promise((resolve, reject) => {
      const tx = this._db.transaction('blob', 'readwrite');
      tx.objectStore('blob').put({ key: key || 'current', blob });
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  },

  async load(key) {
    await this.init();
    return new Promise((resolve, reject) => {
      const tx = this._db.transaction('blob', 'readonly');
      const req = tx.objectStore('blob').get(key || 'current');
      req.onsuccess = () => resolve(req.result ? req.result.blob : null);
      req.onerror = () => reject(req.error);
    });
  },

  async remove(key) {
    if (!this._db) {
      try { await this.init(); } catch { return; }
    }
    return new Promise((resolve, reject) => {
      const tx = this._db.transaction('blob', 'readwrite');
      tx.objectStore('blob').delete(key || 'current');
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  },

  async clear() {
    if (!this._db) {
      try { await this.init(); } catch { return; }
    }
    return new Promise((resolve, reject) => {
      const tx = this._db.transaction('blob', 'readwrite');
      tx.objectStore('blob').clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }
};

// 判断壁纸是否为远程资源（必应每日壁纸 或 http(s) URL）
function isRemoteWallpaper(data) {
  if (!data) return false;
  return data.type === 'bing_daily' || (data.url && data.url.startsWith('http'));
}

// 释放旧的 blob: URL，避免内存泄漏（每次生成新 blob URL 前调用）
function revokeBlobUrl(url) {
  if (url && url.startsWith('blob:')) {
    try { URL.revokeObjectURL(url); } catch (e) {}
  }
}

// 壁纸统一保存入口：远程资源存 localStorage，本地 Blob 存 IndexedDB
async function saveWallpaperData(data) {
  if (!data) {
    await WallpaperDB.remove().catch(() => {});
    Storage.set('ntp_custom_wallpaper', null);
    return true;
  }

  if (isRemoteWallpaper(data)) {
    await WallpaperDB.remove().catch(() => {});
    Storage.set('ntp_custom_wallpaper', data);
    return true;
  }

  let blob;
  if (data.blob instanceof Blob) {
    blob = data.blob;
  } else if (data.url && data.url.startsWith('data:')) {
    const [meta, base64] = data.url.split(',');
    const mime = meta.match(/:(.*?);/)[1];
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    blob = new Blob([bytes], { type: mime });
  } else {
    Storage.set('ntp_custom_wallpaper', data);
    return true;
  }

  try {
    await WallpaperDB.save(blob);
    const meta = {
      type: data.type,
      source: data.source,
      // 壁纸内容标识：壁纸取色缓存按它区分同一张图与换图
      mdId: Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
    };
    Storage.set('ntp_custom_wallpaper', meta);
    return true;
  } catch (e) {
    console.error('壁纸存储失败:', e);
    return false;
  }
}

// 壁纸统一加载入口：从 IndexedDB 取回 Blob，生成 blob: URL 给渲染层使用
async function loadWallpaperData() {
  const meta = Storage.get('ntp_custom_wallpaper', null);
  if (!meta) return null;

  if (isRemoteWallpaper(meta)) {
    return meta;
  }

  try {
    const blob = await WallpaperDB.load();
    if (!blob) {
      Storage.set('ntp_custom_wallpaper', null);
      return null;
    }
    return {
      type: meta.type,
      url: URL.createObjectURL(blob),
      source: meta.source,
      blob: blob
    };
  } catch (e) {
    console.error('壁纸读取失败:', e);
    return null;
  }
}
// 保留的本地壁纸：切到其它来源后仍可原样切回。
// 与「当前壁纸」分开存放，当前壁纸被替换或清除时不受影响
const LOCAL_WALLPAPER_KEY = 'local';
const LOCAL_WALLPAPER_TYPE_KEY = 'ntp_local_wallpaper_type';
let localWallpaperBlob = null;
let localWallpaperType = null;

async function loadLocalWallpaperBackup() {
  try {
    const blob = await WallpaperDB.load(LOCAL_WALLPAPER_KEY);
    if (!blob) return;
    localWallpaperBlob = blob;
    localWallpaperType = Storage.get(LOCAL_WALLPAPER_TYPE_KEY, 'image');
  } catch (e) {
    console.error('本地壁纸读取失败:', e);
  }
}

// 解析Hostname域名
function getDomain(urlStr) {
  try {
    if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(urlStr)) {
      urlStr = 'https://' + urlStr;
    }
    const url = new URL(urlStr);
    return url.hostname;
  } catch (e) {
    return '';
  }
}

// 获取网站缩略图
function getFaviconUrl(urlStr) {
  const domain = getDomain(urlStr);
  if (!domain) return '';
  return `https://api.xinac.net/icon/?url=${domain}`;
}
