// 主题模式、MD3 动态配色、主题图标、顶栏按钮与时间
// ===== 主题模式（跟随系统 / 浅色 / 深色）=====
const THEME_KEY = 'ntp_theme';
const themeOptionEls = document.querySelectorAll('.theme-option');

// 'auto' 时按系统偏好解析成实际生效的主题
function resolveTheme(pref) {
  if (pref === 'light' || pref === 'dark') return pref;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

// ===== MD3 动态配色（material-color-utilities / HCT）=====
// 整个模块必须排在 applyTheme 之前：applyTheme 会调用 renderMdSwatches，
// 若这些 const 声明在后面就会触发 TDZ（Cannot access 'mdSwatches' before initialization）
const MCU_API = window.MCU || null;
// 三种模式：off=原版配色；wallpaper=从壁纸提取种子色；custom=自定义种子色。
// 同时生成浅色/深色两套 scheme，注入与现有 CSS 变量同名的变量，
// 不改变任何现有变量名与选择器结构（最小侵入）。
const MD_MODE_KEY = 'ntp_md_color_mode';   // wallpaper | custom | off
const MD_PREV_MODE_KEY = 'ntp_md_prev_mode'; // 进入壁纸取色前的模式，用于关闭开关时还原
const MD_BG_OFF_MODE_KEY = 'ntp_md_bg_off_mode'; // 自适应主题色因背景不可用被禁用期间的手动配色（custom | off）
const MD_SEED_KEY = 'ntp_md_seed';         // 自定义种子色（hex，如 #6750a4）
const toggleMdDynamic = document.getElementById('toggle-md-dynamic');
const mdHueSlider = document.getElementById('md-hue-slider');
const mdCustomPanel = document.getElementById('md-custom-panel');
const mdSwatches = document.querySelectorAll('.md-swatch');
const mdSwatchCustom = document.querySelector('.md-swatch-custom');
const btnOpenColorModal = document.getElementById('btn-open-color-modal');
const btnCloseColorModal = document.getElementById('btn-close-color-modal');

// 预设色板渲染：不直接铺种子色（饱和原色刺眼、不符合 MD 观感），
// 而是按当前明暗主题取该色相的 tonal 结果：
//   卡片下半 = primaryContainer，中央圆点 = onPrimaryContainer，上半固定为白
let lastSwatchKey = '';
let lastCustomSwatchKey = '';
function renderMdSwatches() {
  const api = MCU_API;
  if (!api) return;
  const dark = document.documentElement.getAttribute('data-theme') === 'dark';
  if (mdSwatchCustom && mdSwatchCustom.classList.contains('active')) {
    const customSeed = getMdSeed();
    const customKey = (dark ? 'dark' : 'light') + '|' + customSeed;
    if (customKey !== lastCustomSwatchKey) {
      lastCustomSwatchKey = customKey;
      try {
        const scheme = mdScheme(api.argbFromHex(customSeed), dark);
        mdSwatchCustom.style.setProperty('--swatch-c1', api.hexFromArgb(scheme.primary));
        mdSwatchCustom.style.setProperty('--swatch-c2', api.hexFromArgb(scheme.primaryContainer));
        mdSwatchCustom.style.setProperty('--swatch-c3', api.hexFromArgb(scheme.secondaryContainer));
      } catch (e) { /* 配色工具未就绪时保持原样 */ }
    }
  }
  const swatchKey = (dark ? 'dark' : 'light') + '|' +
    Array.prototype.map.call(mdSwatches, (sw) => sw.getAttribute('data-seed') || '').join(',');
  if (swatchKey === lastSwatchKey) return;
  lastSwatchKey = swatchKey;
  mdSwatches.forEach((sw) => {
    const seed = sw.getAttribute('data-seed');
    if (!seed) return;
    try {
      const seedArgb = api.argbFromHex(seed);
      const scheme = mdScheme(seedArgb, dark);
      sw.style.setProperty('--swatch-c1', api.hexFromArgb(scheme.primary));
      sw.style.setProperty('--swatch-c2', api.hexFromArgb(scheme.primaryContainer));
      sw.style.setProperty('--swatch-c3', api.hexFromArgb(scheme.secondaryContainer));
    } catch (e) { /* 配色工具未就绪时保持原样 */ }
  });
}

/* MD3E (specVersion 2025) TonalSpot 配色方案，按种子色与明暗缓存 */
const MD_SPEC_VERSION = '2025';
const MD_SCHEME_CACHE = new Map();
function mdScheme(seedArgb, dark) {
  const key = seedArgb + (dark ? '|d' : '|l');
  let scheme = MD_SCHEME_CACHE.get(key);
  if (!scheme) {
    scheme = new MCU_API.SchemeTonalSpot(MCU_API.Hct.fromInt(seedArgb), dark, 0.0, MD_SPEC_VERSION);
    if (MD_SCHEME_CACHE.size > 32) MD_SCHEME_CACHE.clear();
    MD_SCHEME_CACHE.set(key, scheme);
  }
  return scheme;
}

/* MD3E 颜色角色到全局 CSS 变量的映射 */
function mdBuildVarText(scheme, dark) {
  const c = (role) => MCU_API.hexFromArgb(scheme[role]);
  /* MD3 状态层叠加：将 on-role 以指定不透明度混合在基色角色之上（hover 8%） */
  const layer = (baseRole, onRole, alpha) => {
    const b = scheme[baseRole], o = scheme[onRole];
    if (b == null || o == null) return c(baseRole);
    const ch = (argb, shift) => (argb >> shift) & 0xff;
    const mix = (shift) => Math.round(ch(b, shift) * (1 - alpha) + ch(o, shift) * alpha);
    const argb = (255 << 24) | (mix(16) << 16) | (mix(8) << 8) | mix(0);
    return MCU_API.hexFromArgb(argb >>> 0);
  };
  const vars = {
    /* 表面层：遵循 MD3E 五级容器海拔 */
    '--fill-color': c(dark ? 'surfaceContainer' : 'surface'),
    '--fill-popup-color': c(dark ? 'surfaceContainerHigh' : 'surfaceContainerLow'),
    '--neutral-layer-floating': c(dark ? 'surfaceContainerHigh' : 'surfaceContainerLow'),
    '--neutral-layer-floating-hover': c(dark ? 'surfaceContainerHighest' : 'surfaceContainerHigh'),
    '--plain-quicklink-bg': c('surfaceContainerHigh'),
    '--quicklink-bg': c(dark ? 'surfaceContainerHigh' : 'surfaceContainerLow'),
    '--plain-quicklink-hover-bg': dark ? c('surfaceContainerHighest') : layer('surfaceContainerHigh', 'onSurface', 0.08),
    '--search-box-glow': c('primary') + (dark ? '24' : '38'),
    '--search-box-hover-bg': c(dark ? 'surfaceContainerHighest' : 'surfaceContainer'),
    '--quicklink-glow': c('primary') + (dark ? '24' : '38'),
    '--modal-bg': c(dark ? 'surfaceContainerHigh' : 'surfaceContainerLow'),
    '--modal-card-bg': dark ? layer('surfaceContainerHighest', 'onSurface', 0.06) : c('surfaceContainerHigh'),
    '--settings-panel-bg': c(dark ? 'surfaceContainerLow' : 'surfaceContainerHigh'),
    '--settings-card-bg': c(dark ? 'surfaceContainerHigh' : 'surfaceContainerLow'),
    '--settings-card-hover': c(dark ? 'surfaceContainerHighest' : 'surfaceContainer'),
    '--switch-knob-bg': c(dark ? 'surfaceContainerLow' : 'surfaceContainerLowest'),
    '--switch-track-off-bg': c('surfaceContainerHighest'),
    /* 状态层填充：基于 primary 的透明叠加（浅色档位避开面板底色） */
    '--neutral-fill-rest': c('primary') + (dark ? '1A' : '2E'),
    '--neutral-fill-rest-active': c('primary') + (dark ? '0F' : '1F'),
    '--neutral-fill-hover': c('primary') + (dark ? '29' : '3D'),
    '--neutral-fill-hover-active': c('primary') + (dark ? '1A' : '2E'),
    '--suggestion-bg': c(dark ? 'surfaceContainerHigh' : 'surfaceContainerLow'),
    '--suggestion-text-color': c(dark ? 'primaryFixed' : 'onPrimaryContainer'),
    '--suggestion-hover': c(dark ? 'surfaceContainerHighest' : 'surfaceContainerHigh'),
    '--input-bg': c(dark ? 'surfaceContainerLow' : 'surfaceContainerHighest'),
    '--enhanced-visibility-bg': c('surface') + (dark ? '73' : '99'),
    '--enhanced-visibility-bg-hover': c('surface') + (dark ? 'A6' : 'C7'),
    '--enhanced-visibility-logo-bg': c('surface') + (dark ? '99' : 'B8'),
    '--input-rest-bg': dark ? layer('surfaceContainerHighest', 'onSurface', 0.06) : c('surfaceContainerHighest'),
    '--input-hover-bg': layer('surfaceContainerHighest', 'onSurface', dark ? 0.11 : 0.05),
    '--input-active-bg': layer('surfaceContainerHighest', 'primary', dark ? 0.18 : 0.14),
    '--input-focus-bg': c(dark ? 'surfaceContainerHighest' : 'surfaceContainerHigh'),
    '--input-focus-border': c('primary') + (dark ? '40' : '33'),
    '--settings-thumb-bg': c('surfaceContainer'),
    /* 描边 */
    '--settings-card-border': c('outlineVariant'),
    '--settings-thumb-border': c('outlineVariant'),
    '--scrollbar-thumb': c('onSurface') + (dark ? '3D' : '38'),
    '--scrollbar-thumb-hover': c('onSurface') + (dark ? '66' : '61'),
    /* 文字 */
    '--neutral-foreground-rest': c('onSurface'),
    '--neutral-foreground-secondary': c('onSurfaceVariant'),
    '--settings-text-primary': c('onSurface'),
    '--settings-text-secondary': c('onSurfaceVariant'),
    '--placeholder-color': c('onSurfaceVariant') + (dark ? '99' : '94'),
    '--logo-color': c('onSurfaceVariant'),
    /* 强调色 */
    '--accent-foreground-rest': c('primary'),
    '--action-text-color': c('primary'),
    '--theme-icon-strong': c('primary'),
    '--theme-icon-soft': scheme.primaryPalette
      ? MCU_API.hexFromArgb(scheme.primaryPalette.tone(dark ? 30 : 65))
      : c('primary'),
    '--about-title-gradient': 'linear-gradient(100deg, ' + c('primary') + ' 0%, ' +
      (scheme.primaryPalette ? MCU_API.hexFromArgb(scheme.primaryPalette.tone(dark ? 95 : 58)) : c('primary')) +
      ' 50%, ' + c('primary') + ' 100%)',
    '--about-badge-bg': c('primary') + (dark ? '12' : '14'),
    '--drop-overlay-bg': (scheme.primaryPalette
      ? MCU_API.hexFromArgb(scheme.primaryPalette.tone(dark ? 8 : 12))
      : c('surface')) + 'DF',
    '--drop-overlay-fg': scheme.primaryPalette
      ? MCU_API.hexFromArgb(scheme.primaryPalette.tone(95))
      : c('onSurface'),
    /* 按钮与控件 */
    '--btn-secondary-bg': c('secondaryContainer'),
    '--btn-secondary-hover': layer('secondaryContainer', 'onSecondaryContainer', 0.08),
    '--btn-neutral-bg': dark ? layer('surfaceContainerHighest', 'onSurface', 0.06) : c('surfaceContainerHighest'),
    '--btn-neutral-hover': layer('surfaceContainerHighest', 'onSurface', dark ? 0.11 : 0.05),
    '--md-hue-thumb': c('primary'),
    '--btn-primary-bg': c('primary'),
    '--btn-primary-text': c('onPrimary'),
    '--btn-primary-hover': layer('primary', 'onPrimary', 0.08),
    /* 语义色 */
    '--btn-danger-color': c('error'),
    '--btn-danger-hover': c('error') + '14'
  };
  return ':root[data-theme="' + (dark ? 'dark' : 'light') + '"]{' +
    Object.entries(vars).map(([k, v]) => k + ':' + v).join(';') + '}';
}

/* HCT 空间色相与种子色互转（C=48 对应 MCU Score 目标彩度，T=50） */
const MD_HUE_CHROMA = 48;
const MD_HUE_TONE = 50;
function mdHueToSeed(h) {
  const hue = ((Number(h) % 360) + 360) % 360;
  if (!MCU_API) return MD_DEFAULT_SEED;
  return MCU_API.hexFromArgb(MCU_API.Hct.from(hue, MD_HUE_CHROMA, MD_HUE_TONE).toInt());
}

function mdSeedToHue(hex) {
  if (!MCU_API) return 220;
  try {
    const hct = MCU_API.Hct.fromInt(MCU_API.argbFromHex(hex));
    return hct.chroma < 2 ? 0 : Math.round(hct.hue) % 360;
  } catch (e) {
    return 220;
  }
}

let mdWallpaperAvailable = true;
// 壁纸不可用时「动态颜色」开关整行置灰且不可交互
function syncMdWallpaperOption(available) {
  mdWallpaperAvailable = available;
  if (!toggleMdDynamic) return;
  const row = toggleMdDynamic.closest('.setting-row');
  if (!row) return;
  row.classList.toggle('disabled', !available);
  if (available) row.removeAttribute('inert');
  else row.setAttribute('inert', '');
}

// 选出用于取色的壁纸 <img>：优先背景图，其次预览图
function pickWallpaperImageEl() {
  return [
    document.getElementById('bg-image'),
    document.querySelector('#wallpaper-preview-container img')
  ].find(img => img && img.src) || null;
}

// 以 crossOrigin="anonymous" 重新加载同一 URL，保证 canvas 可读像素。
// blob:/data: 本地资源直接复用原图，无需重复加载。
function loadImageForSampling(url) {
  if (!url) return Promise.reject(new Error('empty url'));
  if (/^(blob:|data:)/i.test(url)) {
    const img = pickWallpaperImageEl();
    if (img && img.complete && img.naturalWidth > 0) return Promise.resolve(img);
    return Promise.reject(new Error('local image not ready'));
  }
  return new Promise((resolve, reject) => {
    const img = new Image();
    // 两次尝试：CORS 失败时退回不带 crossOrigin 的普通加载
    // （此时 canvas 会被污染，取色仍会失败，但至少能给出明确日志）
    img.crossOrigin = 'anonymous';
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('load error: ' + url));
    img.src = url;
  });
}

// 应用 MD 配色：生成浅/深两套 scheme 并注入 <style>
// 取色结果缓存：图片 URL → ARGB，避免重复量化开销
// 默认种子色 = 中性灰（与色板「淡蓝」预设同值）
const MD_DEFAULT_SEED = '#5f6368';
function getMdSeed() { return Storage.get(MD_SEED_KEY, MD_DEFAULT_SEED); }

const MD_SEED_CACHE = new Map();
// 取色算法变更时递增此值，使旧结果失效
const MD_SEED_CACHE_VERSION = 3;
const mdSeedCacheKey = (url) => MD_SEED_CACHE_VERSION + '|' + url;

// 壁纸取色的持久缓存：壁纸标识 → 种子色，跨会话复用，命中即无需采样
const MD_WALLPAPER_SEED_KEY = 'ntp_md_wallpaper_seed';

// 当前明暗主题对应的内置默认壁纸路径
function getDefaultWallpaperUrl() {
  return document.documentElement.getAttribute('data-theme') === 'dark'
    ? 'img/wallpaper_d.webp'
    : 'img/wallpaper_l.webp';
}

// 壁纸标识：内置壁纸按明暗区分；远程壁纸按 URL（URL 不变即同一张图）；本地壁纸取保存时生成的内容标识
function mdWallpaperSeedId() {
  const meta = Storage.get('ntp_custom_wallpaper', null);
  if (!meta) return document.documentElement.getAttribute('data-theme') === 'dark' ? 'default-dark' : 'default-light';
  if (isRemoteWallpaper(meta) && meta.url) return 'url|' + meta.url;
  return 'local|' + (meta.mdId || 'legacy');
}

// 内置壁纸的取色结果（浅色 img/wallpaper_l.webp、深色 img/wallpaper_d.webp）
const MD_DEFAULT_WALLPAPER_SEEDS = {
  'default-light': '#9ec1d5',
  'default-dark': '#2e65a1'
};

function readMdWallpaperSeed(id) {
  const rec = Storage.get(MD_WALLPAPER_SEED_KEY, null);
  if (rec && rec.v === MD_SEED_CACHE_VERSION && rec.id === id && rec.seed) return rec.seed;
  if (MD_DEFAULT_WALLPAPER_SEEDS[id]) return MD_DEFAULT_WALLPAPER_SEEDS[id];
  return null;
}

// 采样结果落盘：壁纸在采样期间被换掉时丢弃，避免旧结果覆盖新壁纸的缓存
function storeMdWallpaperSeed(id, seedHex) {
  if (id !== mdWallpaperSeedId()) return;
  Storage.set(MD_WALLPAPER_SEED_KEY, { v: MD_SEED_CACHE_VERSION, id: id, seed: seedHex });
}
// 上次已应用的配色标识，避免重复重建样式表
let lastMdAppliedKey = '';
// 背景进入动画计时器：控制搜索框阴影的出现时机

/* 壁纸取色：按原宽高比缩放到最大边 128px，使用 MCU QuantizerCelebi(128) + Score 评选种子色 */
function sampleImageColor(img) {
  const api = MCU_API;
  if (!api || !img) return null;
  const MAX_DIM = 128;
  const nw = img.naturalWidth || img.width || MAX_DIM;
  const nh = img.naturalHeight || img.height || MAX_DIM;
  const scale = Math.min(1, MAX_DIM / Math.max(nw, nh));
  const w = Math.max(1, Math.round(nw * scale));
  const h = Math.max(1, Math.round(nh * scale));
  let canvas, ctx;
  try {
    canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return null;
    ctx.drawImage(img, 0, 0, w, h);
  } catch (e) {
    return null;
  }
  const data = ctx.getImageData(0, 0, w, h).data;
  const pixels = [];
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] < 255) continue;
    pixels.push(((255 << 24) | (data[i] << 16) | (data[i + 1] << 8) | data[i + 2]) >>> 0);
  }
  if (!pixels.length) return null;
  try {
    const quantized = api.QuantizerCelebi.quantize(pixels, 128);
    const ranked = api.Score.score(quantized, {
      desired: 1,
      fallbackColorARGB: api.argbFromHex(MD_DEFAULT_SEED),
      filter: true
    });
    return ranked && ranked.length ? ranked[0] : null;
  } catch (e) {
    return null;
  }
}

function applyMdColor() {
  const storedMode = Storage.get(MD_MODE_KEY, 'wallpaper');
  // 模式优先级：wallpaper（壁纸取色，不可用时回退原生黑白主题） / custom（色板种子色） / off（原生黑白主题）
  let wallpaperAvailable = false;
  let isVideoWallpaper = false;
  try {
    wallpaperAvailable = !!bgEnabled;
    isVideoWallpaper = !!(customWallpaperData
      ? customWallpaperData.type === 'video'
      : Storage.get('ntp_custom_wallpaper', null)?.type === 'video');
  } catch (e) {
    // 初始化阶段 bgEnabled 尚未声明，退回读取存储值
    wallpaperAvailable = !!Storage.get('ntp_bg_enabled', true);
    isVideoWallpaper = Storage.get('ntp_custom_wallpaper', null)?.type === 'video';
  }
  wallpaperAvailable = wallpaperAvailable && !isVideoWallpaper;
  let mode;
  if (storedMode === 'wallpaper') {
    if (wallpaperAvailable) {
      mode = 'wallpaper';
      Storage.remove(MD_BG_OFF_MODE_KEY);
    } else {
      mode = Storage.get(MD_BG_OFF_MODE_KEY, 'off') === 'custom' ? 'custom' : 'off';
    }
  } else {
    mode = storedMode === 'custom' ? 'custom' : 'off';
  }
  // 非壁纸取色时同步记录当前模式，保证关闭开关时能还原到同一档
  if (storedMode !== 'wallpaper' && Storage.get(MD_PREV_MODE_KEY) !== storedMode) {
    Storage.set(MD_PREV_MODE_KEY, storedMode);
  }
  syncMdWallpaperOption(wallpaperAvailable);
  if (toggleMdDynamic) toggleMdDynamic.checked = (storedMode === 'wallpaper');
  let styleEl = document.getElementById('md-color-style');
  if (mode === 'off' || !MCU_API) {
    // 默认模式：不接管配色，回到页面原生黑白主题
    styleEl?.remove();
    document.documentElement.removeAttribute('data-md-color');
    // 清空缓存键：否则回到 off 前的同一个配色时会被判为「已应用」而跳过重建
    lastMdAppliedKey = '';
    mdSwatches.forEach((sw) => sw.classList.toggle('active', sw.getAttribute('data-mode') === 'off'));
    renderMdSwatches();
    return;
  }

  const build = (seedArgb) => {
    // 同一份配色不重复生成：applyMdColor 会被主题切换、壁纸切换等多处调用
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const applyKey = mode + '|' + seedArgb + '|' + (isDark ? 'dark' : 'light');
    if (applyKey === lastMdAppliedKey) return;
    lastMdAppliedKey = applyKey;
    // 只生成当前主题的变量段；另一主题在切换时重新生成
    const css = mdBuildVarText(mdScheme(seedArgb, isDark), isDark);
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'md-color-style';
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = css;
    // 给 :root 打标记，供 .input 等「仅 MD 下生效」的规则使用
    document.documentElement.setAttribute('data-md-color', 'on');
  };

  if (mode === 'wallpaper') {
    // 从当前壁纸图片提取种子色。
    // 关键：远程图（必应每日、自定义在线链接）若直接用页面上的 <img> 取像素，
    // canvas 会被标记为「污染」(tainted)，getImageData 抛 SecurityError 后静默失败。
    // 因此远程 URL 一律用 crossOrigin="anonymous" 的临时 Image 重新加载一次再取色。
    const fallback = getMdSeed();
    const sourceImg = pickWallpaperImageEl();
    const seedId = mdWallpaperSeedId();
    const storedSeed = readMdWallpaperSeed(seedId);

    const sampleWallpaper = () => {
      if (!sourceImg || !sourceImg.src) {
        build(MCU_API.argbFromHex(fallback));
        return;
      }
      // 用 src 而不是 currentSrc：后者指向当前已加载完成的资源，
      // 新图尚未下载完时仍是上一张的地址
      const url = sourceImg.src || sourceImg.currentSrc;
      const cacheKey = mdSeedCacheKey(url);
      const cached = MD_SEED_CACHE.get(cacheKey);
      if (cached !== undefined) {
        build(cached);
        return;
      }
      loadImageForSampling(url).then(
        img => sampleImageColor(img) ?? MCU_API.argbFromHex(fallback),
        () => { throw new Error('image reload failed'); }
      ).then(
        argb => {
          if (MD_SEED_CACHE.size > 32) MD_SEED_CACHE.clear();
          MD_SEED_CACHE.set(cacheKey, argb);
          storeMdWallpaperSeed(seedId, MCU_API.hexFromArgb(argb));
          build(argb);
        },
        err => {
          console.warn('壁纸取色失败，回退默认色:', err);
          // 失败结果同样缓存，避免反复重试
          if (MD_SEED_CACHE.size > 32) MD_SEED_CACHE.clear();
          MD_SEED_CACHE.set(cacheKey, MCU_API.argbFromHex(fallback));
          build(MCU_API.argbFromHex(fallback));
        }
      );
    };
    // 取色是同步重活，推迟到背景进入动画（1.3s + 渐显 0.6s）之后再执行，
    // 避免与遮罩动画争抢主线程
    const scheduleSampling = () => {
      if (typeof requestIdleCallback === 'function') {
        requestIdleCallback(sampleWallpaper, { timeout: 2000 });
      } else {
        setTimeout(sampleWallpaper, 0);
      }
    };
    if (storedSeed) {
      // 命中持久缓存：直接按上次的种子色上色，不采样
      build(MCU_API.argbFromHex(storedSeed));
    } else {
      setTimeout(scheduleSampling, 1500);
    }
  } else {
    build(MCU_API.argbFromHex(getMdSeed()));
  }

  // 遵循壁纸取色时取消全部色板选中态并收起自定义滑块，保持色板可直接点选
  if (mode === 'wallpaper') {
    mdSwatches.forEach((sw) => sw.classList.remove('active'));
    setCustomPanelOpen(false);
    renderMdSwatches();
    return;
  }

  // 选中态：命中等价预设色 -> 该色块选中；否则（滑块调出来的色）高亮末位自定义卡片
  if (mdSwatches.length) {
    const seed = getMdSeed().toLowerCase();
    let matched = false;
    mdSwatches.forEach((sw) => {
      const s = sw.getAttribute('data-seed');
      const isMatch = !!s && s.toLowerCase() === seed;
      if (isMatch) matched = true;
      sw.classList.toggle('active', isMatch);
    });
    if (mdSwatchCustom) mdSwatchCustom.classList.toggle('active', !matched);
    if (!matched) setCustomPanelOpen(true);
  }
  renderMdSwatches();
}

// 自适应主题色因背景不可用被禁用时，手动选色只写入临时回退状态，不改变自适应开关本身
function setManualMdMode(targetMode) {
  if (Storage.get(MD_MODE_KEY, 'wallpaper') === 'wallpaper' && !mdWallpaperAvailable) {
    Storage.set(MD_BG_OFF_MODE_KEY, targetMode);
  } else {
    Storage.set(MD_MODE_KEY, targetMode);
  }
}

// 滑块拖动：实时重着色（rAF 合帧），松手才落盘
if (mdHueSlider) {
  let raf = null;
  mdHueSlider.addEventListener('input', () => {
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      const seed = mdHueToSeed(Number(mdHueSlider.value));
      Storage.set(MD_SEED_KEY, seed);
      setManualMdMode('custom');
      applyMdColor();
    });
  });
  mdHueSlider.addEventListener('change', () => {
    applyMdColor();
  });
}

function setCustomPanelOpen(open) {
  if (!mdCustomPanel || !mdSwatchCustom) return;
  mdSwatchCustom.setAttribute('aria-expanded', open ? 'true' : 'false');
  setPanelItemVisible(mdCustomPanel, open, { clipPath: 'inset(0 -8px)' });
}
mdSwatchCustom?.addEventListener('click', (e) => {
  e.stopPropagation();
  if (mdSwatchCustom.classList.contains('active')) {
    const open = mdSwatchCustom.getAttribute('aria-expanded') !== 'true';
    if (open && mdHueSlider) mdHueSlider.value = mdSeedToHue(getMdSeed());
    setCustomPanelOpen(open);
    return;
  }
  const hue = mdSeedToHue(getMdSeed());
  const seed = mdHueToSeed(hue);
  Storage.set(MD_SEED_KEY, seed);
  setManualMdMode('custom');
  if (mdHueSlider) mdHueSlider.value = hue;
  setCustomPanelOpen(true);
  applyMdColor();
});

// 预设色板：点击即以该颜色为种子色；「默认」卡回到原生黑白主题
mdSwatches.forEach(sw => {
  if (sw.hasAttribute('data-custom')) return;
  sw.addEventListener('click', () => {
    if (sw.getAttribute('data-mode') === 'off') {
      setManualMdMode('off');
      setCustomPanelOpen(false);
      applyMdColor();
      return;
    }
    Storage.set(MD_SEED_KEY, sw.getAttribute('data-seed'));
    setManualMdMode('custom');
    if (mdHueSlider) mdHueSlider.value = mdSeedToHue(sw.getAttribute('data-seed'));
    setCustomPanelOpen(false);
    applyMdColor();
  });
});

// 壁纸切换后的取色触发（供 commitWallpaperAsActive 与图片 load 两路调用）
function refreshMdColorFromWallpaper() {
  if (typeof applyMdColor !== 'function') return;
  if (Storage.get(MD_MODE_KEY, 'wallpaper') !== 'wallpaper') return;
  // 等下一帧，确保 renderWallpaper 已把新 src 写到 <img> 上
  requestAnimationFrame(() => {
    const img = pickWallpaperImageEl();
    if (img && img.src) {
      // 新 URL 未进入缓存：清掉旧缓存项无关紧要，按 URL 取即可
      MD_SEED_CACHE.delete(mdSeedCacheKey(img.src || img.currentSrc));
    }
    applyMdColor();
  });
}

// 动态颜色开关：开启时从壁纸取色，关闭时回到色板选定的模式
toggleMdDynamic?.addEventListener('change', () => {
  if (toggleMdDynamic.checked && !mdWallpaperAvailable) {
    toggleMdDynamic.checked = false;
    return;
  }
  if (toggleMdDynamic.checked) {
    // 记录进入壁纸取色前的模式，关闭开关时原样还原（含「默认」这一档）
    const cur = Storage.get(MD_MODE_KEY, 'wallpaper');
    if (cur !== 'wallpaper') Storage.set(MD_PREV_MODE_KEY, cur);
    Storage.set(MD_MODE_KEY, 'wallpaper');
  } else {
    const prev = Storage.get(MD_PREV_MODE_KEY, 'off');
    Storage.set(MD_MODE_KEY, prev === 'off' ? 'off' : 'custom');
  }
  applyMdColor();
});

// 「跟随壁纸」模式下壁纸变化后重新取色。
// 同时挂 bg-image 的 load（自定义/必应壁纸）与预览图 load（默认壁纸、背景关闭态），
// 任意一路就绪都重算一次；applyMdColor 内部会做就绪判断，未就绪时保持上一次结果。
['bg-image', 'wallpaper-preview-container'].forEach(id => {
  const host = document.getElementById(id);
  if (!host) return;
  const onReady = (e) => {
    const t = e.target;
    if (!t || t.tagName !== 'IMG') return;
    if (Storage.get(MD_MODE_KEY, 'wallpaper') !== 'wallpaper') return;
    // 图片已解码后再取色，避免读到空画布
    if (t.decode) t.decode().catch(() => {}).then(refreshMdColorFromWallpaper);
    else refreshMdColorFromWallpaper();
  };
  host.addEventListener('load', onReady, true);
});

// 颜色二级页跳转
btnOpenColorModal?.addEventListener('click', () => {
  // 打开时把滑块回显为当前种子色的色相
  if (mdHueSlider) mdHueSlider.value = mdSeedToHue(getMdSeed());
  showSettingsPage('color');
});
btnCloseColorModal?.addEventListener('click', () => showSettingsPage('main'));

// 搜索设置二级页跳转
const btnOpenSearchModal = document.getElementById('btn-open-search-modal');
const btnCloseSearchModal = document.getElementById('btn-close-search-modal');
btnOpenSearchModal?.addEventListener('click', () => showSettingsPage('search'));
btnCloseSearchModal?.addEventListener('click', () => showSettingsPage('main'));

// 备份与恢复二级页跳转
btnOpenOtherModal?.addEventListener('click', () => showSettingsPage('other'));
btnCloseOtherModal?.addEventListener('click', () => showSettingsPage('main'));

// 初始化（MCU 加载失败则静默保持原配色）
try {
  applyMdColor();
} catch (err) {
  console.warn('MD 配色初始化失败:', err);
}

// 应用主题：写 <html data-theme>、同步按钮选中态、同步标签页图标
function applyTheme() {
  const pref = Storage.get(THEME_KEY, 'auto');
  const resolved = resolveTheme(pref);
  document.documentElement.setAttribute('data-theme', resolved);
  const faviconEl = document.getElementById('favicon');
  if (faviconEl) {
    const targetIcon = resolved === 'dark' ? 'img/icon_d.svg' : 'img/icon_l.svg';
    if (!faviconEl.getAttribute('href')?.startsWith(targetIcon)) {
      faviconEl.href = targetIcon;
    }
  }

  themeOptionEls.forEach(el => {
    const on = el.getAttribute('data-theme-val') === pref;
    el.classList.toggle('active', on);
    el.setAttribute('aria-checked', on ? 'true' : 'false');
  });

  // 选中项会加粗，文字宽度随之变化，重新量一次
  syncOverflowScroll(popoverSettings);

  // 明暗切换后重新渲染色板的 tonal 底色
  renderMdSwatches();
  // 配色变量按当前主题生成，切主题后需要按新主题重建一次
  applyMdColor();

  // 切换明暗主题时，默认壁纸同步切换为浅/深色版本
  try {
    if (!customWallpaperData) {
      renderWallpaperPreview();
      if (bgEnabled) renderWallpaper();
    }
  } catch (e) { /* 初始化阶段壁纸模块尚未就绪，由后续 applyBackgroundState 统一渲染 */ }
}

themeOptionEls.forEach(el => {
  el.addEventListener('click', () => {
    Storage.set(THEME_KEY, el.getAttribute('data-theme-val'));
    applyTheme();
  });
});

// 自适应图标：开启后位图图标套用主题色滤镜
const THEME_ICONS_KEY = 'ntp_theme_icons';
const toggleThemeIcons = document.getElementById('toggle-theme-icons');
function applyThemeIcons() {
  const on = !!Storage.get(THEME_ICONS_KEY, false);
  document.documentElement.classList.toggle('theme-icons', on);
  if (toggleThemeIcons) toggleThemeIcons.checked = on;
}
toggleThemeIcons?.addEventListener('change', () => {
  Storage.set(THEME_ICONS_KEY, toggleThemeIcons.checked);
  applyThemeIcons();
});
applyThemeIcons();

// 系统主题变化：只有"跟随系统"时才需要跟着变
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
  if (Storage.get(THEME_KEY, 'auto') === 'auto') applyTheme();
});

// 兜一层：主题应用失败不该连累后面的初始化（背景、快速链接等都排在它后面）
try {
  applyTheme();
} catch (err) {
  console.warn('主题初始化失败:', err);
}

// 列表第一项为当前引擎
// 正在编辑的自定义引擎 id；null 表示新建
let editingEngineId = null;

// 联想词服务的引擎标识：bingCN 复用 bing；自定义引擎不支持联想
function suggestProviderOf(id) {
  if (id === 'bingCN') return 'bing';
  return id;
}

// 当前引擎发生变化后统一刷新：Logo / 搜索工具 / 搜索框提示
function applyCurrentEngine() {
  const cur = getCurrentEngine();
  setLogo(cur ? cur.id : 'bing');
  if (typeof window.refreshSearchToolUI === 'function') window.refreshSearchToolUI();
  applySearchPlaceholder();
}

// 切换弹出层动画
function togglePopover(popoverToToggle) {
  closeAllDropdowns();
  popoverToToggle?.classList.toggle('active');
}

btnSettings?.addEventListener('click', (e) => {
  e.stopPropagation();
  closeSuggestions();
  closeSearchToolMenu();
  togglePopover(popoverSettings);
  if (popoverSettings?.classList.contains('active')) {
    syncOverflowScroll(popoverSettings);
    syncRestorePromptCard();
    updateSettingsScrollbar();
    revealSettingsScrollbar();
    refreshUpdateNotice();
  }
  syncQuicklinksLanguage();
});

document.addEventListener('click', (e) => {
  if (e.target.closest && e.target.closest('.modal-overlay, .context-menu')) return;

  if (!popoverSettings?.contains(e.target) && !btnSettings?.contains(e.target)) {
    popoverSettings?.classList.remove('active');
  }
  if (!searchContainer?.contains(e.target)) {
    closeSuggestions();
  }
});

// 切换Logo（按引擎id从列表取 logo；内置用预设图，自定义用上传图片）
function setLogo(engineId) {
  if (!logoContainer) return;
  const eng = getEngineById(engineId) || getCurrentEngine();
  logoContainer.innerHTML = '';
  if (!eng) { logoContainer.hidden = true; return; }
  // 内置引擎：复用 logos 表中的键
  if (eng.builtin) {
    const key = eng.logo || eng.id;
    if (logos[key] !== undefined) {
      logoContainer.hidden = false;
      logoContainer.innerHTML = logos[key];
      return;
    }
    logoContainer.hidden = true;
    return;
  }
  // 自定义引擎：显示上传的标题图片
  const hasLogo = Boolean(eng.logo);
  logoContainer.hidden = !hasLogo;
  if (!hasLogo) return;
  const img = document.createElement('img');
  img.src = eng.logo;
  img.alt = '';
  img.className = 'custom-engine-logo';
  img.onerror = () => { logoContainer.innerHTML = ''; logoContainer.hidden = true; };
  logoContainer.appendChild(img);
}

  // 时间开关相关函数
let timeCapsuleTimer = null;
const TIME_FORMAT_KEY = 'ntp_time_format';
let timeFormat = Storage.get(TIME_FORMAT_KEY, '24') === '12' ? '12' : '24';

// 12 小时制带 AM/PM 后缀，24 小时制保持两位小时
function formatTimeText(date) {
  const hours24 = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, '0');
  if (timeFormat === '12') {
    const hours12 = String(hours24 % 12 || 12).padStart(2, '0');
    return hours12 + ':' + minutes + (hours24 < 12 ? ' AM' : ' PM');
  }
  return String(hours24).padStart(2, '0') + ':' + minutes;
}

// 更新时间显示的当前时间与日期文本
function updateTimeCapsule() {
  const display = document.getElementById('time-display');
  if (!display) return;
  if (!display.classList.contains('active')) return;
  const now = new Date();
  const timeStr = formatTimeText(now);
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const dateStr = year + '/' + month + '/' + day;

  const timeValue = display.querySelector('.time-value');
  const timeDate = display.querySelector('.time-date');
  if (timeValue && timeValue.textContent !== timeStr) timeValue.textContent = timeStr;
  if (timeDate && timeDate.textContent !== dateStr) timeDate.textContent = dateStr;
}

// 点击时钟切换 12/24 小时制
const timeDisplay = document.getElementById('time-display');
function toggleTimeFormat() {
  timeFormat = timeFormat === '12' ? '24' : '12';
  Storage.set(TIME_FORMAT_KEY, timeFormat);
  updateTimeCapsule();
}
timeDisplay?.addEventListener('click', toggleTimeFormat);
timeDisplay?.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter' && e.key !== ' ') return;
  e.preventDefault();
  toggleTimeFormat();
});

// 根据设置控制时间的显示/隐藏与定时器启停
function applyTimeCapsuleVisibility() {
  const display = document.getElementById('time-display');
  if (!display) return;
  if (showTimeCapsule) {
    display.classList.add('active');
    startTimeCapsuleTimer();
  } else {
    display.classList.remove('active');
    stopTimeCapsuleTimer();
  }
}

// 启动时间定时器，对齐到下一整分钟边界触发
function startTimeCapsuleTimer() {
  stopTimeCapsuleTimer();
  updateTimeCapsule();
  const now = new Date();
  const delay = 60000 - (now.getSeconds() * 1000 + now.getMilliseconds()) + 50;
  timeCapsuleTimer = setTimeout(() => {
    timeCapsuleTimer = null;
    if (!showTimeCapsule) return;
    startTimeCapsuleTimer();
  }, delay);
}

// 停止时间定时器
function stopTimeCapsuleTimer() {
  if (timeCapsuleTimer) {
    clearTimeout(timeCapsuleTimer);
    timeCapsuleTimer = null;
  }
}

// 标签页恢复可见或窗口重新获焦时立即刷新并重新对齐整分钟
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && showTimeCapsule) {
    startTimeCapsuleTimer();
  }
});
window.addEventListener('focus', () => {
  if (showTimeCapsule) startTimeCapsuleTimer();
});
