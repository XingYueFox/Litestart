const APP_VERSION = '27.1.300';      // 发行版本
const GITHUB_REPO = 'XingYueFox/Litestart';

const logos = {
  bing: `
    <svg aria-hidden="true" id="logo-icon" width="48" height="48" viewBox="0 0 48 48">
      <path fill="#00A4EF" d="M22.7 25.2H0v22.7h22.7V25.2Z"></path>
      <path fill="#FFB900" d="M47.79 25.2h-22.7v22.7h22.7V25.2Z"></path>
      <path fill="#7FBA00" d="M47.79.1h-22.7v22.7h22.7V.1Z"></path>
      <path fill="#F25022" d="M22.7.1H0v22.7h22.7V.1Z"></path>
    </svg>
    <svg aria-hidden="true" id="logo-text" width="163" height="48" viewBox="0 0 163 48">
      <path id="logo-text-path" d="M31.19 9.66v28.68H26.2v-22.5h-.1l-8.86 22.5h-3.29L4.9 15.84h-.1v22.5H.22V9.66H7.4l8.26 21.2h.1l8.67-21.2h6.77Zm4.08 2.2c0-.8.3-1.5.9-2 .6-.5 1.29-.8 2.08-.8.9 0 1.6.3 2.1.9.5.5.9 1.2.9 2 0 .79-.3 1.49-.9 1.98-.6.5-1.3.8-2.1.8-.9 0-1.49-.3-2.09-.8-.5-.7-.9-1.39-.9-2.09Zm5.37 5.87v20.6h-4.87v-20.6h4.87Zm14.74 17.12a9.16 9.16 0 0 0 4.78-1.79v4.48c-.8.5-1.7.8-2.7 1-.99.2-2.08.3-3.28.3-3.08 0-5.47-.9-7.36-2.9a9.98 9.98 0 0 1-2.9-7.26c0-3.29 1-6.07 2.9-8.16 1.89-2.1 4.68-3.19 8.26-3.19.9 0 1.8.1 2.69.3.9.3 1.69.5 2.19.8v4.67c-.7-.5-1.5-1-2.3-1.29-.79-.3-1.58-.5-2.38-.5-1.9 0-3.49.6-4.68 1.9-1.2 1.29-1.8 2.88-1.8 5.07 0 2.1.5 3.68 1.7 4.88a7.45 7.45 0 0 0 4.88 1.7ZM73.9 17.43c.4 0 .7 0 1.1.1.29.1.59.1.79.2v4.88c-.3-.2-.6-.3-1.1-.5-.5-.2-1.1-.3-1.79-.3-1.2 0-2.19.5-2.99 1.5-.8.99-1.29 2.48-1.29 4.67v10.36h-4.88V17.73h4.88V21h.1c.5-1.1 1.1-1.99 1.99-2.68.8-.6 1.9-.9 3.19-.9Zm2.09 10.95c0-3.38.9-6.07 2.88-8.06 1.9-2 4.58-2.99 8.07-2.99 3.18 0 5.67.9 7.46 2.89 1.8 1.89 2.7 4.48 2.7 7.76 0 3.29-.9 5.98-2.9 7.97-1.89 1.99-4.47 2.98-7.86 2.98-3.19 0-5.67-.9-7.57-2.78-1.89-2-2.78-4.58-2.78-7.77Zm5.07-.2c0 2.1.5 3.78 1.5 4.88a5.4 5.4 0 0 0 4.18 1.7c1.8 0 3.09-.6 4.08-1.7.9-1.1 1.4-2.79 1.4-5.08 0-2.19-.5-3.88-1.5-4.98a4.97 4.97 0 0 0-3.98-1.69c-1.8 0-3.09.6-4.08 1.8-1.2 1.19-1.6 2.88-1.6 5.07Zm23.2-4.98c0 .7.2 1.3.7 1.7.5.4 1.4.9 2.89 1.49 1.89.8 3.28 1.7 4.08 2.59.8 1 1.2 2.09 1.2 3.48 0 1.9-.7 3.49-2.3 4.68-1.5 1.2-3.48 1.8-6.07 1.8a15.8 15.8 0 0 1-5.58-1.1v-4.88c.9.6 1.9 1.1 2.9 1.5.99.3 1.88.5 2.78.5 1.1 0 1.89-.1 2.39-.5.5-.3.8-.8.8-1.5s-.3-1.3-.8-1.7c-.5-.49-1.6-.99-3.09-1.59a8.89 8.89 0 0 1-3.78-2.48 5.7 5.7 0 0 1-1.1-3.59c0-1.89.7-3.38 2.2-4.58a8.8 8.8 0 0 1 5.67-1.79c.7 0 1.6.1 2.39.3.9.1 1.69.4 2.29.6v4.58c-.7-.4-1.4-.8-2.3-1.1-.89-.3-1.69-.5-2.48-.5-.9 0-1.7.2-2.1.5-.39.5-.69.9-.69 1.6Zm10.85 5.18c0-3.38.9-6.07 2.89-8.06 2-2 4.58-2.99 8.06-2.99 3.19 0 5.68.9 7.47 2.89 1.8 1.89 2.69 4.48 2.69 7.76 0 3.29-.9 5.98-2.89 7.97-1.89 1.99-4.48 2.98-7.86 2.98-3.19 0-5.68-.9-7.57-2.78-1.8-2-2.79-4.58-2.79-7.77Zm5.08-.2c0 2.1.5 3.78 1.5 4.88a5.4 5.4 0 0 0 4.17 1.7c1.8 0 3.1-.6 4.09-1.7.9-1.1 1.4-2.79 1.4-5.08 0-2.19-.5-3.88-1.5-4.98a4.96 4.96 0 0 0-3.98-1.69c-1.8 0-3.1.6-4.09 1.8-1.1 1.19-1.59 2.88-1.59 5.07Zm32.16-6.47h-7.27v16.63h-4.88V21.7h-3.48v-3.98h3.48v-2.89c0-2.19.7-3.88 2.1-5.28a7.28 7.28 0 0 1 5.37-2.09c.6 0 1.1 0 1.6.1.49.1.89.1 1.19.3v4.18c-.1-.1-.5-.2-.9-.3-.4-.1-.9-.2-1.4-.2-.99 0-1.79.3-2.28.9-.5.7-.8 1.6-.8 2.79v2.49h7.27v-4.68l4.88-1.5v6.08h4.87v3.98h-4.87v9.66c0 1.3.2 2.19.7 2.69.49.5 1.19.8 2.18.8.3 0 .6-.1 1-.2s.7-.3 1.1-.5v3.98c-.3.2-.8.3-1.5.5-.7.1-1.4.2-2.1.2-2.08 0-3.58-.5-4.57-1.7-1-1.1-1.5-2.69-1.5-4.88V21.71h-.2Z"></path>
    </svg>
  `,
  baidu: `
    <img src="img/logo/baidu_logo_light.png" alt="Baidu Logo" class="baidu-logo-img logo-for-light">
    <img src="img/logo/baidu_logo_dark.png" alt="Baidu Logo" class="baidu-logo-img logo-for-dark">
  `,
  google: `
    <img src="img/logo/google_logo_light.png" alt="Google Logo" class="google-logo-img logo-for-light">
    <img src="img/logo/google_logo_dark.png" alt="Google Logo" class="google-logo-img logo-for-dark">
  `,
  custom: ``
};

// 界面语言的存储键与读取入口
const LANG_KEY = 'liteStart_language';

// 「预置」图标选择状态：当前选中的图标 id 与风格
let iconPresetId = '';
let iconPresetStyle = 'filled';

function getSavedLang() {
  return localStorage.getItem(LANG_KEY) || 'auto';
}

// 根据用户语言设置和系统语言，解析并返回实际使用的语言代码
function getResolvedLanguageCode(langConfig) {
  if (langConfig && langConfig !== 'auto') {
    return langConfig;
  }
  const sysLang = (navigator.language || navigator.userLanguage || 'zh-CN').toLowerCase();
  if (sysLang.startsWith('zh')) {
    if (sysLang.includes('hk')) {
      return 'zh-HK';
    }
    if (sysLang.includes('tw') || sysLang.includes('mo')) {
      return 'zh-TW';
    }
    return 'zh-CN';
  }
  if (sysLang.startsWith('ja')) return 'ja';
  if (sysLang.startsWith('ru')) return 'ru';
  if (sysLang.startsWith('en')) return 'en';
  return 'zh-CN';
}

// 界面渲染函数
function applyLanguage(langConfig) {
  const langCode = getResolvedLanguageCode(langConfig);
  const dict = i18nData[langCode] || i18nData['zh-CN'];
  window._i18nDict = dict; // 暴露翻译表给外部作用域使用

  document.documentElement.lang = langCode;

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc && dict.metaDescription) {
    metaDesc.setAttribute('content', dict.metaDescription);
  }

  // 1.替换 innerText（新增diff，内容一致时跳过重排）
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const target = dict[key];
    // textContent 读取不触发重排；内容相同就完全跳过写入
    if (target !== undefined && el.textContent !== target) {
      el.textContent = target;
    }
  });

  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    if (dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });

  // 2.替换 title 属性
  document.querySelectorAll('[data-i18n-title]').forEach(el => {
    const key = el.getAttribute('data-i18n-title');
    if (dict[key] !== undefined) {
      el.setAttribute('data-tooltip', dict[key]);
      el.setAttribute('aria-label', dict[key]);
    }
  });

  // 3.替换 placeholder 属性
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const key = el.getAttribute('data-i18n-ph');
    if (dict[key] !== undefined) {
      el.setAttribute('placeholder', dict[key]);
    }
  });

  // 4.替换 aria-label 属性
  document.querySelectorAll('[data-i18n-aria]').forEach(el => {
    const key = el.getAttribute('data-i18n-aria');
    if (dict[key] !== undefined) {
      el.setAttribute('aria-label', dict[key]);
    }
  });

  // 11.刷新自定义下拉选项文本
  refreshCustomSelects();

  // 12.搜索框提示与"自定义"选项都含引擎名，要在上面刷完后再覆盖一次
  try {
    applySearchPlaceholder();
    if (typeof window.refreshSearchToolUI === 'function') window.refreshSearchToolUI();
    updateCustomEngineOption();
    syncOverflowScroll();   // 文案长度随语言变化，重新测量溢出滚动
    updateIconPresetOption();   // 「预置（图标名）」里的名称也随语言变
  } catch (err) {
    console.warn('搜索框提示同步失败:', err);
  }

  // ===== 工具提示(Tooltip) 初始化 =====

  if (!window._tooltipInitialized) {
    window._tooltipInitialized = true;

    // 问号说明图标：复用公用事件委托工具提示，支持富文本与点击立即展开
    bindDelegatedTooltip(document, {
      itemSelector: '.tooltip-icon',
      compact: false,
      allowHtml: true,
      triggerOnClick: true,
      getContent: (icon) => {
        const src = icon.querySelector('.tooltip-content');
        return src ? src.innerHTML : '';
      }
    });

    // 全站 data-tooltip 元素统一使用公用工具提示样式
    bindDelegatedTooltip(document, {
      itemSelector: '[data-tooltip]',
      delay: 1000,
      getContent: (item) => {
        if (item.classList.contains('header-button') && item.classList.contains('active')) return '';
        return (item.getAttribute('data-tooltip') || '').trim();
      },
      getPlacement: (item) => item.getAttribute('data-tooltip-placement') || 'top'
    });
  }
}

// 通用工具提示定位：支持控件上方(top)、下方(bottom)与跟随指针(cursor)，自动处理视口边界
function positionFloatingTooltip(anchor, tooltip, { placement = 'top', pointer = null } = {}) {
  const tipRect = tooltip.getBoundingClientRect();
  let left;
  let top;
  if ((placement === 'cursor' || placement === 'cursor-once') && pointer) {
    left = pointer.x + 12;
    top = pointer.y + 16;
    if (top + tipRect.height + 8 > window.innerHeight) {
      top = pointer.y - tipRect.height - 10;
    }
    if (left + tipRect.width + 8 > window.innerWidth) {
      left = pointer.x - tipRect.width - 12;
    }
  } else {
    const rect = anchor.getBoundingClientRect();
    left = rect.left + rect.width / 2 - tipRect.width / 2;
    if (placement === 'bottom') {
      top = rect.bottom + 10;
      if (top + tipRect.height + 8 > window.innerHeight && rect.top - tipRect.height - 10 >= 8) {
        top = rect.top - tipRect.height - 10;
      }
    } else {
      top = rect.top - tipRect.height - 10;
      if (top < 8 && rect.bottom + tipRect.height + 10 < window.innerHeight) {
        top = rect.bottom + 10;
      }
    }
  }
  left = Math.max(8, Math.min(left, window.innerWidth - tipRect.width - 8));
  top = Math.max(8, Math.min(top, window.innerHeight - tipRect.height - 8));
  tooltip.style.left = left + 'px';
  tooltip.style.top = top + 'px';
}

// 通用事件委托工具提示：容器内动态元素共用一个 .tooltip-content 提示层
function bindDelegatedTooltip(container, {
  itemSelector,
  getContent,
  getPlacement,
  compact = true,
  allowHtml = false,
  triggerOnClick = false,
  delay = 200
}) {
  if (!container) return { hide: () => {} };
  const tooltip = document.createElement('div');
  tooltip.className = compact ? 'tooltip-content tooltip-compact' : 'tooltip-content';
  tooltip.setAttribute('role', 'tooltip');
  document.body.appendChild(tooltip);

  let activeTarget = null;
  let activePlacement = 'top';
  let lastPointer = null;
  let showTimer = 0;

  const resolvePlacement = (item) => (typeof getPlacement === 'function' ? (getPlacement(item) || 'top') : 'top');

  const hide = () => {
    clearTimeout(showTimer);
    showTimer = 0;
    activeTarget = null;
    lastPointer = null;
    tooltip.style.visibility = 'hidden';
    tooltip.style.opacity = '0';
  };

  const reposition = () => {
    if (!activeTarget || !activeTarget.isConnected) {
      hide();
      return;
    }
    positionFloatingTooltip(activeTarget, tooltip, { placement: activePlacement, pointer: lastPointer });
  };

  const showNow = (item, content, placement) => {
    activeTarget = item;
    activePlacement = placement;
    if (allowHtml) tooltip.innerHTML = content;
    else tooltip.textContent = content;
    positionFloatingTooltip(item, tooltip, { placement, pointer: lastPointer });
    tooltip.style.visibility = 'visible';
    tooltip.style.opacity = '1';
  };

  container.addEventListener('pointerover', (e) => {
    if (e.pointerType === 'touch') return;
    const item = e.target instanceof Element ? e.target.closest(itemSelector) : null;
    if (!item || item === activeTarget) return;
    const content = getContent(item);
    if (!content) {
      hide();
      return;
    }
    clearTimeout(showTimer);
    activeTarget = item;
    activePlacement = resolvePlacement(item);
    lastPointer = { x: e.clientX, y: e.clientY };
    showTimer = setTimeout(() => {
      if (activeTarget !== item) return;
      const fresh = getContent(item);
      if (fresh) showNow(item, fresh, resolvePlacement(item));
    }, delay);
  });

  container.addEventListener('pointermove', (e) => {
    if (!activeTarget || (activePlacement !== 'cursor' && activePlacement !== 'cursor-once')) return;
    if (activePlacement === 'cursor-once' && tooltip.style.visibility === 'visible') return;
    lastPointer = { x: e.clientX, y: e.clientY };
    if (tooltip.style.visibility === 'visible') {
      positionFloatingTooltip(activeTarget, tooltip, { placement: activePlacement, pointer: lastPointer });
    }
  });

  container.addEventListener('pointerout', (e) => {
    const item = e.target instanceof Element ? e.target.closest(itemSelector) : null;
    if (!item || item !== activeTarget) return;
    if (e.relatedTarget instanceof Node && item.contains(e.relatedTarget)) return;
    hide();
  });

  container.addEventListener('focusin', (e) => {
    const item = e.target instanceof Element ? e.target.closest(itemSelector) : null;
    if (!item) return;
    if (!triggerOnClick && !item.matches(':focus-visible')) return;
    const content = getContent(item);
    if (content) {
      clearTimeout(showTimer);
      const placement = resolvePlacement(item);
      showNow(item, content, (placement === 'cursor' || placement === 'cursor-once') ? 'top' : placement);
    }
  });

  container.addEventListener('focusout', (e) => {
    const item = e.target instanceof Element ? e.target.closest(itemSelector) : null;
    if (!item || item !== activeTarget) return;
    hide();
  });

  if (triggerOnClick) {
    container.addEventListener('click', (e) => {
      const item = e.target instanceof Element ? e.target.closest(itemSelector) : null;
      if (!item) {
        if (activeTarget) hide();
        return;
      }
      const content = getContent(item);
      if (content) {
        clearTimeout(showTimer);
        const placement = resolvePlacement(item);
        showNow(item, content, (placement === 'cursor' || placement === 'cursor-once') ? 'top' : placement);
      }
    });
  } else {
    container.addEventListener('pointerdown', hide);
  }

  container.addEventListener('dragstart', hide);
  container.addEventListener('contextmenu', hide);
  window.addEventListener('scroll', () => { if (activeTarget) reposition(); }, true);
  window.addEventListener('resize', () => { if (activeTarget) reposition(); });

  return { hide };
}

// LocalStorage 读写封装（带 JSON 序列化与异常保护）
const Storage = {
  get(key, defaultValue) {
    try {
      const val = localStorage.getItem(key);
      return val !== null ? JSON.parse(val) : defaultValue;
    } catch (e) {
      return defaultValue;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      if (e.name === 'QuotaExceededError' || e.name === 'NS_ERROR_DOM_QUOTA_REACHED') {
        console.warn('LocalStorage 配额已满:', e);
      } else {
        console.warn('无法保存设置到 LocalStorage:', e);
      }
      return false;
    }
  },
  remove(key) {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (e) {
      console.warn('无法删除本地设置:', e);
      return false;
    }
  }
};

// ===== 搜索引擎列表 =====
const ENGINE_LIST_KEY = 'ntp_engine_list';

// 内置引擎模板
const BUILTIN_ENGINES = [
  { id: 'bing',   i18nKey: 'bing',   name: 'Bing',       url: 'https://www.bing.com/search?q=', logo: 'bing',   builtin: true },
  { id: 'bingCN', i18nKey: 'bingCN', name: 'Bing China', url: 'https://cn.bing.com/search?q=',  logo: 'bing',   builtin: true },
  { id: 'baidu',  i18nKey: 'baidu',  name: 'Baidu',      url: 'https://www.baidu.com/s?wd=',    logo: 'baidu',  builtin: true },
  { id: 'google', i18nKey: 'google', name: 'Google',     url: 'https://www.google.com/search?q=', logo: 'google', builtin: true }
];
const BUILTIN_HOME = {
  bing: 'https://www.bing.com/',
  bingCN: 'https://cn.bing.com/',
  baidu: 'https://www.baidu.com/',
  google: 'https://www.google.com/'
};

// 读取引擎列表；首次使用时从旧配置迁移
function getEngineList() {
  let list = Storage.get(ENGINE_LIST_KEY, null);
  if (!Array.isArray(list) || !list.length) {
    list = migrateEngineList();
    Storage.set(ENGINE_LIST_KEY, list);
    return list;
  }
  // 补回旧版本中已删除的内置引擎，默认保持隐藏
  let changed = false;
  BUILTIN_ENGINES.forEach(b => {
    if (!list.some(e => e.id === b.id)) {
      list.push({ ...b, home: BUILTIN_HOME[b.id] || '', hidden: true });
      changed = true;
    }
  });
  if (changed) Storage.set(ENGINE_LIST_KEY, list);
  return list;
}

function getCurrentEngine(listOverride) {
  const list = Array.isArray(listOverride) && listOverride.length ? listOverride : getEngineList();
  const savedId = Storage.get('ntp_engine', null);
  if (savedId) {
    const matched = list.find(e => e.id === savedId && !e.hidden);
    if (matched) return matched;
  }
  return list.find(e => !e.hidden) || list[0] || BUILTIN_ENGINES[0];
}

function getVisibleEngineList(listOverride) {
  const list = Array.isArray(listOverride) && listOverride.length ? listOverride : getEngineList();
  const curId = getCurrentEngine(list)?.id;
  return list.filter(eng => eng.id === curId || !eng.hidden);
}

function saveEngineList(list) {
  if (!Array.isArray(list) || !list.length) return;
  const savedId = Storage.get('ntp_engine', null);
  let curIdx = savedId ? list.findIndex(e => e.id === savedId && !e.hidden) : -1;
  if (curIdx < 0) {
    curIdx = list.findIndex(e => !e.hidden);
    if (curIdx < 0) curIdx = 0;
  }
  if (list[curIdx] && list[curIdx].hidden) {
    list[curIdx] = { ...list[curIdx], hidden: false };
  }
  Storage.set(ENGINE_LIST_KEY, list);
  Storage.set('ntp_engine', list[curIdx].id);
}

// 从旧版本配置迁移：当前引擎置顶 → 其余内置 → 旧自定义引擎
function migrateEngineList() {
  let currentId = Storage.get('ntp_engine', 'bing');
  if (currentId === 'bing' && Storage.get('ntp_force_bing_cn', false)) {
    currentId = 'bingCN';
  }
  const custom = Storage.get('ntp_custom_engine_config', null);
  const list = [];
  const pushBuiltin = (b) => list.push({ ...b, home: BUILTIN_HOME[b.id] || '' });

  if (currentId === 'custom' && custom && custom.url) {
    list.push({ id: 'custom', name: custom.name || '', url: custom.url, home: '', logo: custom.logo || '', builtin: false });
  } else {
    const cur = BUILTIN_ENGINES.find(x => x.id === currentId);
    if (cur) pushBuiltin(cur);
  }
  BUILTIN_ENGINES.forEach(x => { if (!list.some(e => e.id === x.id)) pushBuiltin(x); });
  if (custom && custom.url && !list.some(e => e.id === 'custom')) {
    list.push({ id: 'custom', name: custom.name || '', url: custom.url, home: '', logo: custom.logo || '', builtin: false });
  }
  if (!list.length) pushBuiltin(BUILTIN_ENGINES[0]);
  return list;
}

function getEngineById(id, listOverride) {
  const list = Array.isArray(listOverride) ? listOverride : getEngineList();
  return list.find(e => e.id === id) || null;
}

// 引擎展示链接（统一带 %s 占位符）
function engineDisplayUrl(engine) {
  const raw = (engine && engine.url) ? String(engine.url) : '';
  if (!raw) return '';
  return raw.includes('%s') ? raw : raw + '%s';
}

// 按排序填充搜索引擎下拉菜单（不含隐藏引擎）
function renderSearchEngineSelect() {
  const select = document.getElementById('select-search-engine');
  if (!select) return;
  const visible = getVisibleEngineList();
  const cur = getCurrentEngine();
  const curId = cur ? cur.id : (visible[0]?.id || 'bing');
  select.innerHTML = '';
  visible.forEach(eng => {
    const opt = document.createElement('option');
    opt.value = eng.id;
    opt.textContent = engineName(eng);
    select.appendChild(opt);
  });
  select.value = curId;
  if (typeof discardCustomSelectDropdown === 'function') {
    discardCustomSelectDropdown('select-search-engine');
  }
  if (typeof refreshCustomSelects === 'function') {
    refreshCustomSelects();
  }
  const display = document.querySelector('.custom-select-display[data-for="select-search-engine"]');
  if (display && typeof syncOverflowScroll === 'function') {
    syncOverflowScroll(display);
  }
}

// 引擎显示名：内置取当前语言字典，自定义取填写的名称
function engineName(engine) {
  if (!engine) return 'Bing';
  if (engine.builtin) {
    const dict = (typeof currentDict === 'function') ? currentDict() : (window._i18nDict || {});
    return (dict && dict[engine.i18nKey]) || engine.name || engine.i18nKey || 'Bing';
  }
  return (typeof decodeInput === 'function' ? decodeInput(engine.name || '') : (engine.name || '')) || 'Custom';
}

// 自定义引擎主页：优先取 home，否则从搜索 URL 推断站点根路径
function engineHome(engine) {
  if (!engine) return BUILTIN_HOME.bing;
  if (engine.home) return engine.home;
  if (engine.url) {
    try { return new URL(String(engine.url).replace('%s', '')).origin + '/'; }
    catch (err) { return String(engine.url).split('?')[0].split('#')[0].replace(/%s/g, '') || BUILTIN_HOME.bing; }
  }
  return BUILTIN_HOME.bing;
}

// 绑定搜索引擎列表事件委托（操作按钮 + 轨道内纵向指针拖拽换位）
function ensureEngineListListeners(container) {
  if (!container || container._engineListBound) return;
  container._engineListBound = true;

  // 列表项操作菜单按钮事件
  container.addEventListener('click', (e) => {
    const btn = e.target instanceof Element ? e.target.closest('.engine-item-menu-btn') : null;
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    btn.dispatchEvent(new PointerEvent('pointerout', { bubbles: true }));
    const id = btn.closest('.engine-list-item')?.dataset.id;
    if (!id) return;
    document.dispatchEvent(new CustomEvent('engine-list-menu', {
      detail: { id, anchor: btn, viaKeyboard: e.detail === 0 }
    }));
  });

  // 列表项右键在右侧操作按钮处展开菜单
  container.addEventListener('contextmenu', (e) => {
    const row = e.target instanceof Element ? e.target.closest('.engine-list-item') : null;
    if (!row) return;
    e.preventDefault();
    e.stopPropagation();
    if (dragCtx && dragCtx.active) return;
    const id = row.dataset.id;
    const btn = row.querySelector('.engine-item-menu-btn');
    if (!id || !btn) return;
    document.dispatchEvent(new CustomEvent('engine-list-menu', {
      detail: { id, anchor: btn, viaKeyboard: false, keepOpen: true }
    }));
  });

  // 轨道内纵向指针拖拽（支持鼠标、触屏与手写笔）
  const DRAG_THRESHOLD = 3;
  let dragCtx = null;

  function updateDragPosition(clientY) {
    if (!dragCtx || !dragCtx.active) return;
    const { row, grabOffsetInRow, rowHeight } = dragCtx;
    if (!container.isConnected || !row.isConnected) {
      finishDrag(false);
      return;
    }
    const containerRect = container.getBoundingClientRect();
    const maxTop = Math.max(0, container.offsetHeight - rowHeight);
    const desiredTop = Math.max(0, Math.min(maxTop, (clientY - containerRect.top) - grabOffsetInRow));
    dragCtx.desiredTop = desiredTop;

    const draggedTop = desiredTop;
    const draggedBottom = desiredTop + rowHeight;
    const siblings = Array.from(container.querySelectorAll('.engine-list-item')).filter(el => el !== row);
    const beforeTops = new Map();
    siblings.forEach(el => beforeTops.set(el, el.getBoundingClientRect().top));

    let swapped = false;
    while (row.previousElementSibling) {
      const prev = row.previousElementSibling;
      if (draggedTop < prev.offsetTop + prev.offsetHeight / 2) {
        prev.before(row);
        swapped = true;
      } else {
        break;
      }
    }
    while (row.nextElementSibling) {
      const next = row.nextElementSibling;
      if (draggedBottom > next.offsetTop + next.offsetHeight / 2) {
        next.after(row);
        swapped = true;
      } else {
        break;
      }
    }

    if (swapped) {
      dragCtx.moved = true;
      siblings.forEach(el => {
        const firstTop = beforeTops.get(el);
        const lastTop = el.getBoundingClientRect().top;
        const dy = firstTop - lastTop;
        if (!dy) return;
        el.animate(
          [
            { transform: 'translateY(' + dy + 'px)' },
            { transform: 'translateY(0)' }
          ],
          { duration: 160, easing: 'ease-out' }
        );
      });
    }

    row.style.transform = 'translateY(' + (desiredTop - row.offsetTop) + 'px)';
  }

  function stepEdgeScroll() {
    if (!dragCtx || !dragCtx.active) return;
    const scrollBox = container.closest('.engine-manager-list-scroll');
    if (scrollBox && scrollBox.scrollHeight > scrollBox.clientHeight) {
      const rect = scrollBox.getBoundingClientRect();
      const edge = 28;
      let delta = 0;
      if (dragCtx.lastClientY < rect.top + edge) {
        delta = -Math.max(2, Math.round((rect.top + edge - dragCtx.lastClientY) / 4));
      } else if (dragCtx.lastClientY > rect.bottom - edge) {
        delta = Math.max(2, Math.round((dragCtx.lastClientY - (rect.bottom - edge)) / 4));
      }
      if (delta !== 0) {
        const prevTop = scrollBox.scrollTop;
        scrollBox.scrollTop += delta;
        if (scrollBox.scrollTop !== prevTop) {
          updateDragPosition(dragCtx.lastClientY);
        }
      }
    }
    dragCtx.rafId = requestAnimationFrame(stepEdgeScroll);
  }

  function finishDrag(commit) {
    if (!dragCtx) return;
    const ctx = dragCtx;
    dragCtx = null;
    if (ctx.rafId) cancelAnimationFrame(ctx.rafId);
    try {
      if (container.hasPointerCapture(ctx.pointerId)) {
        container.releasePointerCapture(ctx.pointerId);
      }
    } catch (err) { /* 忽略 */ }

    if (!ctx.active) return;
    const settleDy = ctx.desiredTop - ctx.row.offsetTop;
    ctx.row.style.transform = '';
    ctx.row.classList.remove('dragging');
    container.classList.remove('is-dragging');

    if (commit) {
      if (Math.abs(settleDy) > 0.5) {
        ctx.row.animate(
          [
            { transform: 'translateY(' + settleDy + 'px)' },
            { transform: 'translateY(0)' }
          ],
          { duration: 140, easing: 'ease-out' }
        );
      }
      if (ctx.moved) commitEngineDomOrder();
    } else if (ctx.moved) {
      renderEngineList();
    }
  }

  container.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (e.target instanceof Element && e.target.closest('.engine-item-icon-btn')) return;
    const row = e.target instanceof Element ? e.target.closest('.engine-list-item') : null;
    if (!row) return;
    document.dispatchEvent(new CustomEvent('engine-list-menu-close'));
    if (dragCtx) finishDrag(false);
    const rowRect = row.getBoundingClientRect();
    dragCtx = {
      row,
      pointerId: e.pointerId,
      startY: e.clientY,
      lastClientY: e.clientY,
      grabOffsetInRow: e.clientY - rowRect.top,
      rowHeight: row.offsetHeight,
      desiredTop: row.offsetTop,
      active: false,
      moved: false,
      rafId: 0
    };
    try { container.setPointerCapture(e.pointerId); } catch (err) { /* 忽略 */ }
  });

  container.addEventListener('pointermove', (e) => {
    if (!dragCtx || e.pointerId !== dragCtx.pointerId) return;
    dragCtx.lastClientY = e.clientY;
    if (!dragCtx.active) {
      if (Math.abs(e.clientY - dragCtx.startY) < DRAG_THRESHOLD) return;
      dragCtx.active = true;
      dragCtx.row.classList.add('dragging');
      container.classList.add('is-dragging');
      dragCtx.rafId = requestAnimationFrame(stepEdgeScroll);
    }
    e.preventDefault();
    updateDragPosition(e.clientY);
  });

  container.addEventListener('pointerup', (e) => {
    if (!dragCtx || e.pointerId !== dragCtx.pointerId) return;
    finishDrag(true);
  });

  container.addEventListener('pointercancel', (e) => {
    if (!dragCtx || e.pointerId !== dragCtx.pointerId) return;
    finishDrag(false);
  });

  container.addEventListener('lostpointercapture', (e) => {
    if (!dragCtx || e.pointerId !== dragCtx.pointerId) return;
    finishDrag(true);
  });
}

// 渲染搜索引擎列表
function renderEngineList(listOverride) {
  const container = document.getElementById('engine-list');
  if (!container) return;
  ensureEngineListListeners(container);

  const list = Array.isArray(listOverride) ? listOverride : getEngineList();
  const currentId = getCurrentEngine(list)?.id;
  const dict = (typeof currentDict === 'function') ? currentDict() : (window._i18nDict || {});
  const currentLabel = dict.currentEngine || '当前';
  const moreLabel = dict.moreActions || '更多操作';
  const moreVertSvg = '<svg width="18" height="18" viewBox="0 -960 960 960" fill="currentColor" aria-hidden="true"><path d="M480-160q-33 0-56.5-23.5T400-240q0-33 23.5-56.5T480-320q33 0 56.5 23.5T560-240q0 33-23.5 56.5T480-160Zm0-240q-33 0-56.5-23.5T400-480q0-33 23.5-56.5T480-560q33 0 56.5 23.5T560-480q0 33-23.5 56.5T480-400Zm0-240q-33 0-56.5-23.5T400-720q0-33 23.5-56.5T480-800q33 0 56.5 23.5T560-720q0 33-23.5 56.5T480-640Z"/></svg>';

  container.innerHTML = '';
  list.forEach((eng) => {
    const isCurrent = eng.id === currentId;
    const isHidden = !isCurrent && !!eng.hidden;
    const row = document.createElement('div');
    row.className = 'engine-list-item';
    if (isHidden) row.classList.add('is-hidden');
    row.dataset.id = eng.id;

    // 拖拽手柄
    const grip = document.createElement('span');
    grip.className = 'engine-item-grip';
    grip.setAttribute('aria-hidden', 'true');
    grip.innerHTML = '<svg width="16" height="16" viewBox="0 -960 960 960" fill="currentColor" aria-hidden="true"><path d="M160-360v-80h640v80H160Zm0-160v-80h640v80H160Z"/></svg>';
    row.appendChild(grip);

    // 名称 + 搜索链接
    const info = document.createElement('span');
    info.className = 'engine-item-info';

    const name = document.createElement('span');
    name.className = 'engine-item-name';
    name.textContent = engineName(eng);
    info.appendChild(name);

    const urlEl = document.createElement('span');
    urlEl.className = 'engine-item-url';
    urlEl.textContent = engineDisplayUrl(eng);
    info.appendChild(urlEl);

    row.appendChild(info);

    if (isCurrent) {
      const badge = document.createElement('span');
      badge.className = 'engine-item-current';
      badge.textContent = currentLabel;
      row.appendChild(badge);
    }

    const actions = document.createElement('span');
    actions.className = 'engine-item-actions';
    const menuBtn = document.createElement('button');
    menuBtn.type = 'button';
    menuBtn.className = 'engine-item-icon-btn engine-item-menu-btn';
    menuBtn.setAttribute('aria-haspopup', 'menu');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', moreLabel);
    menuBtn.setAttribute('data-tooltip', moreLabel);
    menuBtn.innerHTML = moreVertSvg;
    actions.appendChild(menuBtn);
    row.appendChild(actions);
    container.appendChild(row);
  });
}

// 按 DOM 当前顺序实时回写引擎列表
function commitEngineDomOrder() {
  const container = document.getElementById('engine-list');
  if (!container) return;
  const ids = Array.from(container.querySelectorAll('.engine-list-item')).map(el => el.dataset.id);
  const byId = new Map(getEngineList().map(e => [e.id, e]));
  const reordered = ids.map(id => byId.get(id)).filter(Boolean);
  if (reordered.length !== ids.length || !reordered.length) return;
  saveEngineList(reordered);
  document.dispatchEvent(new CustomEvent('engine-list-reordered'));
}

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

// ===== 站点图标覆盖 =====
// 为特定域名提供 fill="currentColor" 的矢量标记，常态随明暗主题保持中性深/浅色，开启自适应图标色时随主题色着色。
const SITE_ICON_OVERRIDES = {
  "github.com": {
    viewBox: "-8 -8 528 528",
    body: "<path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M256 6.3C114.6 6.3 0 120.9 0 262.3c0 113.3 73.3 209 175 242.9c12.8 2.2 17.6-5.4 17.6-12.2c0-6.1-.3-26.2-.3-47.7c-64.3 11.8-81-15.7-86.1-30.1c-2.9-7.4-15.4-30.1-26.2-36.2c-9-4.8-21.8-16.6-.3-17c20.2-.3 34.6 18.6 39.4 26.2c23 38.7 59.8 27.8 74.6 21.1c2.2-16.6 9-27.8 16.3-34.2c-57-6.4-116.5-28.5-116.5-126.4c0-27.8 9.9-50.9 26.2-68.8c-2.6-6.4-11.5-32.6 2.6-67.8c0 0 21.4-6.7 70.4 26.2c20.5-5.8 42.2-8.6 64-8.6s43.5 2.9 64 8.6c49-33.3 70.4-26.2 70.4-26.2c14.1 35.2 5.1 61.4 2.6 67.8c16.3 17.9 26.2 40.6 26.2 68.8c0 98.2-59.8 120-116.8 126.4c9.3 8 17.3 23.4 17.3 47.4c0 34.2-.3 61.8-.3 70.4c0 6.7 4.8 14.7 17.6 12.2C438.7 471.3 512 375.3 512 262.3c0-141.4-114.6-256-256-256\"/>"
  }
};

// 取某个 URL 的站点图标覆盖项；忽略 www. 前缀与大小写，子域不匹配
function getSiteIconOverride(urlStr) {
  const host = String(getDomain(urlStr) || "").replace(/^www\./i, "").toLowerCase();
  return host ? (SITE_ICON_OVERRIDES[host] || null) : null;
}

// 对用户输入进行 HTML 转义，防止 XSS
function sanitizeInput(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/`/g, '&#96;');
}

// 反转 HTML 转义，用于把转义过的文本还原显示（&amp; 放最后，避免二次解码）
function decodeInput(str) {
  return String(str)
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#96;/g, '`')
    .replace(/&amp;/g, '&');
}

// ===== 重写下拉菜单(Custom Select) =====

  // 清除下拉面板的内联样式（transform/visibility），保留 --dd-clip-closed 使收起动画沿原选中项收回
  function clearDropdownInlineStyles(dd) {
    dd.style.transform = '';
    dd.style.visibility = '';
  }

  // 收起所有展开中的自定义下拉浮层；exceptDisplay 对应的那一个保留
  function closeAllDropdowns(exceptDisplay) {
    document.querySelectorAll('.custom-select-dropdown.active').forEach(dd => {
      if (exceptDisplay && dd._display === exceptDisplay) return;
      dd.classList.remove('active');
      clearDropdownInlineStyles(dd);
      dd._display?.classList.remove('active');
      dd._display?.setAttribute('aria-expanded', 'false');
      if (dd._anchor) {
        dd._anchor.classList.remove('submenu-open');
        dd._anchor = null;
      }
    });
  }

  // 收起指定容器内触发器对应的下拉浮层及其二级子菜单
  function closeDropdownsIn(container) {
    if (!container) return;
    document.querySelectorAll('.custom-select-dropdown.active').forEach(dd => {
      if (dd._display && container.contains(dd._display)) {
        dd.classList.remove('active');
        clearDropdownInlineStyles(dd);
        dd._display.classList.remove('active');
        dd._display.setAttribute('aria-expanded', 'false');
        if (dd.getAttribute('data-for-select') === 'select-icon-mode') {
          const presetPanel = document.getElementById('icon-preset-panel');
          if (presetPanel) {
            presetPanel.classList.remove('active');
            clearDropdownInlineStyles(presetPanel);
            presetPanel._anchor?.classList.remove('submenu-open');
            presetPanel._anchor = null;
          }
        }
      }
    });
  }

  // 定位「预置」图标二级下拉面板：贴合锚点右侧，空间不足则改放左侧
  function placeIconPresetPanel(anchor, panel) {
    const anchorRect = anchor.getBoundingClientRect();
    const panelW = panel.offsetWidth;
    const panelH = panel.offsetHeight;
    let left = anchorRect.right + 4;
    if (left + panelW > window.innerWidth - 8) {
      left = Math.max(8, anchorRect.left - panelW - 4);
    }
    let top = anchorRect.top;
    if (top + panelH > window.innerHeight - 8) {
      top = Math.max(8, window.innerHeight - panelH - 8);
    }
    panel.style.left = left + 'px';
    panel.style.top = top + 'px';
  }

  // 原位展开定位：使当前选中项与触发器原位重合，容器 6px 内边距外扩包裹触发器；
  // 返回收起态紧包选中项的 clip-path 蒙版值
  function placeDropdown(display, dd, { centerSelected = true } = {}) {
    const anchor = display.closest('.custom-select-wrapper') || display;
    const rect = anchor.getBoundingClientRect();
    const surface = dd.querySelector('.custom-select-surface') || dd;
    const pad = 6;
    dd.style.width = 'auto';
    dd.style.minWidth = Math.max(100, Math.round(rect.width) + pad * 2) + 'px';
    const dropdownHeight = surface.offsetHeight;
    const dropdownWidth = dd.offsetWidth;
    const preferredLeft = display.closest('.form-row')
      ? (rect.left - pad)
      : (rect.right + pad - dropdownWidth);
    const left = Math.max(4, Math.min(preferredLeft, window.innerWidth - dropdownWidth - 4));

    const selectedEl = surface.querySelector('.custom-select-option.selected')
      || surface.querySelector('.custom-select-option');
    if (centerSelected && selectedEl && surface.scrollHeight > surface.clientHeight) {
      surface.scrollTop = Math.max(
        0,
        selectedEl.offsetTop + selectedEl.offsetHeight / 2 - surface.clientHeight / 2
      );
    }

    const displayCenterY = rect.top + rect.height / 2;
    const selTop = selectedEl ? (selectedEl.offsetTop - surface.scrollTop) : pad;
    const selBottom = selectedEl ? (selTop + selectedEl.offsetHeight) : (dropdownHeight - pad);
    const selectedCenterInDd = (selTop + selBottom) / 2;
    const rawTop = displayCenterY - selectedCenterInDd;
    const maxTop = Math.max(4, window.innerHeight - dropdownHeight - 4);
    const top = Math.max(4, Math.min(rawTop, maxTop));

    dd.style.top = Math.round(top) + 'px';
    dd.style.left = Math.round(left) + 'px';

    const clipTop = Math.max(0, Math.round(selTop - pad));
    const clipBottom = Math.max(0, Math.round(dropdownHeight - (selBottom + pad)));
    return `inset(${clipTop}px 0px ${clipBottom}px 0px round 12px)`;
  }

  function initCustomSelects() {
    const displays = document.querySelectorAll('.custom-select-display');
    displays.forEach(display => {
      const selectId = display.getAttribute('data-for');
      const nativeSelect = document.getElementById(selectId);
      if (!nativeSelect) return;

      const textEl = display.querySelector('.custom-select-text');
      let dropdown = null;

      display.tabIndex = display.classList.contains('disabled') ? -1 : 0;
      display.setAttribute('role', 'combobox');
      display.setAttribute('aria-haspopup', 'listbox');
      display.setAttribute('aria-expanded', 'false');
      const selectAria = nativeSelect.getAttribute('aria-label');
      if (selectAria && !display.getAttribute('aria-label')) {
        display.setAttribute('aria-label', selectAria);
      }

      // 关闭所有其他已打开的下拉（除了 exceptDisplay 对应的那个）
      function closeAll(exceptDisplay) {
        closeAllDropdowns(exceptDisplay);
      }

      // 将原生 select 的选中项文本同步到自定义显示组件
      function updateDisplayText() {
        const selectedOption = nativeSelect.options[nativeSelect.selectedIndex];
        if (selectedOption) {
          textEl.textContent = selectedOption.textContent.trim();
          syncOverflowScroll(display);
        }
      }

      // 根据当前选中项计算下拉面板原位对齐的位置与蒙版起点
      function positionDropdown() {
        if (!dropdown) return;
        dropdown._closedClip = placeDropdown(display, dropdown, { centerSelected: true });
      }

      // 激活下拉面板：以选中项为蒙版起点向四周展开，文字原位不动
      function activateDropdown() {
        const surface = dropdown.querySelector('.custom-select-surface');
        const closedClip = dropdown._closedClip || 'inset(0px 0px 0px 0px round 12px)';
        dropdown.style.setProperty('--dd-clip-closed', closedClip);
        if (surface) {
          surface.style.transition = 'none';
          surface.style.clipPath = closedClip;
        }
        dropdown.style.visibility = 'visible';

        // 强制重排，确保剪裁蒙版起点生效
        void dropdown.offsetHeight;

        if (surface) {
          surface.style.transition = '';
          surface.style.clipPath = '';
        }
        display.classList.add('active');
        display.setAttribute('aria-expanded', 'true');
        dropdown.classList.add('active');
        syncOverflowScroll(dropdown);
      }

      function openDropdown(focusOption = false) {
        closeAll(display);
        if (!dropdown || !dropdown.isConnected) {
          buildDropdown();
        } else {
          dropdown.querySelectorAll('.custom-select-option').forEach((optEl) => {
            optEl.classList.toggle('selected', optEl.getAttribute('data-value') === nativeSelect.value);
          });
          positionDropdown();
        }
        activateDropdown();
        if (focusOption && dropdown) {
          const targetOpt = dropdown.querySelector('.custom-select-option.selected:not(.disabled)') ||
            dropdown.querySelector('.custom-select-option:not(.disabled)');
          targetOpt?.focus({ preventScroll: true });
        }
      }

      // 构建下拉面板 DOM —— 从原生 select 的 options 生成自定义选项
      function buildDropdown() {
        if (dropdown) dropdown.remove();
        dropdown = document.createElement('div');
        dropdown.className = 'custom-select-dropdown select-reveal-dropdown';
        dropdown._display = display;
        dropdown.setAttribute('data-for-select', selectId);

        const surface = document.createElement('div');
        surface.className = 'custom-select-surface';
        dropdown.appendChild(surface);

        Array.from(nativeSelect.options).forEach((opt, index) => {
          // 隐藏选项（如「动态颜色」的默认态）只在原生 select 里用于回显，不进下拉面板
          if (opt.hidden) return;
          const optionEl = document.createElement('div');
          optionEl.className = 'custom-select-option';
          optionEl.setAttribute('role', 'option');
          optionEl.textContent = opt.textContent.trim();
          optionEl.setAttribute('data-value', opt.value);
          if (index === nativeSelect.selectedIndex) {
            optionEl.classList.add('selected');
          }
          surface.appendChild(optionEl);
          // 原生 option 被禁用时：只展示、不选中，但依然要吃掉这次点击，
          // 否则事件会冒泡到 document，被当成"点击面板外部"而把设置面板收起来
          if (opt.disabled || opt.hasAttribute('data-md-disabled')) {
            optionEl.classList.add('disabled');
            optionEl.addEventListener('click', (e) => e.stopPropagation());
            return;
          }
          optionEl.tabIndex = -1;
          if (selectId === 'select-icon-mode' && opt.value === 'preset') {
            optionEl.addEventListener('click', (e) => {
              e.stopPropagation();
              window.dispatchEvent(new CustomEvent('liteStart:openIconPreset', {
                detail: { optionEl }
              }));
            });
            return;
          }
          optionEl.addEventListener('click', (e) => {
            e.stopPropagation();
            nativeSelect.value = opt.value;
            nativeSelect.dispatchEvent(new Event('change', { bubbles: true }));
            closeAll(null);
            updateDisplayText();
          });
        });

        // 键盘在下拉项间上下移动、确认、Esc/Tab 收起并归还焦点到触发器
        dropdown.addEventListener('keydown', (e) => {
          const enabled = Array.from(dropdown.querySelectorAll('.custom-select-option:not(.disabled)'));
          if (!enabled.length) return;
          const idx = enabled.indexOf(document.activeElement);
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            e.stopPropagation();
            enabled[(idx + 1 + enabled.length) % enabled.length].focus({ preventScroll: true });
          } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            e.stopPropagation();
            enabled[(idx - 1 + enabled.length) % enabled.length].focus({ preventScroll: true });
          } else if (e.key === 'Enter' || e.key === ' ') {
            if (idx >= 0) {
              e.preventDefault();
              e.stopPropagation();
              const chosen = enabled[idx];
              chosen.click();
              if (!dropdown.classList.contains('active')) {
                display.focus({ preventScroll: true });
              }
            }
          } else if (e.key === 'Escape') {
            e.preventDefault();
            e.stopPropagation();
            closeAll(null);
            display.focus({ preventScroll: true });
          } else if (e.key === 'Tab') {
            // 将焦点先归还给触发器再关闭，交由浏览器默认 Tab 顺延到面板内下一项
            display.focus({ preventScroll: true });
            closeAll(null);
          }
        });

        // 浮层内部的点击一律不外传：避免点到禁用项或空白时被当成外部点击
        dropdown.addEventListener('click', (e) => e.stopPropagation());

        // 挂到 body 上，脱离父容器 overflow 裁剪
        document.body.appendChild(dropdown);
        positionDropdown();
      }

      // 合并行模式（设置行内嵌下拉）：点击整行任意位置都视为触发下拉，
      // 行内的开关、按钮、链接、提示图标等子控件除外。
      // 先阻止冒泡：否则原始点击继续冒泡到 document 的「点外关闭」逻辑，
      // 会把刚展开的下拉立刻关掉。
      const hostRow = display.closest('.setting-row');
      if (hostRow) {
        hostRow.addEventListener('click', (e) => {
          if (e.target.closest('.custom-select-display, .custom-select-dropdown, .switch-container, button, a, input, .tooltip-icon')) return;
          e.stopPropagation();
          display.dispatchEvent(new MouseEvent('click', { bubbles: true }));
        });
      }

      // 点击触发器：切换下拉的展开/收起
      display.addEventListener('click', (e) => {
        e.stopPropagation();
        if (display.classList.contains('disabled')) return;
        if (display.classList.contains('active')) {
          closeAll(null);
        } else {
          openDropdown(false);
        }
      });

      // 键盘在触发器上展开或关闭下拉（面板内上下键留给面板行切换，仅回车/空格展开）
      display.addEventListener('keydown', (e) => {
        if (display.classList.contains('disabled')) return;
        const inPopover = !!display.closest('.popover-panel');
        const isToggleKey = e.key === 'Enter' || e.key === ' ';
        const isArrowOpen = !inPopover && (e.key === 'ArrowDown' || e.key === 'ArrowUp');
        if (isToggleKey || isArrowOpen) {
          e.preventDefault();
          e.stopPropagation();
          if (display.classList.contains('active') && isToggleKey) {
            closeAll(null);
          } else {
            openDropdown(true);
          }
        }
      });

      // 原生 select 变化时同步 UI
      nativeSelect.addEventListener('change', () => {
        updateDisplayText();
        if (dropdown) {
          dropdown.querySelectorAll('.custom-select-option').forEach((optEl) => {
            optEl.classList.toggle('selected', optEl.getAttribute('data-value') === nativeSelect.value);
          });
        }
      });

      updateDisplayText();
    });

    // 点击页面其他位置时关闭所有下拉
    document.addEventListener('click', (e) => {
      const isClickOnDropdown = e.target.closest('.custom-select-dropdown');
      const isClickOnDisplay = e.target.closest('.custom-select-display');
      if (!isClickOnDropdown && !isClickOnDisplay) {
        closeAllDropdowns();
      }
      // 同步收掉关于页「更新」拆分按钮弹出的菜单
      window.dispatchEvent(new Event('liteStart:hideFloatingLayers'));
    });

    // ESC 键关闭所有下拉；下拉已展开但焦点尚在外部时，上下键直接切入选项列表
    document.addEventListener('keydown', (e) => {
      const activeDd = document.querySelector('.custom-select-dropdown.active:not(#icon-preset-panel)');
      if (!activeDd) return;
      if (e.key === 'Escape') {
        const anchor = activeDd._display;
        e.preventDefault();
        e.stopImmediatePropagation();
        closeAllDropdowns();
        anchor?.focus({ preventScroll: true });
      } else if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && !activeDd.contains(document.activeElement)) {
        const enabled = Array.from(activeDd.querySelectorAll('.custom-select-option:not(.disabled)'));
        if (!enabled.length) return;
        e.preventDefault();
        e.stopImmediatePropagation();
        const selected = activeDd.querySelector('.custom-select-option.selected:not(.disabled)');
        const target = selected || (e.key === 'ArrowDown' ? enabled[0] : enabled[enabled.length - 1]);
        target.focus({ preventScroll: true });
      }
    });

    // 滚动/窗口大小变化时重新定位下拉面板
    // 如果触发器已不可见则直接关闭
    function repositionOrClose(e) {
      if (e && e.target instanceof Element && e.target.closest('.custom-select-dropdown')) return;
      const activeDropdowns = document.querySelectorAll('.custom-select-dropdown.active');
      if (!activeDropdowns.length) return;
      let presetPanel = null;
      activeDropdowns.forEach(dd => {
        if (dd.id === 'icon-preset-panel') {
          presetPanel = dd;
          return;
        }
        const display = dd._display;
        if (!display || !document.body.contains(display)) {
          dd.classList.remove('active');
          clearDropdownInlineStyles(dd);
          if (display) display.classList.remove('active');
          return;
        }
        const rect = display.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight || rect.right < 0 || rect.left > window.innerWidth) {
          dd.classList.remove('active');
          clearDropdownInlineStyles(dd);
          display.classList.remove('active');
          return;
        }
        dd._closedClip = placeDropdown(display, dd, { centerSelected: false });
        dd.style.setProperty('--dd-clip-closed', dd._closedClip);
      });
      if (presetPanel) {
        const anchor = presetPanel._anchor;
        const parentDd = anchor?.closest('.custom-select-dropdown');
        if (!anchor || !parentDd?.classList.contains('active')) {
          presetPanel.classList.remove('active');
          clearDropdownInlineStyles(presetPanel);
          anchor?.classList.remove('submenu-open');
          presetPanel._anchor = null;
        } else {
          placeIconPresetPanel(anchor, presetPanel);
        }
      }
    }

  const settingsPanel = document.getElementById('popover-settings');
  if (settingsPanel) {
    settingsPanel.addEventListener('scroll', repositionOrClose);
  }
  window.addEventListener('resize', repositionOrClose);
  window.addEventListener('scroll', repositionOrClose, true);
}

// 丢弃已缓存的下拉面板：下次展开时按原生 select 重建
function discardCustomSelectDropdown(selectId) {
  const stale = document.querySelector('.custom-select-dropdown[data-for-select="' + selectId + '"]');
  if (!stale) return;
  // 面板与触发器的展开态需一起清除
  if (stale._display) stale._display.classList.remove('active');
  stale.remove();
}

// 重新同步自定义下拉菜单的显示文本与选项（语言切换后调用）
function refreshCustomSelects() {
  document.querySelectorAll('.custom-select-display').forEach(display => {
    const selectId = display.getAttribute('data-for');
    const nativeSelect = document.getElementById(selectId);
    if (!nativeSelect) return;
    const textEl = display.querySelector('.custom-select-text');
    const selectedOption = nativeSelect.options[nativeSelect.selectedIndex];
    if (selectedOption) {
      textEl.textContent = selectedOption.textContent.trim();
    }
    // 刷新"所有已创建"的浮层，而不只是当前打开的那个：
    // 浮层是懒创建后缓存复用的，切语言时它多半是关着的，只改 active 的那个
    // 会让下次打开时仍是旧语言的选项文本（表现为"必须刷新页面"）。
    document.querySelectorAll('.custom-select-dropdown[data-for-select="' + selectId + '"]')
      .forEach(dropdown => {
        const options = Array.from(nativeSelect.options);
        dropdown.querySelectorAll('.custom-select-option').forEach((optEl) => {
          const val = optEl.getAttribute('data-value');
          const src = options.find(o => o.value === val);
          if (src) optEl.textContent = src.textContent.trim();
          optEl.classList.toggle('selected', val === nativeSelect.value);
        });
      });
  });
  syncOverflowScroll();
}

//  检查更新实现
// 语义化版本比较：a>b 返回 1，a<b 返回 -1，相等返回 0
// 不能用字符串比，"1.10.0" 在字符串里小于 "1.9.0"
function compareVersions(a, b) {
  const pa = String(a).replace(/^v/i, '').split('.').map(n => parseInt(n, 10) || 0);
  const pb = String(b).replace(/^v/i, '').split('.').map(n => parseInt(n, 10) || 0);
  const len = Math.max(pa.length, pb.length);
  for (let i = 0; i < len; i++) {
    const x = pa[i] || 0, y = pb[i] || 0;
    if (x > y) return 1;
    if (x < y) return -1;
  }
  return 0;
}

// 拉取最新 release；若仓库只有 tag 没建 release，回退到 /tags
async function fetchLatestRelease() {
  const headers = { 'Accept': 'application/vnd.github+json' };

  let res = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/releases/latest`, { headers });
  if (res.ok) {
    const data = await res.json();
    return {
      tag: data.tag_name,
      url: data.html_url,
      publishedAt: data.published_at
    };
  }

  // 404：说明没有 stable release（全发成了 prerelease 或纯 tag）
  if (res.status === 404) {
    res = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/tags`, { headers });
    if (res.ok) {
      const list = await res.json();
      if (Array.isArray(list) && list.length) {
        // /tags 接口不返回发布日期，此分支下 (261003) 会省略
        return {
          tag: list[0].name,
          url: `https://github.com/${GITHUB_REPO}/releases`,
          publishedAt: null
        };
      }
    }
  }

  throw new Error('HTTP ' + res.status);
}

// 检查更新--12小时缓存
// 缓存只存远端原始信息（tag / url / publishedAt），hasUpdate 每次按当前
// APP_VERSION 现算：若把算好的结果整包缓存，改版本号或升级后 12 小时内
// 拿到的仍是旧结论（例如从 1.8.10 改回 1.8.6 也照样显示“无更新”）。
async function checkForUpdate({ force = false } = {}) {
  const CACHE_KEY = 'ntp_update_check';
  const INTERVAL = 12 * 60 * 60 * 1000;

  let remote = null;
  if (!force) {
    const cached = Storage.get(CACHE_KEY, null);
    if (cached && Date.now() - cached.checkedAt < INTERVAL) {
      remote = cached.remote
        // 兼容旧格式：早期缓存把整个结果放在 result 里
        || (cached.result && cached.result.tag
          ? { tag: cached.result.tag, url: cached.result.url, publishedAt: null }
          : null);
    }
  }

  if (!remote) {
    try {
      remote = await fetchLatestRelease();
    } catch (e) {
      console.warn('检查更新失败:', e);
      return null;   // 静默失败：不打扰用户，控制台留痕即可
    }
    Storage.set(CACHE_KEY, { checkedAt: Date.now(), remote });
  }

  const latest = String(remote.tag || '').replace(/^v/i, '');
  return {
    tag: remote.tag,
    latest,                                        // "版本号"
    hasUpdate: compareVersions(latest, APP_VERSION) > 0,
    url: remote.url                                // release 页面
  };
}

document.addEventListener('DOMContentLoaded', () => {
  // DOM元素引用
  const btnSettings = document.getElementById('settings');
  const popoverSettings = document.getElementById('popover-settings');

  // 面板展开期间，让触发按钮保持悬停高亮，直到面板关闭
  function syncHeaderButtonActive() {
    btnSettings?.classList.toggle('active', !!popoverSettings?.classList.contains('active'));
  }
  if (typeof MutationObserver === 'function' && popoverSettings) {
    const headerButtonObserver = new MutationObserver(syncHeaderButtonActive);
    headerButtonObserver.observe(popoverSettings, { attributes: true, attributeFilter: ['class'] });
  }

  const selectSearchEngine = document.getElementById('select-search-engine');
  const btnEditEngines = document.getElementById('btn-edit-engines');
  const modalEditEngines = document.getElementById('modal-edit-engines');
  const btnEditEnginesDone = document.getElementById('btn-edit-engines-done');
  const btnAddEngine = document.getElementById('btn-add-engine');
  const engineActionMenu = document.getElementById('engine-action-menu');
  const toggleHistorySwitch = document.getElementById('toggle-history-switch');
  const toggleEmptySearchHome = document.getElementById('toggle-empty-search-home');
  const modalEmptySearchHome = document.getElementById('modal-empty-search-home');
  const btnEmptySearchHomeOk = document.getElementById('btn-empty-search-home-ok');
  const modalSearchToolsIntro = document.getElementById('modal-search-tools-intro');
  const btnSearchToolsIntroOk = document.getElementById('btn-search-tools-intro-ok');
  const selectQuicklinks = document.getElementById('select-quicklinks');
  const selectQuicklinkPosition = document.getElementById('select-quicklink-position');
  const quicklinksElem = document.getElementById('quicklinks');
  const logoContainer = document.getElementById('logo');
  const selectLanguage = document.getElementById('select-language');

  // 编辑页面布局相关 DOM（布局设置现在是设置面板内的二级页）
  const toggleLogoSwitch = document.getElementById('toggle-logo-switch');
  const toggleSearchSwitch = document.getElementById('toggle-search-switch');
  const toggleQuicklinksSwitch = document.getElementById('toggle-quicklinks-switch');
  const toggleAddButtonSwitch = document.getElementById('toggle-add-button-switch');
  const selectLayout = document.getElementById('select-layout');
  const btnOpenLayoutModal = document.getElementById('btn-open-layout-modal');
  const btnCloseLayoutModal = document.getElementById('btn-close-layout-modal');

  // 设置面板内的二级页面（背景 / 布局 / 颜色 / 搜索 / 其他设置）
  const settingsPageBg = document.getElementById('settings-page-bg');
  const settingsPageLayout = document.getElementById('settings-page-layout');
  const settingsPageColor = document.getElementById('settings-page-color');
  const settingsPageOther = document.getElementById('settings-page-other');
  const settingsPageSearch = document.getElementById('settings-page-search');
  const btnOpenOtherModal = document.getElementById('btn-open-other-modal');
  const btnCloseOtherModal = document.getElementById('btn-close-other-modal');

  const SETTINGS_PAGE_ANIM_MS = 200;
  let settingsPageAnimTimer = null;

  /* 通用弹出面板高度过渡监听：内容尺寸变化时平滑过渡高度 */
  function observePopoverHeight(panel, targetSelector, {
    shouldSkip,
    hideOverflowY = false,
    onUpdate
  } = {}) {
    if (!panel || typeof ResizeObserver !== 'function') {
      return { cancel: () => {}, syncHeight: () => {}, suppress: () => {}, unsuppress: () => {} };
    }
    let heightAnim = null;
    let heightAnimTimer = null;
    let lastHeight = 0;
    let wasActive = false;
    let suppressCount = 0;

    const cancel = () => {
      if (heightAnim) {
        try { heightAnim.cancel(); } catch (e) { /* 已结束 */ }
        heightAnim = null;
      }
      if (heightAnimTimer) {
        clearTimeout(heightAnimTimer);
        heightAnimTimer = null;
      }
      if (hideOverflowY) panel.style.overflowY = '';
    };

    const syncHeight = () => {
      if (panel.classList.contains('active')) {
        lastHeight = panel.getBoundingClientRect().height;
      }
    };

    const suppress = () => { suppressCount++; };
    const unsuppress = () => { suppressCount = Math.max(0, suppressCount - 1); };

    if (typeof MutationObserver === 'function') {
      new MutationObserver(() => {
        const isActive = panel.classList.contains('active');
        if (isActive && !wasActive) {
          lastHeight = panel.getBoundingClientRect().height;
        } else if (!isActive && wasActive) {
          cancel();
          lastHeight = 0;
          closeDropdownsIn(panel);
        }
        wasActive = isActive;
      }).observe(panel, { attributes: true, attributeFilter: ['class'] });
    }

    const observer = new ResizeObserver(() => {
      if (!panel.classList.contains('active')) return;
      if (shouldSkip && shouldSkip()) return;
      if (suppressCount > 0) {
        lastHeight = panel.getBoundingClientRect().height;
        if (onUpdate) onUpdate();
        return;
      }
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const prevHeight = heightAnim ? panel.getBoundingClientRect().height : lastHeight;
      if (heightAnim) cancel();
      const endHeight = panel.getBoundingClientRect().height;
      if (!prevHeight || reduceMotion) {
        lastHeight = endHeight;
        if (onUpdate) onUpdate();
        return;
      }
      lastHeight = endHeight;
      if (Math.abs(endHeight - prevHeight) < 1) {
        if (onUpdate) onUpdate();
        return;
      }
      if (hideOverflowY) panel.style.overflowY = 'hidden';
      const finish = () => {
        cancel();
        if (onUpdate) onUpdate();
      };
      heightAnim = panel.animate(
        [{ height: prevHeight + 'px' }, { height: endHeight + 'px' }],
        { duration: SETTINGS_PAGE_ANIM_MS, easing: 'ease' }
      );
      heightAnim.onfinish = finish;
      heightAnim.oncancel = () => { heightAnim = null; };
      heightAnimTimer = setTimeout(finish, SETTINGS_PAGE_ANIM_MS + 60);
    });

    panel.querySelectorAll(targetSelector).forEach((el) => observer.observe(el));
    window.addEventListener('resize', () => {
      if (panel.classList.contains('active') && !(shouldSkip && shouldSkip()) && !heightAnim) {
        lastHeight = panel.getBoundingClientRect().height;
      }
    });

    const ctrl = { cancel, syncHeight, suppress, unsuppress };
    panel._heightCtrl = ctrl;
    return ctrl;
  }

  /* 通用面板项目出现/消失动画：按自然盒模型尺寸平滑展开与收起 */
  const panelItemAnimMap = new WeakMap();

  function setPanelItemVisible(el, open, { clipPath = 'inset(0)' } = {}) {
    if (!el) return;
    const prev = panelItemAnimMap.get(el);
    if (prev && prev.target === open) return;
    if (!prev && !el.hidden === open) return;

    const panel = el.closest('.popover-panel');
    const subpage = el.closest('.settings-page');
    const inMainOfSettings = panel === popoverSettings && !subpage;
    const isPageVisible = subpage
      ? subpage.classList.contains('active')
      : (inMainOfSettings ? !panel.classList.contains('in-subpage') : true);
    const isPanelAnimating = panel === popoverSettings && Boolean(settingsPageAnimTimer);
    const canAnimate = Boolean(
      panel?.classList.contains('active') &&
      isPageVisible &&
      !isPanelAnimating &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );

    const readBox = () => {
      const cs = getComputedStyle(el);
      const isBorderBox = cs.boxSizing === 'border-box';
      const rectH = el.getBoundingClientRect().height;
      const paddingTop = parseFloat(cs.paddingTop) || 0;
      const paddingBottom = parseFloat(cs.paddingBottom) || 0;
      const borderTopWidth = parseFloat(cs.borderTopWidth) || 0;
      const borderBottomWidth = parseFloat(cs.borderBottomWidth) || 0;
      const opacity = parseFloat(cs.opacity);
      return {
        height: isBorderBox ? rectH : Math.max(0, rectH - paddingTop - paddingBottom - borderTopWidth - borderBottomWidth),
        marginTop: parseFloat(cs.marginTop) || 0,
        marginBottom: parseFloat(cs.marginBottom) || 0,
        paddingTop,
        paddingBottom,
        borderTopWidth,
        borderBottomWidth,
        opacity: Number.isNaN(opacity) ? (open ? 0 : 1) : opacity
      };
    };

    const zeroBox = {
      height: 0,
      marginTop: 0,
      marginBottom: 0,
      paddingTop: 0,
      paddingBottom: 0,
      borderTopWidth: 0,
      borderBottomWidth: 0,
      opacity: 0
    };

    if (!canAnimate) {
      if (prev) prev.abort();
      el.hidden = !open;
      return;
    }

    let from;
    if (prev) {
      from = readBox();
      prev.abort();
    } else if (open) {
      from = { ...zeroBox };
    } else {
      from = readBox();
      from.opacity = 1;
    }

    el.hidden = false;
    const to = open ? { ...readBox(), opacity: 1 } : { ...zeroBox };
    const fromY = -4 * (1 - from.opacity);
    const toY = open ? 0 : -4;

    const toKeyframe = (box, y) => ({
      height: box.height + 'px',
      marginTop: box.marginTop + 'px',
      marginBottom: box.marginBottom + 'px',
      paddingTop: box.paddingTop + 'px',
      paddingBottom: box.paddingBottom + 'px',
      borderTopWidth: box.borderTopWidth + 'px',
      borderBottomWidth: box.borderBottomWidth + 'px',
      opacity: box.opacity,
      transform: `translateY(${y}px)`
    });

    const heightCtrl = panel?._heightCtrl;
    el.style.minHeight = '0px';
    el.style.clipPath = clipPath;
    el.style.pointerEvents = open ? '' : 'none';
    heightCtrl?.suppress();

    let cleaned = false;
    const cleanup = (finished) => {
      if (cleaned) return;
      cleaned = true;
      if (panelItemAnimMap.get(el) === state) {
        panelItemAnimMap.delete(el);
      }
      el.style.minHeight = '';
      el.style.clipPath = '';
      el.style.pointerEvents = '';
      if (finished && !open) el.hidden = true;
      if (panel?.classList.contains('active')) {
        heightCtrl?.syncHeight();
        if (panel === popoverSettings) updateSettingsScrollbar();
      }
      heightCtrl?.unsuppress();
      if (finished && open) syncOverflowScroll(el);
    };

    const anim = el.animate(
      [toKeyframe(from, fromY), toKeyframe(to, toY)],
      { duration: SETTINGS_PAGE_ANIM_MS, easing: 'ease' }
    );
    const state = {
      target: open,
      anim,
      abort: () => {
        try { anim.cancel(); } catch (e) { /* 已结束 */ }
        cleanup(false);
      }
    };
    panelItemAnimMap.set(el, state);
    anim.onfinish = () => cleanup(true);
    anim.oncancel = () => cleanup(false);
  }

  const settingsHeightCtrl = observePopoverHeight(
    popoverSettings,
    ':scope > .settings-content, :scope > .settings-page',
    {
      shouldSkip: () => Boolean(settingsPageAnimTimer),
      hideOverflowY: true,
      onUpdate: () => updateSettingsScrollbar()
    }
  );

  let currentSettingsPage = 'main';

  // 仅切换页面的显示状态（不含动画），供动画与"减少动态效果"两条路径复用
  function applySettingsPageClasses(name) {
    const isMain = name === 'main';
    popoverSettings?.classList.toggle('in-subpage', !isMain);
    settingsPageBg?.classList.toggle('active', name === 'bg');
    settingsPageLayout?.classList.toggle('active', name === 'layout');
    settingsPageColor?.classList.toggle('active', name === 'color');
    settingsPageOther?.classList.toggle('active', name === 'other');
    settingsPageSearch?.classList.toggle('active', name === 'search');
  }

  // 切页后保持焦点留在当前可见页内，避免原按钮隐藏后焦点掉回 body
  function focusSettingsPageTarget(name, prevPage) {
    if (!popoverSettings?.classList.contains('active')) return;
    if (name !== 'main') {
      const pageMap = {
        bg: settingsPageBg,
        layout: settingsPageLayout,
        color: settingsPageColor,
        other: settingsPageOther,
        search: settingsPageSearch
      };
      pageMap[name]?.querySelector('.settings-back-btn')?.focus({ preventScroll: true });
    } else if (prevPage && prevPage !== 'main') {
      const triggerMap = {
        bg: btnOpenBgModal,
        layout: btnOpenLayoutModal,
        color: btnOpenColorModal,
        other: btnOpenOtherModal,
        search: btnOpenSearchModal
      };
      triggerMap[prevPage]?.focus({ preventScroll: true });
    }
  }

  function showSettingsPage(name) {
    if (!popoverSettings) return;
    const prevPage = currentSettingsPage;
    currentSettingsPage = name;
    closeDropdownsIn(popoverSettings);

    if (settingsPageAnimTimer) {
      clearTimeout(settingsPageAnimTimer);
      settingsPageAnimTimer = null;
    }
    settingsHeightCtrl.cancel();
    popoverSettings.style.transition = '';
    popoverSettings.style.height = '';
    popoverSettings.style.overflowY = '';
    popoverSettings.classList.remove('page-fading');

    // 系统开启"减少动态效果"时直接切换，不做过渡
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      applySettingsPageClasses(name);
      focusSettingsPageTarget(name, prevPage);
      syncOverflowScroll(popoverSettings);
      popoverSettings.scrollTop = 0;
      settingsHeightCtrl.syncHeight();
      updateSettingsScrollbar();
      revealSettingsScrollbar();
      return;
    }

    // FLIP：记住旧高度 → 切页面 → 量出新高度 → 从旧高度过渡过去
    const startHeight = popoverSettings.offsetHeight;

    // 测量前先把滑块归零（否则它的溢出会算进 scrollHeight），同时记下当前尺寸用于淡出
    const prevThumbHeight = settingsScrollbarThumb ? settingsScrollbarThumb.style.height : '';
    const prevThumbTransform = settingsScrollbarThumb ? settingsScrollbarThumb.style.transform : '';
    if (settingsScrollbarThumb) {
      settingsScrollbarThumb.style.height = '0px';
      settingsScrollbarThumb.style.transform = 'none';
    }

    popoverSettings.classList.add('page-fading');
    applySettingsPageClasses(name);
    focusSettingsPageTarget(name, prevPage);
    syncOverflowScroll(popoverSettings);
    popoverSettings.scrollTop = 0;

    void popoverSettings.offsetHeight;
    popoverSettings.style.height = 'auto';
    void popoverSettings.offsetHeight;
    // auto 状态下量得的高度已受 max-height: 85vh 约束
    const endHeight = popoverSettings.getBoundingClientRect().height;
    const endScrollHeight = popoverSettings.scrollHeight;

    // 滚动条与页面内容在同一时刻过渡：
    // 目标页面放不下 → 显示（2s 后隐藏）；放得下 → 带着原尺寸随旧内容一起淡出
    if (settingsScrollbar && settingsScrollbarThumb) {
      const metrics = computeSettingsScrollbarMetrics(endHeight, endScrollHeight);
      settingsScrollbarCanScroll = metrics.maxScroll > 2;
      if (settingsScrollbarCanScroll) {
        settingsScrollbarThumb.style.height = metrics.thumbHeight + 'px';
        settingsScrollbarThumb.style.transform = 'translateY(' + SETTINGS_SCROLLBAR_INSET + 'px)';
        revealSettingsScrollbar();
      } else {
        settingsScrollbarThumb.style.height = prevThumbHeight;
        settingsScrollbarThumb.style.transform = prevThumbTransform;
        hideSettingsScrollbar();
      }
    }

    popoverSettings.style.height = startHeight + 'px';
    void popoverSettings.offsetHeight;
    popoverSettings.style.transition = 'height ' + SETTINGS_PAGE_ANIM_MS + 'ms ease';
    popoverSettings.style.overflowY = 'hidden';
    popoverSettings.style.height = endHeight + 'px';

    // 下一帧取消遮罩状态，触发内容 0 → 1 的淡入
    requestAnimationFrame(() => {
      popoverSettings.classList.remove('page-fading');
    });

    // 过渡结束后交还高度控制权（回到 auto），保留原有滚动行为
    settingsPageAnimTimer = setTimeout(() => {
      popoverSettings.style.transition = '';
      popoverSettings.style.height = '';
      popoverSettings.style.overflowY = '';
      settingsPageAnimTimer = null;
      settingsHeightCtrl.syncHeight();
      // 只同步几何；显隐时机已在切换那一刻按目标页面决定
      updateSettingsScrollbar();
    }, SETTINGS_PAGE_ANIM_MS + 30);
  }

  // 面板内键盘方向键导航与 ESC 收起（设置面板主页及二级页）
  const PANEL_FOCUSABLE_SELECTOR = [
    'button:not([disabled]):not([tabindex="-1"])',
    'a[href]:not([tabindex="-1"])',
    'input:not([disabled]):not([type="hidden"]):not([type="file"]):not([tabindex="-1"])',
    '[tabindex="0"]'
  ].join(', ');

  function getActivePopoverContext() {
    if (popoverSettings?.classList.contains('active')) {
      const inSubpage = popoverSettings.classList.contains('in-subpage');
      const scope = inSubpage
        ? popoverSettings.querySelector(':scope > .settings-page.active')
        : popoverSettings;
      return { panel: popoverSettings, trigger: btnSettings, scope, isMainSettings: !inSubpage };
    }
    return null;
  }

  function getPopoverNavRows(ctx) {
    if (!ctx || !ctx.scope) return [];
    const containers = ctx.isMainSettings
      ? Array.from(ctx.panel.querySelectorAll(':scope > .settings-content'))
      : [ctx.scope];
    const items = [];
    containers.forEach((box) => {
      box.querySelectorAll(PANEL_FOCUSABLE_SELECTOR).forEach((el) => {
        if (el.closest('[hidden], .disabled, [inert]')) return;
        if (el.offsetParent === null) return;
        items.push(el);
      });
    });

    // 同行横向控件合并为一行，↑/↓ 按行切换，←/→ 在行内左右切换
    const rows = [];
    const groupMap = new Map();
    items.forEach((el) => {
      const groupEl = el.closest('.segmented-control, .md-preset-grid, .setting-row, .engine-list-item, #wallpaper-file-row');
      if (groupEl) {
        let row = groupMap.get(groupEl);
        if (!row) {
          row = { groupEl, items: [] };
          groupMap.set(groupEl, row);
          rows.push(row);
        }
        row.items.push(el);
      } else {
        rows.push({ groupEl: null, items: [el] });
      }
    });
    return rows;
  }

  function pickRowEntryItem(row) {
    if (!row || !row.items.length) return null;
    if (row.items.length === 1) return row.items[0];
    if (row.groupEl?.matches('.segmented-control, .md-preset-grid')) {
      return row.items.find((el) => el.classList.contains('active') || el.classList.contains('selected')) || row.items[0];
    }
    if (row.groupEl?.classList.contains('setting-row')) {
      const primary = row.items.find((el) => !el.classList.contains('tooltip-icon'));
      if (primary) return primary;
    }
    return row.items[0];
  }

  document.addEventListener('keydown', (e) => {
    if (document.querySelector('.modal-overlay.active, .context-menu.active, .custom-select-dropdown.active')) return;
    const ctx = getActivePopoverContext();
    if (!ctx) return;

    if (e.key === 'Escape') {
      e.preventDefault();
      if (ctx.panel === popoverSettings && popoverSettings.classList.contains('in-subpage')) {
        showSettingsPage('main');
      } else {
        ctx.panel.classList.remove('active');
        ctx.trigger?.focus({ preventScroll: true });
      }
      return;
    }

    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp' && e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    const active = document.activeElement;
    const inPanel = active && ctx.panel.contains(active);
    const onTrigger = active === ctx.trigger;
    const onBody = !active || active === document.body || active === document.documentElement;
    if (!inPanel && !onTrigger && !onBody) return;

    const rows = getPopoverNavRows(ctx);
    if (!rows.length) return;

    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const step = e.key === 'ArrowDown' ? 1 : -1;
      const curRowIdx = inPanel ? rows.findIndex((r) => r.items.includes(active)) : -1;
      const nextRowIdx = curRowIdx < 0
        ? (step > 0 ? 0 : rows.length - 1)
        : (curRowIdx + step + rows.length) % rows.length;
      const nextEl = pickRowEntryItem(rows[nextRowIdx]);
      if (nextEl) {
        nextEl.focus({ preventScroll: true });
        (nextEl.closest('.setting-row, .settings-action-row, .engine-list-item, .settings-card, .settings-header') || nextEl)
          .scrollIntoView({ block: 'nearest' });
      }
      return;
    }

    if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && inPanel) {
      // 色相滑块保留原生左右键调值
      if (active instanceof HTMLInputElement && active.type === 'range') return;
      const row = rows.find((r) => r.items.includes(active));
      if (!row || row.items.length <= 1) return;
      e.preventDefault();
      const step = e.key === 'ArrowRight' ? 1 : -1;
      const colIdx = row.items.indexOf(active);
      row.items[(colIdx + step + row.items.length) % row.items.length].focus({ preventScroll: true });
    }
  });

  // ===== 设置面板的悬浮滚动条 =====
  // 原生滚动条在 Windows 上会占据内容宽度，这里隐藏它并自绘一条覆盖在内容上的滑块
  const settingsScrollbar = document.getElementById('settings-scrollbar');
  const settingsScrollbarThumb = document.getElementById('settings-scrollbar-thumb');
  // 上下安全间距（与面板 12px 圆角一致），避免滑块贴边被圆角裁切
  const SETTINGS_SCROLLBAR_INSET = 12;
  // 页面出现后 / 停止滚动后，多久自动隐藏（1.3s）
  const SETTINGS_SCROLLBAR_HIDE_DELAY = 1500;
  // 鼠标进入面板右侧多宽的条带，算作"停在滚动条上"
  const SETTINGS_SCROLLBAR_HOVER_ZONE = 20;

  let settingsScrollbarDrag = null;
  let settingsScrollbarCanScroll = false;
  let settingsScrollbarHovering = false;
  let settingsScrollbarHideTimer = null;

  // 由「可视高度 + 内容高度」算出滑块高度与可移动范围
  function computeSettingsScrollbarMetrics(viewHeight, contentHeight) {
    const maxScroll = contentHeight - viewHeight;
    const trackHeight = Math.max(1, viewHeight - SETTINGS_SCROLLBAR_INSET * 2);
    const thumbHeight = Math.min(
      trackHeight,
      Math.max(24, Math.round(trackHeight * viewHeight / contentHeight))
    );
    return {
      maxScroll: maxScroll,
      thumbHeight: thumbHeight,
      maxThumbTop: Math.max(0, trackHeight - thumbHeight)
    };
  }

  // 按面板当前尺寸量一次
  function measureSettingsScrollbar() {
    return computeSettingsScrollbarMetrics(popoverSettings.clientHeight, popoverSettings.scrollHeight);
  }

  // 立即隐藏（例如切到放得下的页面）
  function hideSettingsScrollbar() {
    if (settingsScrollbarHideTimer) {
      clearTimeout(settingsScrollbarHideTimer);
      settingsScrollbarHideTimer = null;
    }
    settingsScrollbar?.classList.remove('visible');
  }

  // 延迟隐藏：鼠标还停在滚动条上、或正在拖动时不隐藏
  function scheduleSettingsScrollbarHide() {
    if (settingsScrollbarHideTimer) clearTimeout(settingsScrollbarHideTimer);
    settingsScrollbarHideTimer = setTimeout(() => {
      settingsScrollbarHideTimer = null;
      if (settingsScrollbarHovering || settingsScrollbarDrag) return;
      settingsScrollbar?.classList.remove('visible');
    }, SETTINGS_SCROLLBAR_HIDE_DELAY);
  }

  // 显示滑块并重新开始倒计时（只有确实能滚动时才显示）
  function revealSettingsScrollbar() {
    if (!settingsScrollbarCanScroll) return;
    settingsScrollbar?.classList.add('visible');
    scheduleSettingsScrollbarHide();
  }

  // 同步几何与"能否滚动"；不主动显示，只在一变得放不下时立即隐藏
  function updateSettingsScrollbar() {
    if (!popoverSettings || !settingsScrollbar || !settingsScrollbarThumb) return;
    // 面板高度过渡期间不同步，避免每帧强制重排；过渡结束时会再调用一次
    if (settingsPageAnimTimer) return;

    // 先让滑块归零：被 translateY 移出面板的部分会算进 scrollHeight，
    // 会让放得下的页面（例如较短的二级页）被误判成"可以滚动"
    const prevHeight = settingsScrollbarThumb.style.height;
    const prevTransform = settingsScrollbarThumb.style.transform;
    settingsScrollbarThumb.style.height = '0px';
    settingsScrollbarThumb.style.transform = 'none';

    const m = measureSettingsScrollbar();
    // 容忍亚像素取整带来的 1~2px 误差
    settingsScrollbarCanScroll = m.maxScroll > 2;

    if (!settingsScrollbarCanScroll) {
      // 放得下却残留了一点滚动位置（亚像素）时归零，避免内容看起来被顶上去
      if (popoverSettings.scrollTop !== 0) popoverSettings.scrollTop = 0;
      // 还原尺寸再淡出，否则高度被归零会让它"瞬间消失"
      settingsScrollbarThumb.style.height = prevHeight;
      settingsScrollbarThumb.style.transform = prevTransform;
      hideSettingsScrollbar();
      return;
    }

    const progress = popoverSettings.scrollTop / m.maxScroll;
    const top = SETTINGS_SCROLLBAR_INSET + Math.round(progress * m.maxThumbTop);
    settingsScrollbarThumb.style.height = m.thumbHeight + 'px';
    settingsScrollbarThumb.style.transform = 'translateY(' + top + 'px)';
  }

  // 滚动时显示，停止滚动 2s 后隐藏
  popoverSettings?.addEventListener('scroll', () => {
    updateSettingsScrollbar();
    revealSettingsScrollbar();
  }, { passive: true });

  // 面板内容放得下时直接吃掉滚轮事件：否则浏览器会把滚动动作交给外层容器，
  // 表现为"滚一下、内容轻微上移又弹回来"
  popoverSettings?.addEventListener('wheel', (e) => {
    if (!settingsScrollbarCanScroll) e.preventDefault();
  }, { passive: false });

  // 尺寸变化只同步几何，不主动显示
  window.addEventListener('resize', updateSettingsScrollbar);
  if (typeof ResizeObserver === 'function' && popoverSettings) {
    new ResizeObserver(updateSettingsScrollbar).observe(popoverSettings);
  }

  // 鼠标移到面板右侧的滚动条区域时显示
  popoverSettings?.addEventListener('pointermove', (e) => {
    const rect = popoverSettings.getBoundingClientRect();
    const inZone = e.clientX >= rect.right - SETTINGS_SCROLLBAR_HOVER_ZONE &&
      e.clientY >= rect.top && e.clientY <= rect.bottom;
    if (inZone === settingsScrollbarHovering) return;
    settingsScrollbarHovering = inZone;
    if (inZone) {
      revealSettingsScrollbar();
    } else {
      scheduleSettingsScrollbarHide();
    }
  });

  popoverSettings?.addEventListener('pointerleave', () => {
    if (!settingsScrollbarHovering) return;
    settingsScrollbarHovering = false;
    scheduleSettingsScrollbarHide();
  });

  // 拖动滑块滚动面板
  settingsScrollbarThumb?.addEventListener('pointerdown', (e) => {
    if (!popoverSettings) return;
    const m = measureSettingsScrollbar();
    e.preventDefault();
    settingsScrollbarDrag = {
      startY: e.clientY,
      startScroll: popoverSettings.scrollTop,
      ratio: m.maxScroll / Math.max(1, m.maxThumbTop)
    };
    if (settingsScrollbarThumb.setPointerCapture) {
      try { settingsScrollbarThumb.setPointerCapture(e.pointerId); } catch (_) { /* 忽略 */ }
    }
  });

  settingsScrollbarThumb?.addEventListener('pointermove', (e) => {
    if (!settingsScrollbarDrag || !popoverSettings) return;
    const delta = e.clientY - settingsScrollbarDrag.startY;
    popoverSettings.scrollTop = settingsScrollbarDrag.startScroll + delta * settingsScrollbarDrag.ratio;
  });

  function endSettingsScrollbarDrag() {
    settingsScrollbarDrag = null;
    scheduleSettingsScrollbarHide();
  }
  settingsScrollbarThumb?.addEventListener('pointerup', endSettingsScrollbarDrag);
  settingsScrollbarThumb?.addEventListener('pointercancel', endSettingsScrollbarDrag);
  window.addEventListener('blur', () => {
    if (settingsScrollbarDrag) endSettingsScrollbarDrag();
  });

  const searchContainer = document.getElementById('search-container');
  const fakebox = document.getElementById('fakebox');
  const searchInput = document.getElementById('search-input');
  const suggestionList = document.getElementById('suggestion-list');

  // Modal相关DOM元素(快速链接
  const modalOverlay = document.getElementById('modal');
  const modalForm = document.getElementById('modal-form');
  const inputName = document.getElementById('input-name');
  const inputUrl = document.getElementById('input-url');
  const selectIconMode = document.getElementById('select-icon-mode');
  const containerName = document.getElementById('container-name');
  const containerUrl = document.getElementById('container-url');
  const tipName = document.getElementById('tip-name');
  const tipUrl = document.getElementById('tip-url');

  const btnDelete = document.getElementById('btn-delete');
  const btnCancel = document.getElementById('btn-cancel');

  // Modal相关DOM元素(自定义搜索引擎
  const customEngineModal = document.getElementById('custom-engine-modal');
  const customEngineForm = document.getElementById('custom-engine-form');
  const inputEngineName = document.getElementById('input-engine-name');
  const inputEngineUrl = document.getElementById('input-engine-url');
  const containerEngineName = document.getElementById('container-engine-name');
  const containerEngineUrl = document.getElementById('container-engine-url');
  const tipEngineName = document.getElementById('tip-engine-name');
  const tipEngineUrl = document.getElementById('tip-engine-url');
  const btnEngineCancel = document.getElementById('btn-engine-cancel');
  const btnEngineDelete = document.getElementById('btn-engine-delete');

  // 自定义标题图片相关 DOM
  const engineLogoPreview = document.getElementById('engine-logo-preview');
  const engineLogoMenu = document.getElementById('engine-logo-menu');
  const engineLogoImg = document.getElementById('engine-logo-img');
  const engineLogoEmpty = document.getElementById('engine-logo-empty');
  const inputEngineLogoFile = document.getElementById('input-engine-logo-file');
  let tempEngineLogo = ''; // 弹窗内的临时标题图片（DataURL）

  // 背景/壁纸控制DOM元素
  const btnOpenBgModal = document.getElementById('btn-open-bg-modal');
  const toggleEnhancedVisibility = document.getElementById('toggle-enhanced-visibility');
  const toggleEnhancedBlur = document.getElementById('toggle-enhanced-blur');
  const toggleBgVignette = document.getElementById('toggle-bg-vignette');
  
  const btnCloseWallpaperModal = document.getElementById('btn-close-wallpaper-modal');
  const wallpaperPreviewContainer = document.getElementById('wallpaper-preview-container');
  const btnUploadWallpaper = document.getElementById('btn-upload-wallpaper');
  const btnEditOnlineWallpaper = document.getElementById('btn-edit-online-wallpaper');
  const inputWallpaperFile = document.getElementById('input-wallpaper-file');
  const selectWallpaperSource = document.getElementById('select-wallpaper-source');
  const wallpaperFileRow = document.getElementById('wallpaper-file-row');
  const bgDependentSettings = document.getElementById('bg-dependent-settings');
  const wallpaperSourceCard = document.getElementById('wallpaper-source-card');
  const toggleBgMaster = document.getElementById('toggle-bg-master');

  const bgVideo = document.getElementById('bg-video');
  // 换壁纸时会重建 <img>，以便再次触发 Element Timing 的首次绘制上报
  let bgImage = document.getElementById('bg-image');
  const bgOverlay = document.getElementById('bg-overlay');

  // ===== 关于弹窗的更新提示 =====
  // 「暂时忽略」的记录：存忽略当天的日期与当时看到的版本号。
  // 按「发生日」而非固定 24 小时计算，跨天零点即恢复提醒；
  // 记录版本号是为了日后出现更新的版本时不再被旧的忽略状态挡住。
  const UPDATE_SKIP_KEY = 'ntp_update_skipped';

  function getLocalDateStr(d = new Date()) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  // 返回当前跳过记录的版本号，没有生效中的跳过记录则返回 null
  function getSkippedUpdateVersion() {
    const rec = Storage.get(UPDATE_SKIP_KEY, null);
    if (!rec || typeof rec !== 'object') return null;
    if (rec.date !== getLocalDateStr()) return null;   // 已跨天，提醒恢复
    return typeof rec.version === 'string' ? rec.version : '';
  }

  const updateNotice = document.getElementById('update-notice');
  const updateVersionText = document.getElementById('update-version-text');
  const updateDownloadBtn = document.getElementById('update-download-btn');
  const updateSkipBtn = document.getElementById('update-skip-btn');

  async function refreshUpdateNotice() {
    if (!updateNotice) return;
    updateNotice.style.display = 'none';   // 先隐藏，避免上次结果残留

    // 仅在存在未忽略的新版本时展示提示，检查失败或无更新时保持隐藏
    const result = await checkForUpdate();
    if (!result?.hasUpdate) return;

    const skippedVersion = getSkippedUpdateVersion();
    if (skippedVersion !== null && skippedVersion === result.latest) {
      return;
    }

    updateVersionText.textContent = result.latest;
    updateDownloadBtn.href = result.url;
    updateNotice.style.display = 'flex';
  }

  // 「暂时忽略」：记录今天已忽略该版本并收起提示框
  updateSkipBtn?.addEventListener('click', () => {
    const ver = (updateVersionText?.textContent || '').trim().split(' ')[0];
    Storage.set(UPDATE_SKIP_KEY, { date: getLocalDateStr(), version: ver });
    if (updateNotice) updateNotice.style.display = 'none';
  });

  function openAboutModal() {
    popoverSettings?.classList.remove('active');
    document.getElementById('modal-about')?.classList.add('active');
    refreshUpdateNotice();   // 不 await，避免阻塞弹窗打开动画
  }

  document.getElementById('btn-about')?.addEventListener('click', openAboutModal);

  document.getElementById('btn-about-close')?.addEventListener('click', () => {
    document.getElementById('modal-about')?.classList.remove('active');
  });

  const modalAbout = document.getElementById('modal-about');
  //关于弹窗（结束）

  if (searchInput && searchInput.value.trim() !== '') {
  const fakebox = document.getElementById('fakebox');
  fakebox?.classList.add('has-value');
  }

  let currentEditingId = null;
  let draggedId = null;//拖拽实现
let previewDropKey = null;//实时预览的落点键，避免同一位置重复移动
  let selectedSuggestionIndex = -1;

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

    // 明暗切换后色板的 tonal 底色要跟着换一套（renderMdSwatches 定义在下方，
    // 用 typeof 兜住首次调用的时序）
    if (typeof renderMdSwatches === 'function') renderMdSwatches();
    // 配色变量按当前主题生成，切主题后需要按新主题重建一次
    if (typeof applyMdColor === 'function') applyMdColor();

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
      updateSettingsScrollbar();
      revealSettingsScrollbar();
    }
    if (typeof syncQuicklinksLanguage === 'function') syncQuicklinksLanguage();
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

  // 更新时间显示的当前时间与日期文本
  function updateTimeCapsule() {
    const display = document.getElementById('time-display');
    if (!display) return;
    if (!display.classList.contains('active')) return;
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const timeStr = hours + ':' + minutes;
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const dateStr = year + '/' + month + '/' + day;

    const timeValue = display.querySelector('.time-value');
    const timeDate = display.querySelector('.time-date');
    if (timeValue && timeValue.textContent !== timeStr) timeValue.textContent = timeStr;
    if (timeDate && timeDate.textContent !== dateStr) timeDate.textContent = dateStr;
  }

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

    // B1.读取并应用保存的页面设置/此为默认配置值
  let savedEngine = Storage.get('ntp_engine', 'bing');
  const savedLayout = Storage.get('ntp_layout', 'focused');
  // 快速链接的"样式"（一行 / 多行）与"是否显示"现在分开：
  // 旧版本用 ntp_quicklinks = '0' 表示关闭，这里迁移成"样式=一行 + 显示开关关闭"
  let savedQuicklinksRow = Storage.get('ntp_quicklinks', '2');
  let showQuicklinks = Storage.get('ntp_show_quicklinks', null);
  if (showQuicklinks === null) {
    showQuicklinks = savedQuicklinksRow !== '0';
    Storage.set('ntp_show_quicklinks', showQuicklinks);
  }
  if (savedQuicklinksRow === '0') {
    savedQuicklinksRow = '2';
    Storage.set('ntp_quicklinks', '2');
  }

  // 一次性迁移：快速链接改为胶囊样式后默认多行，旧版的一行设置统一重置为多行
  const QUICKLINK_ROWS_MIGRATION_KEY = 'ntp_quicklinks_rows_v2';
  if (!Storage.get(QUICKLINK_ROWS_MIGRATION_KEY)) {
    if (savedQuicklinksRow === '1') {
      savedQuicklinksRow = '2';
      Storage.set('ntp_quicklinks', '2');
    }
    Storage.set(QUICKLINK_ROWS_MIGRATION_KEY, true);
  }
  // 快速链接位置：'auto' 跟随布局；'bottom' 固定在页面底部
  let quicklinkPosition = Storage.get('ntp_quicklink_position', 'auto');
  let historyEnabled = Storage.get('ntp_history_enabled', true);
  const MAX_SEARCH_HISTORY = 20;
  let searchHistory = Storage.get('ntp_search_history', []);
  if (!Array.isArray(searchHistory)) searchHistory = [];   // 备份导入/手改可能写入非数组
  if (searchHistory.length > MAX_SEARCH_HISTORY) {
    searchHistory = searchHistory.slice(0, MAX_SEARCH_HISTORY);
    Storage.set('ntp_search_history', searchHistory);
  }
  let showTimeCapsule = Storage.get('ntp_show_time_capsule', false);
  let hideHeaderButtons = Storage.get('ntp_hide_header_buttons', false);
  let emptySearchHomeEnabled = Storage.get('ntp_empty_search_home', true);
  const EMPTY_SEARCH_HOME_NOTICED_KEY = 'ntp_empty_search_home_noticed';
  const SEARCH_TOOLS_INTRO_NOTICED_KEY = 'ntp_search_tools_intro_noticed';
  let pendingEmptySearchHomeUrl = null;
  let pendingEmptySearchHomeBackground = false;
  
  let bgEnabled = Storage.get('ntp_bg_enabled', true);
  let customWallpaperData = null;
  // 当前页在线图片壁纸的快照：随机链接每次请求会返回不同图片，显示与下载共用同一份
  let wallpaperSnapshot = null;        // { sourceUrl, blob, objectUrl }
  let wallpaperSnapshotRequest = null; // { sourceUrl, token, promise }
  let enhancedVisibility = Storage.get('ntp_enhanced_visibility', false);
  // 默认开启
  let enhancedBlur = Storage.get('ntp_enhanced_blur', true);
  // 深色模式边角晕影默认开启，所以缺省值是 true
  let bgVignette = Storage.get('ntp_bg_vignette', true);
  let searchVisible = Storage.get('ntp_search_visible', true);
  // 默认关闭
  let showLogo = Storage.get('ntp_show_logo', false);
  // 快速链接区"添加"按钮的显隐（默认开启）
  let showAddButton = Storage.get('ntp_show_add_button', true);

  // 获取今天的日期字符串，如 "2026-09-03"，用于判断壁纸是否过期
  function getTodayStr() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  // 在线图片壁纸：自定义 http(s) 图片链接（不含必应每日壁纸）
  function isOnlineImageWallpaper(data) {
    return !!data && data.type === 'image' && /^https?:/i.test(data.url || '');
  }

  // 释放当前页的在线壁纸快照
  function releaseWallpaperSnapshot() {
    wallpaperSnapshotRequest = null;
    if (!wallpaperSnapshot) return;
    revokeBlobUrl(wallpaperSnapshot.objectUrl);
    wallpaperSnapshot = null;
  }

  // 取回当前页在线壁纸的快照；同地址复用同一次请求，确保显示与下载为同一张图
  function getWallpaperSnapshot(sourceUrl) {
    if (wallpaperSnapshot && wallpaperSnapshot.sourceUrl === sourceUrl) {
      return Promise.resolve(wallpaperSnapshot);
    }
    if (wallpaperSnapshotRequest && wallpaperSnapshotRequest.sourceUrl === sourceUrl) {
      return wallpaperSnapshotRequest.promise;
    }
    if (wallpaperSnapshot) {
      revokeBlobUrl(wallpaperSnapshot.objectUrl);
      wallpaperSnapshot = null;
    }
    const token = {};
    const promise = fetch(sourceUrl)
      .then(res => {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.blob();
      })
      .then(blob => {
        if (!wallpaperSnapshotRequest || wallpaperSnapshotRequest.token !== token) return null;
        const objectUrl = URL.createObjectURL(blob);
        wallpaperSnapshot = { sourceUrl, blob, objectUrl };
        return wallpaperSnapshot;
      })
      .catch(err => {
        console.warn('在线壁纸快照获取失败:', err);
        return null;
      })
      .finally(() => {
        if (wallpaperSnapshotRequest && wallpaperSnapshotRequest.token === token) {
          wallpaperSnapshotRequest = null;
        }
      });
    wallpaperSnapshotRequest = { sourceUrl, token, promise };
    return promise;
  }

  // 扩展环境按壁纸站点申请读取权限，使页面内可以取回并缓存当前图片
  function requestWallpaperHostPermission(url) {
    return new Promise((resolve) => {
      if (typeof chrome === 'undefined' || !chrome.permissions || typeof chrome.permissions.request !== 'function') {
        resolve(false);
        return;
      }
      let origin = '';
      try {
        const u = new URL(url);
        if (u.protocol !== 'http:' && u.protocol !== 'https:') {
          resolve(false);
          return;
        }
        origin = u.origin + '/*';
      } catch (e) {
        resolve(false);
        return;
      }
      try {
        chrome.permissions.request({ origins: [origin] }, (granted) => {
          void chrome.runtime.lastError;
          resolve(!!granted);
        });
      } catch (e) {
        resolve(false);
      }
    });
  }

  // 从必应壁纸 API 拉取图片 URL、标题、版权信息
  async function fetchBingWallpaper() {
    try {
      const response = await fetch('https://bing.biturl.top/?resolution=1920x1080&format=json', { cache: 'no-store' });
      if (!response.ok) throw new Error('网络请求失败');
      const data = await response.json();
      let url = data.url;
      if (url && url.startsWith('http')) {
        // 与其它入口一致：缺协议时补 http（支持 https 的站点会自行跳转）
        if (!url.startsWith('http://') && !url.startsWith('https://')) {
          url = 'http://' + url;
        }
        return { url, title: data.title || '', copyright: data.copyright || '' };
      }
      throw new Error('返回数据无效');
    } catch (e) {
      console.error('自动获取必应壁纸失败:', e);
      return null;
    }
  }

  // 如果当前壁纸是必应每日壁纸且缓存日期不是今天，自动拉取新图替换
  async function ensureBingDailyFresh() {
    if (!customWallpaperData || customWallpaperData.type !== 'bing_daily') return;
    const today = getTodayStr();
    if (customWallpaperData.fetchDate === today) return;
    const result = await fetchBingWallpaper();
    if (result) {
      revokeBlobUrl(customWallpaperData?.url);
      customWallpaperData = {
        type: 'bing_daily',
        url: result.url,
        title: result.title,
        copyright: result.copyright,
        fetchDate: today
      };
      await saveWallpaperData(customWallpaperData);
      if (bgEnabled) {
        renderWallpaper();
      }
    }
  }

  // 初始化当前引擎与下拉选项
  const initialEngine = getCurrentEngine();
  savedEngine = initialEngine ? initialEngine.id : 'bing';
  Storage.set('ntp_engine', savedEngine);
  renderSearchEngineSelect();

  // 下拉切换当前搜索引擎
  selectSearchEngine?.addEventListener('change', () => {
    const nextId = selectSearchEngine.value;
    const matched = getVisibleEngineList().find(eng => eng.id === nextId);
    if (!matched) return;
    savedEngine = matched.id;
    Storage.set('ntp_engine', savedEngine);
    applyCurrentEngine();
  });

  // ===== 管理搜索引擎大尺寸弹窗（改动实时生效） =====
  let engineActionTargetId = null;
  let engineActionAnchor = null;

  function hideEngineActionMenu(restoreFocus = false) {
    const prevAnchor = engineActionAnchor;
    engineActionMenu?.classList.remove('active');
    document.querySelectorAll('.engine-list-item.menu-open').forEach(r => r.classList.remove('menu-open'));
    if (prevAnchor) prevAnchor.setAttribute('aria-expanded', 'false');
    engineActionTargetId = null;
    engineActionAnchor = null;
    if (restoreFocus && prevAnchor?.isConnected) {
      prevAnchor.focus({ preventScroll: true });
    } else if (prevAnchor && document.activeElement === prevAnchor) {
      prevAnchor.blur();
    }
  }

  function openEngineActionMenu(id, anchor, viaKeyboard = false, keepOpen = false) {
    if (!engineActionMenu || !anchor) return;
    if (engineActionMenu.classList.contains('active') && engineActionTargetId === id) {
      if (!keepOpen) hideEngineActionMenu(viaKeyboard);
      return;
    }
    hideEngineActionMenu(false);

    const list = getEngineList();
    const eng = list.find(e => e.id === id);
    if (!eng) return;
    const curId = getCurrentEngine(list)?.id;
    const isCurrent = eng.id === curId;
    const isHidden = !isCurrent && !!eng.hidden;
    const visibleCount = getVisibleEngineList(list).length;
    const dict = currentDict();

    const itemDefault = engineActionMenu.querySelector('[data-action="set-default"]');
    const itemEdit = engineActionMenu.querySelector('[data-action="edit"]');
    const itemHide = engineActionMenu.querySelector('[data-action="toggle-hide"]');
    const itemDelete = engineActionMenu.querySelector('[data-action="delete"]');

    if (itemDefault) {
      itemDefault.hidden = false;
      itemDefault.disabled = isCurrent;
      const span = itemDefault.querySelector('span');
      if (span) {
        const key = isCurrent ? 'alreadyDefaultEngine' : 'setDefaultEngine';
        span.setAttribute('data-i18n', key);
        span.textContent = dict[key] || (isCurrent ? '已是默认' : '设为默认');
      }
    }
    if (itemEdit) itemEdit.hidden = !!eng.builtin;
    if (itemHide) {
      itemHide.hidden = false;
      itemHide.disabled = !isHidden && visibleCount <= 1;
      const span = itemHide.querySelector('span');
      if (span) {
        const key = isHidden ? 'showEngine' : 'hideEngine';
        span.setAttribute('data-i18n', key);
        span.textContent = dict[key] || (isHidden ? '显示' : '隐藏');
      }
    }
    if (itemDelete) itemDelete.hidden = isCurrent || !!eng.builtin;

    engineActionTargetId = id;
    engineActionAnchor = anchor;
    anchor.setAttribute('aria-expanded', 'true');
    anchor.closest('.engine-list-item')?.classList.add('menu-open');

    syncOverflowScroll(engineActionMenu);
    const anchorRect = anchor.getBoundingClientRect();
    const menuRect = engineActionMenu.getBoundingClientRect();
    let x = anchorRect.right - menuRect.width;
    if (x < 8) x = 8;
    if (x + menuRect.width > window.innerWidth - 8) x = window.innerWidth - menuRect.width - 8;
    let y = anchorRect.bottom + 4;
    if (y + menuRect.height > window.innerHeight - 8) {
      y = anchorRect.top - menuRect.height - 4;
    }
    engineActionMenu.style.left = Math.max(8, x) + 'px';
    engineActionMenu.style.top = Math.max(8, y) + 'px';

    requestAnimationFrame(() => {
      if (engineActionTargetId !== id) return;
      engineActionMenu.classList.add('active');
      if (viaKeyboard) {
        const first = Array.from(engineActionMenu.querySelectorAll('.context-menu-item')).find(el => !el.hidden && !el.disabled);
        first?.focus({ preventScroll: true });
      }
    });
  }

  function runEngineAction(action, id) {
    const list = getEngineList();
    const curId = getCurrentEngine(list)?.id;
    if (action === 'set-default') {
      const idx = list.findIndex(eng => eng.id === id);
      if (idx < 0) return;
      if (list[idx].hidden) {
        list[idx] = { ...list[idx], hidden: false };
      }
      savedEngine = list[idx].id;
      Storage.set('ntp_engine', savedEngine);
      saveEngineList(list);
      renderEngineList();
      renderSearchEngineSelect();
      applyCurrentEngine();
    } else if (action === 'edit') {
      openCustomEngineModal(id);
    } else if (action === 'toggle-hide') {
      const idx = list.findIndex(eng => eng.id === id);
      if (idx < 0) return;
      const nextHidden = !list[idx].hidden;
      if (nextHidden) {
        const fallback = list.find((eng, i) => i !== idx && !eng.hidden);
        if (!fallback) return;
        list[idx] = { ...list[idx], hidden: true };
        if (list[idx].id === curId) {
          savedEngine = fallback.id;
          Storage.set('ntp_engine', savedEngine);
        }
      } else {
        list[idx] = { ...list[idx], hidden: false };
      }
      saveEngineList(list);
      renderEngineList();
      renderSearchEngineSelect();
      applyCurrentEngine();
    } else if (action === 'delete') {
      const target = list.find(eng => eng.id === id);
      if (!target || target.builtin || target.id === curId) return;
      const next = list.filter(eng => eng.id !== id);
      saveEngineList(next);
      renderEngineList();
      renderSearchEngineSelect();
      applyCurrentEngine();
    }
  }

  document.addEventListener('engine-list-menu', (e) => {
    const { id, anchor, viaKeyboard, keepOpen } = (e && e.detail) || {};
    if (id && anchor) openEngineActionMenu(id, anchor, !!viaKeyboard, !!keepOpen);
  });
  document.addEventListener('engine-list-menu-close', () => hideEngineActionMenu(false));

  engineActionMenu?.addEventListener('click', (e) => {
    e.stopPropagation();
    const btn = e.target instanceof Element ? e.target.closest('.context-menu-item') : null;
    if (!btn || btn.disabled) return;
    const action = btn.dataset.action;
    const id = engineActionTargetId;
    hideEngineActionMenu(false);
    if (action && id) runEngineAction(action, id);
  });

  engineActionMenu?.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') hideEngineActionMenu(false);
  });

  modalEditEngines?.querySelector('.engine-manager-list-scroll')?.addEventListener('scroll', () => {
    if (engineActionMenu?.classList.contains('active')) hideEngineActionMenu(false);
  });

  function openEditEnginesModal() {
    closeAllDropdowns();
    hideEngineActionMenu(false);
    renderEngineList();
    modalEditEngines?.classList.add('active');
    setTimeout(() => btnEditEnginesDone?.focus({ preventScroll: true }), 50);
  }

  function closeEditEnginesModal() {
    hideEngineActionMenu(false);
    modalEditEngines?.classList.remove('active');
    if (popoverSettings?.classList.contains('active')) {
      btnEditEngines?.focus({ preventScroll: true });
    }
  }

  btnEditEngines?.addEventListener('click', openEditEnginesModal);
  btnEditEnginesDone?.addEventListener('click', closeEditEnginesModal);

  // 拖拽排序后实时同步下拉与页面
  document.addEventListener('engine-list-reordered', () => {
    const cur = getCurrentEngine();
    savedEngine = cur ? cur.id : 'bing';
    renderSearchEngineSelect();
    applyCurrentEngine();
  });

  // 添加搜索引擎
  btnAddEngine?.addEventListener('click', () => openCustomEngineModal(null));

  if (selectQuicklinks) selectQuicklinks.value = savedQuicklinksRow;
  if (toggleHistorySwitch) toggleHistorySwitch.checked = historyEnabled;
  if (toggleEmptySearchHome) toggleEmptySearchHome.checked = emptySearchHomeEnabled;
  if (toggleEnhancedVisibility) toggleEnhancedVisibility.checked = enhancedVisibility;
  if (toggleEnhancedBlur) toggleEnhancedBlur.checked = enhancedBlur;
  if (toggleBgVignette) toggleBgVignette.checked = bgVignette;

  setLogo(savedEngine);
  // data-layout 同时写在 <html> 和 <body> 上，两处必须一致：
  // <html> 上的值由 early.js 在首帧前设置（避免悬挂布局下搜索框先出现在页面中部），
  // 不一致会让 CSS 选择器继续命中旧的布局。
  function setLayoutAttr(value) {
    document.documentElement.setAttribute('data-layout', value);
    document.body.setAttribute('data-layout', value);
  }

  setLayoutAttr(savedLayout === 'hidden' ? 'focused' : savedLayout);
  // 应用快速链接位置（"底部"模式会强制一行并锁定数量下拉）
  applyQuicklinkPosition();
  // 首屏前同步写入仅依赖 localStorage 的背景相关类与属性，避免等 IndexedDB 期间布局与底色跳变
  document.body.classList.toggle('bg-enabled', !!bgEnabled);
  applyEnhancedVisibility();
  applyBgVignette();

  // 背景显隐及渲染逻辑
  function applyBackgroundState() {
    if (toggleBgMaster) toggleBgMaster.checked = bgEnabled;

    if (bgEnabled) {
      document.body.classList.add('bg-enabled');
      renderWallpaper();
    } else {
      document.body.classList.remove('bg-enabled');
      // 无背景时不播放进入动画，立即结束阴影延迟期
      if (bgVideo) {
        cancelReveal(bgVideo);
        bgVideo.style.display = 'none';
      }
      if (bgImage) {
        cancelReveal(bgImage);
        bgImage.style.display = 'none';
      }
      if (bgOverlay) {
        bgOverlay.classList.remove('loaded');
      }
      // 这里刻意不复位「增强元素可见性」：它的效果由 applyEnhancedVisibility
      // 结合 bgEnabled 判断，背景关闭期间自然不生效，但开关状态保留，
      // 重新开启背景后会自动恢复；该卡片也会随背景依赖组一起置灰。
    }

    applyEnhancedVisibility();
    applyBgVignette();
    applyBgDependentEnabled();
    // 同步壁纸来源下拉（背景关闭时显示「关闭」）
    syncWallpaperSourceSelect();
    // 预览不受背景开关影响，始终显示当前选择的壁纸
    renderWallpaperPreview();
    // 背景启停影响「跟随壁纸」是否可用，并决定 MD 配色是否需要回退到默认种子色
    // （用 typeof 防御：本函数可能在 MD 配色模块定义之前就被调用）
    if (typeof applyMdColor === 'function') applyMdColor();
  }

  // 根据"增强可见性"设置与背景开关，切换 body 的 data 属性
  function applyEnhancedVisibility() {
    const active = !!(enhancedVisibility && bgEnabled);
    if (active) {
      document.body.setAttribute('data-enhanced-visibility', 'true');
    } else {
      document.body.removeAttribute('data-enhanced-visibility');
    }

    // 「衬底启用模糊」独立于增强可见性开关，后者不会复位它。
    // 其效果只作用于增强可见性产生的衬底，故后者关闭期间不可见：
    // CSS 选择器同时要求 data-enhanced-visibility="true" 与 data-enhanced-blur="true"。
    if (enhancedBlur) {
      document.body.setAttribute('data-enhanced-blur', 'true');
    } else {
      document.body.removeAttribute('data-enhanced-blur');
    }

    // 该行始终显示：增强可见性关闭时整行置灰（复用 .setting-row.disabled 的样式），
    // 不再显隐，因此也不需要高度过渡
    const blurRow = document.getElementById('enhanced-blur-row');
    if (blurRow) {
      blurRow.classList.toggle('disabled', !active);
      if (active) {
        blurRow.removeAttribute('inert');
      } else {
        blurRow.setAttribute('inert', '');   // 置灰时同时移出可聚焦序列
      }
    }
  }

  // 设置「增强元素可见性」并同步开关与存储
  function setEnhancedVisibility(enabled) {
    const next = !!enabled;
    if (enhancedVisibility === next) return;
    enhancedVisibility = next;
    Storage.set('ntp_enhanced_visibility', next);
    if (toggleEnhancedVisibility) toggleEnhancedVisibility.checked = next;
    applyEnhancedVisibility();
  }

  // 背景关闭时，依赖背景的设置（选择图片 / 在线内容）整体置灰且不可交互
  // 深色模式边角晕影：只切换 body 上的标记，具体遮罩在 CSS 里换掉 radial 那层
  function applyBgVignette() {
    if (bgVignette) {
      document.body.removeAttribute('data-bg-vignette');
    } else {
      document.body.setAttribute('data-bg-vignette', 'off');
    }
  }

  // 换了壁纸（或重新开启背景）时把晕影复位为打开：
  // 新壁纸的明暗分布与上一张不同，沿用上次的关闭状态往往不合适。
  function resetBgVignette() {
    if (bgVignette) return;                 // 本来就是开的，不必动存储
    bgVignette = true;
    Storage.set('ntp_bg_vignette', true);
    if (toggleBgVignette) toggleBgVignette.checked = true;
    applyBgVignette();
  }

  function applyBgDependentEnabled() {
    const rows = [bgDependentSettings, wallpaperSourceCard].filter(Boolean);
    rows.forEach((el) => {
      if (bgEnabled) {
        el.classList.remove('disabled');
        el.removeAttribute('inert');
      } else {
        el.classList.add('disabled');
        el.setAttribute('inert', '');
      }
    });
  }

  // 当前壁纸对应的下拉选项值
  function getWallpaperSourceValue() {
    if (!customWallpaperData) return 'default';
    if (customWallpaperData.type === 'bing_daily') return 'bing';
    const url = customWallpaperData.url || '';
    if (url.startsWith('http://') || url.startsWith('https://')) return 'online';
    return 'local';
  }

  // 把下拉框设置到指定值，并把显示文本同步成当前语言
  function setWallpaperSourceValue(value) {
    if (!selectWallpaperSource) return;
    selectWallpaperSource.value = value;
    refreshCustomSelects();
    updateWallpaperFileRow();
  }

  // 下拉跟随当前壁纸：上游改动（上传、恢复默认、导入配置）都经这里回写
  function syncWallpaperSourceSelect() {
    setWallpaperSourceValue(getWallpaperSourceValue());
  }

  function updateWallpaperFileRow() {
    if (!wallpaperFileRow) return;
    const value = selectWallpaperSource?.value || 'default';
    const showRow = (value === 'local' || value === 'online');
    if (showRow) {
      if (btnUploadWallpaper) {
        btnUploadWallpaper.style.display = value === 'local' ? '' : 'none';
      }
      if (btnEditOnlineWallpaper) {
        btnEditOnlineWallpaper.style.display = value === 'online' ? '' : 'none';
      }
    }
    setPanelItemVisible(wallpaperFileRow, showRow);
  }

  // 当前已经渲染到页面上的壁纸标识（类型 + 地址）。
  // 用它判断"这次渲染是否只是重复渲染同一张壁纸"，避免重播加载动画。
  let renderedWallpaperKey = null;
  let wallpaperPreviewSeq = 0;

  const PREVIEW_FADE_MS = 200;

  // 旧内容先淡出再移除，避免切换时瞬间消失
  function fadeOutPreviewNode(node) {
    if (!node || !node.isConnected) return;
    node.style.opacity = '0';
    setTimeout(() => node.remove(), PREVIEW_FADE_MS);
  }

  // 让预览框里的旧媒体与旧提示一起淡出
  function fadeOutPreviewContent() {
    if (!wallpaperPreviewContainer) return;
    wallpaperPreviewContainer.querySelectorAll('img, video, .wallpaper-preview-status').forEach(node => {
      if (node.tagName === 'VIDEO') {
        try { node.pause(); } catch (e) {}
      }
      fadeOutPreviewNode(node);
    });
  }

  // 预览框的状态提示（加载中 / 加载失败）
  function createPreviewStatus(text) {
    const wrap = document.createElement('div');
    wrap.className = 'wallpaper-preview-status';
    wrap.textContent = text;
    return wrap;
  }

  // 渲染预览：旧内容淡出，新媒体先挂到文档再等就绪，就绪后淡入
  function renderPreview(url, alt, isVideo = false) {
    if (!wallpaperPreviewContainer) return;
    fadeOutPreviewContent();

    const status = createPreviewStatus('LOADING');
    status.style.opacity = '0';
    const media = document.createElement(isVideo ? 'video' : 'img');
    if (isVideo) {
      media.autoplay = true;
      media.loop = true;
      media.muted = true;
      media.playsInline = true;
    } else {
      media.alt = alt || '背景预览';
    }
    media.style.opacity = '0';
    const readyEvt = isVideo ? 'loadeddata' : 'load';
    media.addEventListener(readyEvt, () => {
      media.style.opacity = '1';
      fadeOutPreviewNode(status);
      if (isVideo) media.play().catch(() => {});
    }, { once: true });
    media.addEventListener('error', () => {
      media.remove();
      status.textContent = 'NOT FOUND';
      status.style.opacity = '1';
    }, { once: true });
    wallpaperPreviewContainer.appendChild(media);
    wallpaperPreviewContainer.appendChild(status);
    // 强制回流让初始透明度生效，再触发淡入
    void status.offsetWidth;
    status.style.opacity = '1';
    media.src = url;
  }

  function setPreviewLoading() {
    if (!wallpaperPreviewContainer) return;
    fadeOutPreviewContent();
    const status = createPreviewStatus('LOADING');
    status.style.opacity = '0';
    wallpaperPreviewContainer.appendChild(status);
    void status.offsetWidth;
    status.style.opacity = '1';
  }

  // 预览展示当前选择的壁纸，与背景是否启用无关
  function renderWallpaperPreview() {
    const seq = ++wallpaperPreviewSeq;
    if (customWallpaperData) {
      if (isOnlineImageWallpaper(customWallpaperData)) {
        const sourceUrl = customWallpaperData.url;
        setPreviewLoading();
        getWallpaperSnapshot(sourceUrl).then(snap => {
          if (seq !== wallpaperPreviewSeq) return;
          if (!customWallpaperData || customWallpaperData.url !== sourceUrl) return;
          renderPreview(snap ? snap.objectUrl : sourceUrl, '背景预览', false);
        });
        return;
      }
      renderPreview(customWallpaperData.url, '背景预览', customWallpaperData.type === 'video');
    } else {
      renderPreview(getDefaultWallpaperUrl(), '默认背景预览', false);
    }
  }

  // 取消媒体元素的挂起显现任务并清理过渡状态
  function cancelReveal(el) {
    if (!el) return;
    el._revealSeq = (el._revealSeq || 0) + 1;
    if (typeof el._revealCleanup === 'function') {
      el._revealCleanup();
      el._revealCleanup = null;
    }
    el.classList.remove('pending', 'priming', 'revealing');
  }

  // 进入动画：待页面可见且纹理绘制提交稳定后，从起点播放渐显与缩放
  function playReveal(el, seq) {
    if (!el || el._revealSeq !== seq) return;

    const start = () => {
      if (el._revealSeq !== seq) return;

      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        el.classList.remove('pending', 'priming', 'revealing');
        bgOverlay?.classList.add('loaded');
        return;
      }

      // 进入预热绘制态，驱动合成层完成光栅化与纹理上传
      el.classList.remove('pending', 'revealing');
      el.classList.add('priming');
      void el.offsetWidth;

      requestAnimationFrame(() => {
        if (el._revealSeq !== seq) return;
        let prevTime = performance.now();
        let extraWaits = 0;
        const waitSettled = (now) => {
          if (el._revealSeq !== seq) return;
          const delta = now - prevTime;
          prevTime = now;
          // 上一帧存在纹理上传或主线程长耗时时，等待至帧间隔稳定后再启动动画
          if (delta > 50 && extraWaits < 6) {
            extraWaits++;
            requestAnimationFrame(waitSettled);
            return;
          }
          el.classList.remove('priming');
          el.classList.add('revealing');
          bgOverlay?.classList.add('loaded');
        };
        requestAnimationFrame(waitSettled);
      });
    };

    if (document.visibilityState === 'visible') {
      start();
      return;
    }
    const onVisible = () => {
      if (document.visibilityState !== 'visible') return;
      document.removeEventListener('visibilitychange', onVisible);
      start();
    };
    document.addEventListener('visibilitychange', onVisible);
    const prevCleanup = el._revealCleanup;
    el._revealCleanup = () => {
      document.removeEventListener('visibilitychange', onVisible);
      if (prevCleanup) prevCleanup();
    };
  }

  // 媒体加载并解码完成后播放进入动画；failDelay 防止异常挂起
  function revealWhenReady(el, failDelay) {
    if (!el) return;
    cancelReveal(el);
    const seq = el._revealSeq;
    el.classList.add('pending');

    let done = false;
    let timer = null;
    const cleanups = [];
    const cleanup = () => {
      if (timer) {
        clearTimeout(timer);
        timer = null;
      }
      while (cleanups.length) cleanups.pop()();
      if (el._revealCleanup === cleanup) el._revealCleanup = null;
    };
    el._revealCleanup = cleanup;

    const finish = () => {
      if (done || el._revealSeq !== seq) return;
      done = true;
      cleanup();
      playReveal(el, seq);
    };

    const onError = () => {
      if (done || el._revealSeq !== seq) return;
      done = true;
      cleanup();
      if (el.tagName !== 'IMG') {
        el.classList.remove('pending', 'priming', 'revealing');
      }
    };

    timer = setTimeout(() => {
      if (done || el._revealSeq !== seq) return;
      if (el.tagName === 'IMG' && !el.naturalWidth) {
        onError();
      } else {
        finish();
      }
    }, failDelay);

    if (el.tagName === 'VIDEO') {
      const onEnough = () => {
        if (el.readyState >= 3) finish();
      };
      if (el.readyState >= 3) {
        finish();
        return;
      }
      el.addEventListener('canplaythrough', onEnough);
      el.addEventListener('canplay', onEnough);
      el.addEventListener('progress', onEnough);
      el.addEventListener('error', onError);
      cleanups.push(() => {
        el.removeEventListener('canplaythrough', onEnough);
        el.removeEventListener('canplay', onEnough);
        el.removeEventListener('progress', onEnough);
        el.removeEventListener('error', onError);
      });
    } else {
      const onLoaded = () => {
        if (done || el._revealSeq !== seq) return;
        if (typeof el.decode === 'function') {
          el.decode().then(finish, finish);
        } else {
          finish();
        }
      };
      if (el.complete && el.naturalWidth > 0) {
        onLoaded();
        return;
      }
      el.addEventListener('load', onLoaded);
      el.addEventListener('error', onError);
      cleanups.push(() => {
        el.removeEventListener('load', onLoaded);
        el.removeEventListener('error', onError);
      });
    }
  }

  // 根据自定义壁纸数据，渲染视频/图片背景到页面和预览容器
  function renderWallpaper() {
    // 每次进入背景设置页都会调用本函数。若壁纸没变，重设 src 会让浏览器重新加载，
    // 所以要能识别出"还是同一张"并跳过重设。
    const defaultUrl = getDefaultWallpaperUrl();
    if (!isOnlineImageWallpaper(customWallpaperData)) releaseWallpaperSnapshot();
    const wpKey = customWallpaperData
      ? (customWallpaperData.type || 'image') + '|' + (customWallpaperData.url || '')
      : 'default|' + defaultUrl;
    // 元素当前是否真的显示着壁纸：关闭背景时会被 display:none，
    // 但壁纸标识不变，只比对 key 会把"重新开启背景"误判成重复渲染而跳过。
    const wallpaperShown =
      !!(bgImage && bgImage.style.display !== 'none') ||
      !!(bgVideo && bgVideo.style.display !== 'none');
    const alreadyRendered = (wpKey === renderedWallpaperKey) && wallpaperShown;
    renderedWallpaperKey = wpKey;

    if (!customWallpaperData) {
      if (!alreadyRendered) {
        if (bgVideo) {
          cancelReveal(bgVideo);
          bgVideo.style.display = 'none';
        }
        if (bgImage) {
          cancelReveal(bgImage);
          bgImage.classList.add('pending');
          bgImage.style.display = 'block';
          bgImage.src = defaultUrl;
          revealWhenReady(bgImage, 15000);
        }
      }
      syncWallpaperSourceSelect();
      return;
    }

    syncWallpaperSourceSelect();

    if (customWallpaperData.type === 'video') {
      if (!alreadyRendered) {
        if (bgImage) {
          cancelReveal(bgImage);
          bgImage.style.display = 'none';
        }
        if (bgVideo) {
          cancelReveal(bgVideo);
          bgVideo.classList.add('pending');
          bgVideo.style.display = 'block';
          bgVideo.src = customWallpaperData.url;
          bgVideo.play().catch(() => {});
          revealWhenReady(bgVideo, 15000);
        }
      }
    } else {
      if (!alreadyRendered) {
        if (bgVideo) {
          cancelReveal(bgVideo);
          bgVideo.style.display = 'none';
        }
        if (bgImage) {
          cancelReveal(bgImage);
          bgImage.classList.add('pending');
          bgImage.style.display = 'block';
          const sourceUrl = customWallpaperData.url;
          if (isOnlineImageWallpaper(customWallpaperData)) {
            const expectedKey = wpKey;
            getWallpaperSnapshot(sourceUrl).then(snap => {
              if (renderedWallpaperKey !== expectedKey) return;
              bgImage.src = snap ? snap.objectUrl : sourceUrl;
              revealWhenReady(bgImage, 15000);
            });
          } else {
            bgImage.src = sourceUrl;
            revealWhenReady(bgImage, 15000);
          }
        }
      }
    }
  }

  // ===== 初始化配置已迁移 =====
  // ===== 重置确认弹窗 =====
  const modalResetConfirm = document.getElementById('modal-reset-confirm');
  const btnResetCancel = document.getElementById('btn-reset-cancel');
  const btnResetConfirm = document.getElementById('btn-reset-confirm');
  const modalResetDone = document.getElementById('modal-reset-done');
  const btnResetDoneConfirm = document.getElementById('btn-reset-done-confirm');

  // 清除全部本地数据：ntp_* 设置项、界面语言（liteStart_*）以及 IndexedDB 中的自定义壁纸
  async function resetAllLocalData() {
    Object.keys(localStorage).forEach(key => {
      if (key.startsWith('ntp_') || key.startsWith('liteStart_')) {
        localStorage.removeItem(key);
      }
    });
    localWallpaperBlob = null;
    localWallpaperType = null;
    // 自定义壁纸与保留的本地壁纸备份均存放在 IndexedDB，一并清空；
    // 个别环境（无痕/存储受限）下 IndexedDB 可能长时间无响应，最多等待 1.5s，避免卡住完成弹窗
    await Promise.race([
      WallpaperDB.clear().catch(() => {}),
      new Promise(resolve => setTimeout(resolve, 1500))
    ]);
  }

  // 取消按钮
  btnResetCancel?.addEventListener('click', () => {
    modalResetConfirm?.classList.remove('active');
  });

  // 确定按钮 - 执行重置（包含界面语言，刷新后回到“跟随设备”）
  btnResetConfirm?.addEventListener('click', async () => {
    await resetAllLocalData();
    modalResetConfirm?.classList.remove('active');
    // 显示完成弹窗
    modalResetDone?.classList.add('active');
  });

  // 完成弹窗 - 刷新页面
  btnResetDoneConfirm?.addEventListener('click', () => {
    window.location.reload();
  });
  // ===== 管理配置文件 - 选择操作（导出 / 恢复 / 初始化）=====
  const modalManageProfiles = document.getElementById('modal-manage-profiles');
  const btnManageProfiles = document.getElementById('btn-manage-profiles');
  const btnManageProfilesCancel = document.getElementById('btn-manage-profiles-cancel');
  const btnManageProfilesNext = document.getElementById('btn-manage-profiles-next');
  const manageProfileOptions = document.getElementById('manage-profile-options');
  const fileInputRestore = document.getElementById('file-input-restore');
  const modalRestoreWarn = document.getElementById('modal-restore-warn');
  const btnRestoreWarnCancel = document.getElementById('btn-restore-warn-cancel');
  const btnRestoreWarnContinue = document.getElementById('btn-restore-warn-continue');
  const modalRestoreDone = document.getElementById('modal-restore-done');
  const btnRestoreDoneConfirm = document.getElementById('btn-restore-done-confirm');

  // 恢复完成弹窗：点击“立即刷新”后刷新页面以应用新设置
  btnRestoreDoneConfirm?.addEventListener('click', () => {
    window.location.reload();
  });

  // 需要备份的设置项（由 Storage 写入的 JSON 值）
  const CONFIG_KEYS = [
    'ntp_engine',
    'ntp_engine_list',
    'ntp_layout',
    'ntp_quicklinks',
    'ntp_quicklinks_rows_v2',
    'ntp_quicklink_position',
    'ntp_quicklinks_list',
    'ntp_online_wallpaper_url',
    'ntp_history_enabled',
    'ntp_search_history',
    'ntp_search_tools',
    'ntp_show_time_capsule',
    'ntp_hide_header_buttons',
    'ntp_show_logo',
    'ntp_show_add_button',
    'ntp_add_button_notice_muted',
    'ntp_show_quicklinks',
    'ntp_theme',
    'ntp_theme_icons',
    'ntp_md_color_mode',
    'ntp_md_prev_mode',
    'ntp_md_bg_off_mode',
    'ntp_md_seed',
    'ntp_md_wallpaper_seed',
    'ntp_search_visible',
    'ntp_search_tools_intro_noticed',
    'ntp_empty_search_home',
    'ntp_empty_search_home_noticed',
    'ntp_bg_enabled',
    'ntp_enhanced_visibility',
    'ntp_enhanced_blur',
    'ntp_bg_vignette',
    'ntp_custom_wallpaper'
  ];
  // 以纯字符串保存的设置项（界面语言），导入时需要原样写回
  const RAW_CONFIG_KEYS = [LANG_KEY];
  // 恢复配置时只接受 Litestart 自己的键，避免写入无关数据
  const RESTORABLE_KEY_PATTERN = /^(ntp_|liteStart_)/;

  const DEFAULT_MANAGE_ACTION = 'export';
  let manageSelectedAction = DEFAULT_MANAGE_ACTION;

  // 切换操作列表选中项：同步 aria-selected、tabindex 以及左侧指示条
  function setManageSelectedAction(action) {
    if (!action) return;
    manageSelectedAction = action;
    manageProfileOptions?.querySelectorAll('.manage-option').forEach(option => {
      const selected = option.dataset.action === action;
      option.setAttribute('aria-selected', selected ? 'true' : 'false');
      option.tabIndex = selected ? 0 : -1;
    });
  }

  function closeManageProfilesModal() {
    modalManageProfiles?.classList.remove('active');
  }

  // 打开配置备份与恢复弹窗（默认选中“导出配置”）
  btnManageProfiles?.addEventListener('click', () => {
    popoverSettings?.classList.remove('active');
    setManageSelectedAction(DEFAULT_MANAGE_ACTION);
    modalManageProfiles?.classList.add('active');
  });

  // 持久化的首次提示与一次性提示键
  const FIRST_TIME_NOTICE_KEYS = [
    'ntp_add_button_notice_muted',
    'ntp_search_tools_intro_noticed',
    'ntp_empty_search_home_noticed'
  ];
  const modalResetGuidesConfirm = document.getElementById('modal-reset-guides-confirm');
  const btnResetGuidesCancel = document.getElementById('btn-reset-guides-cancel');
  const btnResetGuidesConfirm = document.getElementById('btn-reset-guides-confirm');

  // 重置引导入口：关闭面板并弹出确认窗口
  document.getElementById('btn-reset-guides')?.addEventListener('click', () => {
    popoverSettings?.classList.remove('active');
    modalResetGuidesConfirm?.classList.add('active');
    setTimeout(() => btnResetGuidesConfirm?.focus({ preventScroll: true }), 50);
  });

  btnResetGuidesCancel?.addEventListener('click', () => {
    modalResetGuidesConfirm?.classList.remove('active');
  });

  btnResetGuidesConfirm?.addEventListener('click', () => {
    FIRST_TIME_NOTICE_KEYS.forEach(key => Storage.remove(key));
    modalResetGuidesConfirm?.classList.remove('active');
    showToast('resetGuidesDone', 'info');
  });

  // 备份与恢复中的重置入口：关闭面板并弹出重置确认窗口
  document.getElementById('btn-reset-settings')?.addEventListener('click', () => {
    popoverSettings?.classList.remove('active');
    modalResetConfirm?.classList.add('active');
  });

  // 取消按钮
  btnManageProfilesCancel?.addEventListener('click', closeManageProfilesModal);

  // 鼠标点击选择操作项
  manageProfileOptions?.addEventListener('click', (e) => {
    const option = e.target.closest('.manage-option');
    if (option) setManageSelectedAction(option.dataset.action);
  });

  // 键盘操作：方向键切换、回车/空格直接进入下一步
  manageProfileOptions?.addEventListener('keydown', (e) => {
    const options = Array.from(manageProfileOptions.querySelectorAll('.manage-option'));
    const current = e.target.closest?.('.manage-option');
    const index = options.indexOf(current);
    if (index === -1) return;

    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      runManageProfilesAction();
      return;
    }

    let nextIndex;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      nextIndex = (index + 1) % options.length;
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      nextIndex = (index - 1 + options.length) % options.length;
    } else if (e.key === 'Home') {
      nextIndex = 0;
    } else if (e.key === 'End') {
      nextIndex = options.length - 1;
    } else {
      return;
    }

    e.preventDefault();
    setManageSelectedAction(options[nextIndex].dataset.action);
    options[nextIndex].focus();
  });

  // 下一步：按所选操作执行
  btnManageProfilesNext?.addEventListener('click', runManageProfilesAction);

  function runManageProfilesAction() {
    if (manageSelectedAction === 'import') {
      // 先弹风险提示，用户点「继续」才打开文件选择器
      modalRestoreWarn?.classList.add('active');
    } else {
      exportConfigFile();
      closeManageProfilesModal();
    }
  }

  // 风险提示的两个按钮：取消则什么都不做；继续才去选文件
  btnRestoreWarnCancel?.addEventListener('click', () => {
    modalRestoreWarn?.classList.remove('active');
  });

  btnRestoreWarnContinue?.addEventListener('click', () => {
    modalRestoreWarn?.classList.remove('active');
    closeManageProfilesModal();
    // 由这次点击同步触发，保证能唤起文件选择框
    fileInputRestore?.click();
  });

  // 导出配置
  function exportConfigFile() {
    const data = {};
    CONFIG_KEYS.forEach(key => {
      const val = localStorage.getItem(key);
      if (val === null) return;
      try {
        data[key] = JSON.parse(val);
      } catch (e) {
        data[key] = val;
      }
    });
    RAW_CONFIG_KEYS.forEach(key => {
      const val = localStorage.getItem(key);
      if (val !== null) data[key] = val; // 语言等纯字符串设置原样导出
    });

    const jsonStr = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const dateStr = new Date().toISOString().slice(0, 10);
    a.download = `Litestart_Backup_${dateStr}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  // 文件选择后的处理（恢复配置）
  fileInputRestore?.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target.result);
        // 检查是否是有效的配置文件（至少包含一个可恢复的设置项）
        if (!data || typeof data !== 'object' || Array.isArray(data)) {
          throw new Error('无效的配置文件格式');
        }

        const keys = Object.keys(data).filter(key => RESTORABLE_KEY_PATTERN.test(key));
        if (keys.length === 0) {
          throw new Error('配置文件中没有可恢复的设置');
        }

        // 写入 localStorage；导入不含引擎列表的旧版备份时清除既有列表以触发迁移
        const hasLegacyEngineKeys = !keys.includes(ENGINE_LIST_KEY) && (
          keys.includes('ntp_engine') ||
          keys.includes('ntp_custom_engine_config') ||
          keys.includes('ntp_force_bing_cn')
        );
        if (hasLegacyEngineKeys) localStorage.removeItem(ENGINE_LIST_KEY);
        keys.forEach(key => {
          if (RAW_CONFIG_KEYS.includes(key)) {
            localStorage.setItem(key, String(data[key]));
          } else {
            localStorage.setItem(key, JSON.stringify(data[key]));
          }
        });

        // 恢复完成：弹出应用内提示弹窗（由用户点击“立即刷新”后再刷新，不使用浏览器原生提示）
        modalRestoreDone?.classList.add('active');
      } catch (err) {
        alert('配置文件格式错误，请确保选择的是正确的 JSON 备份文件。');
        console.error('导入配置失败:', err);
      }
    };
    reader.readAsText(file);

    // 重置文件输入，允许重复选择同一文件
    fileInputRestore.value = '';
  });
  
  // 初始化：异步加载壁纸（可能需要从 IndexedDB 取 Blob），再渲染
  (async () => {
    customWallpaperData = await loadWallpaperData();
    await loadLocalWallpaperBackup();
    applyBackgroundState();
    ensureBingDailyFresh();
  })();

  // 背景开关同步响应
  function onBgEnabledToggle(e) {
    bgEnabled = e.target.checked;
    Storage.set('ntp_bg_enabled', bgEnabled);
    applyBackgroundState();
    if (bgEnabled) ensureBingDailyFresh();
  }

  toggleBgMaster?.addEventListener('change', onBgEnabledToggle);

  toggleEnhancedVisibility?.addEventListener('change', (e) => {
    enhancedVisibility = e.target.checked;
    Storage.set('ntp_enhanced_visibility', enhancedVisibility);
    applyEnhancedVisibility();
  });

  toggleEnhancedBlur?.addEventListener('change', (e) => {
    enhancedBlur = e.target.checked;
    Storage.set('ntp_enhanced_blur', enhancedBlur);
    applyEnhancedVisibility();
  });

  toggleBgVignette?.addEventListener('change', (e) => {
    bgVignette = e.target.checked;
    Storage.set('ntp_bg_vignette', bgVignette);
    applyBgVignette();
  });

  // 背景设置：在设置面板内切换到二级页
  btnOpenBgModal?.addEventListener('click', () => {
    showSettingsPage('bg');
    renderWallpaper();
  });

  // 背景二级页标题栏的返回按钮：回到主设置页
  btnCloseWallpaperModal?.addEventListener('click', () => {
    showSettingsPage('main');
  });

  // 正在等待文件选择结果；取消时把下拉退回当前实际来源
  let localPickPending = false;

  function startLocalFilePick() {
    if (!inputWallpaperFile) return;
    localPickPending = true;
    inputWallpaperFile.click();
  }

  function cancelLocalFilePick() {
    if (!localPickPending) return;
    localPickPending = false;
    // 壁纸未变，下拉与预览都回到当前实际来源
    syncWallpaperSourceSelect();
    renderWallpaperPreview();
  }

  // 文件选择框关闭后窗口重新获得焦点；此时 change 尚未触发即视为取消
  window.addEventListener('focus', () => {
    if (!localPickPending) return;
    setTimeout(cancelLocalFilePick, 350);
  });

  btnUploadWallpaper?.addEventListener('click', startLocalFilePick);
  // 较新的浏览器会直接派发 cancel 事件
  inputWallpaperFile?.addEventListener('cancel', cancelLocalFilePick);

  inputWallpaperFile?.addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) {
      cancelLocalFilePick();
      return;
    }
    localPickPending = false;

    const isVideo = file.type.startsWith('video/');

    try {
      // 图片先压缩，视频直接用原文件（不做压缩）
      let blob = file;
      if (!isVideo) {
        blob = await compressImage(file, { maxWidth: 2560, quality: 0.85 });
      }

      const ok = await saveWallpaperData({ type: isVideo ? 'video' : 'image', blob });
      if (ok) {
        // 留存一份，供切到其它来源后切回
        localWallpaperBlob = blob;
        localWallpaperType = isVideo ? 'video' : 'image';
        Storage.set(LOCAL_WALLPAPER_TYPE_KEY, localWallpaperType);
        WallpaperDB.save(blob, LOCAL_WALLPAPER_KEY).catch(() => {});
        // 释放旧 blob URL，生成新的 blob URL 供当前会话渲染
        revokeBlobUrl(customWallpaperData?.url);
        customWallpaperData = {
          type: isVideo ? 'video' : 'image',
          url: URL.createObjectURL(blob)
        };
        commitWallpaperAsActive();
      } else {
        alert('壁纸保存失败，请重试。');
      }
    } catch (err) {
      console.error('壁纸处理失败:', err);
      alert('壁纸处理失败，请重试或选择其他图片。');
    } finally {
      inputWallpaperFile.value = '';
    }
  });

  // 壁纸来源下拉：切换即切换壁纸来源
  selectWallpaperSource?.addEventListener('change', async () => {
    const value = selectWallpaperSource.value;
    // 选任一具体来源：确保背景开启
    if (!bgEnabled) {
      bgEnabled = true;
      Storage.set('ntp_bg_enabled', true);
      applyBackgroundState();
    }
    // 新壁纸就绪前先进入加载态，不保留上一张预览
    setPreviewLoading();
    if (value === 'default') {
      // 选中默认即清掉当前壁纸；界面先更新，存储清理随后进行
      const hadWallpaper = !!customWallpaperData;
      if (hadWallpaper) {
        revokeBlobUrl(customWallpaperData.url);
        customWallpaperData = null;
      }
      updateWallpaperFileRow();
      setEnhancedVisibility(false);
      if (hadWallpaper) {
        await saveWallpaperData(null);
        resetBgVignette();
        applyBackgroundState();
        refreshMdColorFromWallpaper();
      }
    } else if (value === 'local') {
      updateWallpaperFileRow();
      if (getWallpaperSourceValue() === 'local') {
        // 当前已经是本地壁纸，无需处理
      } else if (localWallpaperBlob) {
        // 保存过本地壁纸：直接应用，不再要求重新选择
        await applyLocalWallpaper();
      } else {
        startLocalFilePick();
      }
    } else if (value === 'online') {
      updateWallpaperFileRow();
      // 保存过链接就直接应用，不再要求重新填写
      const savedUrl = getSavedOnlineUrl();
      if (savedUrl) {
        await applyOnlineWallpaperUrl(savedUrl);
      } else {
        openOnlineModal();
      }
    } else if (value === 'bing') {
      updateWallpaperFileRow();
      const ok = await applyBingWallpaper();
      if (!ok) {
        syncWallpaperSourceSelect();
        renderWallpaperPreview();
      }
    }
  });

  // ===== 在线壁纸功能 =====
  // 最近一次设置的自定义链接。与当前壁纸分开保存，切换到其它来源后仍可复用
  const ONLINE_WALLPAPER_KEY = 'ntp_online_wallpaper_url';
  function getSavedOnlineUrl() {
    const v = Storage.get(ONLINE_WALLPAPER_KEY, '');
    return typeof v === 'string' ? v : '';
  }

  // 非默认壁纸生效后的统一收尾：确保背景与增强元素可见性开启，复位边角晕影并刷新渲染
  function commitWallpaperAsActive() {
    if (!bgEnabled) {
      bgEnabled = true;
      Storage.set('ntp_bg_enabled', true);
    }
    resetBgVignette();
    setEnhancedVisibility(true);
    applyBackgroundState();
    refreshMdColorFromWallpaper();
  }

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

  // 应用保留的本地壁纸。blob URL 每次重新生成，避免与已释放的地址冲突
  async function applyLocalWallpaper() {
    if (!localWallpaperBlob) return;
    const type = localWallpaperType || 'image';
    revokeBlobUrl(customWallpaperData?.url);
    customWallpaperData = { type: type, url: URL.createObjectURL(localWallpaperBlob) };
    await saveWallpaperData({ type: type, blob: localWallpaperBlob });
    commitWallpaperAsActive();
  }

  // 应用一个自定义链接作为壁纸
  async function applyOnlineWallpaperUrl(url) {
    const isVideo = /\.(mp4|webm|ogg|mov|avi|mkv)$/i.test(url);
    if (!isVideo) await requestWallpaperHostPermission(url);
    revokeBlobUrl(customWallpaperData?.url);
    customWallpaperData = { type: isVideo ? 'video' : 'image', url: url };
    await saveWallpaperData(customWallpaperData);
    commitWallpaperAsActive();
  }

  const modalOnlineWallpaper = document.getElementById('modal-online-wallpaper');
  const onlineWallpaperForm = document.getElementById('online-wallpaper-form');
  const inputOnlineUrl = document.getElementById('input-online-url');
  const containerOnlineUrl = document.getElementById('container-online-url');
  const tipOnlineUrl = document.getElementById('tip-online-url');
  const btnOnlineCancel = document.getElementById('btn-online-cancel');

  // 必应每日壁纸：下拉选中该项时执行，失败返回 false 交由调用方回退选项
  async function applyBingWallpaper() {
    const result = await fetchBingWallpaper();
    if (!result) {
      alert('获取必应壁纸失败，请检查网络。');
      return false;
    }
    revokeBlobUrl(customWallpaperData?.url);
    customWallpaperData = {
      type: 'bing_daily',
      url: result.url,
      title: result.title,
      copyright: result.copyright,
      fetchDate: getTodayStr()
    };
    await saveWallpaperData(customWallpaperData);
    commitWallpaperAsActive();
    return true;
  }

  // 在线壁纸弹窗：由下拉「在线壁纸」触发打开，取消时要把下拉退回原选项
  let wallpaperSourceBeforeOnline = null;

  // 自定义URL - 打开弹窗
  function openOnlineModal() {
    // 如果当前正在使用自定义链接背景（非 Bing、非本地 data URL），预填当前链接
    const curUrl = customWallpaperData?.url || '';
    // 排除必应壁纸 + 排除本地上传的 data: URL，剩下的 http(s) 链接即为自定义链接
    const isCustomUrl = customWallpaperData?.type !== 'bing_daily' &&
      (curUrl.startsWith('http://') || curUrl.startsWith('https://'));
    wallpaperSourceBeforeOnline = getWallpaperSourceValue();
    inputOnlineUrl.value = isCustomUrl ? curUrl : getSavedOnlineUrl();
    containerOnlineUrl?.classList.remove('error');
    tipOnlineUrl?.classList.remove('active');
    modalOnlineWallpaper?.classList.add('active');
    setTimeout(() => {
      inputOnlineUrl?.focus();
    }, 50);
  }

  // 关闭自定义URL弹窗
  function closeOnlineModal() {
    modalOnlineWallpaper?.classList.remove('active');
    containerOnlineUrl?.classList.remove('error');
    tipOnlineUrl?.classList.remove('active');
    if (wallpaperSourceBeforeOnline !== null) {
      wallpaperSourceBeforeOnline = null;
      syncWallpaperSourceSelect();
      renderWallpaperPreview();
    }
  }

  btnEditOnlineWallpaper?.addEventListener('click', () => {
    openOnlineModal();
  });

  btnOnlineCancel?.addEventListener('click', closeOnlineModal);

  // 表单提交
  onlineWallpaperForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  // URL 原样保存；预览改用 DOM 赋值，不再拼进 HTML
  // 注意用 let：下面缺协议时会重新赋值（const 会抛 TypeError 让整个提交静默中断）
  let url = inputOnlineUrl.value.trim();
  containerOnlineUrl?.classList.remove('error');
  tipOnlineUrl?.classList.remove('active');

  if (!url) {
    containerOnlineUrl?.classList.add('error');
    tipOnlineUrl?.classList.add('active');
    inputOnlineUrl?.focus();
    return;
  }

  // 省略协议时补上 http://（与快速链接同一套规则）：
  // 形如 "example.com/a.jpg" 也能直接用；带冒号的（WeChat://、about:blank 等）原样保留，
  // 随后仍会被下面的 http(s) 白名单拦掉
  if (!/^[a-z][a-z0-9+.-]*:/i.test(url)) {
    url = 'http://' + url;
  }

  // 只允许 http(s)：该值最终赋给 <img>/<video> 的 src，
  // 限定协议可以避免填进其它协议后静默加载失败
  if (!/^https?:\/\//i.test(url)) {
    containerOnlineUrl?.classList.add('error');
    tipOnlineUrl?.classList.add('active');
    inputOnlineUrl?.focus();
    return;
  }

  // 简单URL格式校验
  try {
    new URL(url);
  } catch (_) {
    containerOnlineUrl?.classList.add('error');
    tipOnlineUrl?.classList.add('active');
    inputOnlineUrl?.focus();
    return;
  }

  // 判断类型（根据文件扩展名）
  const isVideo = /\.(mp4|webm|ogg|mov|avi|mkv)$/i.test(url);
  if (!isVideo) await requestWallpaperHostPermission(url);
  revokeBlobUrl(customWallpaperData?.url);
  customWallpaperData = { type: isVideo ? 'video' : 'image', url: url };
  Storage.set(ONLINE_WALLPAPER_KEY, url);
  await saveWallpaperData(customWallpaperData);
  wallpaperSourceBeforeOnline = null;
  commitWallpaperAsActive();
  closeOnlineModal();
});

// 输入时清除错误状态
inputOnlineUrl?.addEventListener('input', () => {
  containerOnlineUrl?.classList.remove('error');
  tipOnlineUrl?.classList.remove('active');
});

  // 布局切换-------------
  // 只负责搜索框的"悬挂 / 居中"；是否显示由"显示搜索框"开关接管
  function applyLayout(layoutVal) {
    if (!layoutVal || layoutVal === 'hidden') return;

    // 切换布局时恢复搜索栏显示
    setLayoutAttr(layoutVal);
    Storage.set('ntp_layout', layoutVal);

    // 悬挂与否决定"居中"是否生效，布局变化后立即重算
    applyQuicklinkPosition();

    if (!searchVisible) {
      searchVisible = true;
      Storage.set('ntp_search_visible', true);
    }
    applySearchVisibility();
    applyLogoSwitchAvailability();
    refreshCustomSelects();
    syncLayoutPresetSelection();
  }

  // 把某条下拉整体置灰（该设置已经没有意义时）
  function setSelectDisabled(selectId, disabled) {
    const display = document.querySelector('.custom-select-display[data-for="' + selectId + '"]');
    if (display) {
      display.classList.toggle('disabled', disabled);
      display.tabIndex = disabled ? -1 : 0;
      display.setAttribute('aria-disabled', disabled ? 'true' : 'false');
    }
    if (!disabled) return;
    // 收起已展开的面板，避免留下无效浮层
    discardCustomSelectDropdown(selectId);
  }

  // 同步"开关关掉后就没意义"的下拉与开关：
  // 显示搜索框关闭 → 搜索框位置不可用；显示快速链接关闭 → 位置/样式下拉与"添加按钮"开关都不可用
  function syncLayoutSelectAvailability() {
    setSelectDisabled('select-layout', !searchVisible);
    setSelectDisabled('select-quicklink-position', !showQuicklinks);
    setSelectDisabled('select-quicklinks', !showQuicklinks);

    // 快速链接整体都关了，"在快速链接区域显示添加按钮"也就没有意义
    const addButtonRow = toggleAddButtonSwitch ? toggleAddButtonSwitch.closest('.setting-row') : null;
    if (addButtonRow) {
      addButtonRow.classList.toggle('disabled', !showQuicklinks);
      if (showQuicklinks) addButtonRow.removeAttribute('inert');
      else addButtonRow.setAttribute('inert', '');
    }
  }

  // 快速链接位置：'bottom' 时固定到页面底部，行数与其他布局共用同一设置
  // 'middle'（垂直居中）在悬挂布局下生效：其它布局按默认处理，
  // 存储值保留，切回悬挂时还原
  function applyQuicklinkPosition() {
    const isHanging = (document.body.getAttribute('data-layout') || 'focused') === 'inspirational';
    const effective = (quicklinkPosition === 'middle' && !isHanging) ? 'auto' : quicklinkPosition;
    const pos = (effective === 'bottom' || effective === 'middle') ? effective : 'auto';
    document.body.setAttribute('data-quicklink-position', pos);

    let savedRow = Storage.get('ntp_quicklinks', '2');
    // 旧数据里 '0' 曾表示"关闭"，现在关闭由显示开关承担
    if (savedRow === '0') savedRow = '2';
    // 底部模式与其它布局共用同一个行数设置
    const effectiveRow = savedRow;

    // 不显示时用 rows="0" 表达（复用既有的隐藏逻辑）
    if (quicklinksElem) {
      quicklinksElem.setAttribute('rows', showQuicklinks ? effectiveRow : '0');
    }
    if (selectQuicklinks) {
      selectQuicklinks.value = effectiveRow;
    }
    // 下拉回显存储的选择；非悬挂布局下"居中"的实际效果与默认相同
    if (selectQuicklinkPosition) {
      selectQuicklinkPosition.value = (quicklinkPosition === 'bottom' || quicklinkPosition === 'middle')
        ? quicklinkPosition
        : 'auto';
    }
    refreshCustomSelects();
    syncLayoutSelectAvailability();
  }

  // 应用搜索栏可见性（使用 visibility，保留网格占位，避免其他元素位移）
  function applySearchVisibility() {
    if (searchVisible) {
      document.documentElement.removeAttribute('data-search-hidden');
    } else {
      document.documentElement.setAttribute('data-search-hidden', 'true');
    }
    // 下拉只表示"悬挂 / 居中"，是否显示由开关承担
    if (selectLayout) {
      selectLayout.value = document.body.getAttribute('data-layout') || 'focused';
    }
    if (toggleSearchSwitch) toggleSearchSwitch.checked = searchVisible;
    refreshCustomSelects();
    syncLayoutSelectAvailability();
    // 搜索框显隐会连带动到 Logo 的显示，以及"显示 Logo"开关的可用性
    applyLogoVisibility();
    applyLogoSwitchAvailability();
  }

  // 应用标题（Logo）显示。
  // 搜索框关闭时 Logo 也一并隐藏，但不去改 showLogo 本身：
  // 这样重新打开搜索框时 Logo 会立刻回来，"显示 Logo"开关的状态也保持不变
  function applyLogoVisibility() {
    if (logoContainer) {
      logoContainer.style.display = (showLogo && searchVisible) ? '' : 'none';
    }
  }

  // 两种情况下"显示 Logo"开关都没有意义，置灰禁用（但不去改它的开关值）：
  // 1) "悬挂"布局下 Logo 本来就不显示；2) 搜索框关闭时 Logo 也一并隐藏
  function applyLogoSwitchAvailability() {
    const logoRow = toggleLogoSwitch ? toggleLogoSwitch.closest('.setting-row') : null;
    if (!logoRow) return;
    const disabled = (document.body.getAttribute('data-layout') === 'inspirational') || !searchVisible;
    logoRow.classList.toggle('disabled', disabled);
    if (disabled) logoRow.setAttribute('inert', '');
    else logoRow.removeAttribute('inert');
  }

  // 旧数据兼容：早期版本把"关闭搜索框"存成了 ntp_layout = 'hidden'
  const initialLayout = savedLayout === 'hidden' ? 'focused' : savedLayout;
  if (selectLayout) selectLayout.value = initialLayout;

  // 初始化搜索栏可见性与标题显示
  applySearchVisibility();
  applyLogoVisibility();
  applyLogoSwitchAvailability();

  // 三个预设各自要改的项；没列出来的项保持用户当前设置不动
  // layout 为 null 表示"搜索框位置不动"
  const LAYOUT_PRESETS = {
    inspirational: {
      layout: 'inspirational',
      searchVisible: true,
      showLogo: false,
      quicklinkPosition: 'auto',
      showQuicklinks: true
    },
    focused: {
      layout: 'focused',
      searchVisible: true,
      showLogo: false,
      quicklinkPosition: 'auto',
      showQuicklinks: true
    },
    appreciate: {
      layout: null,
      searchVisible: false,
      showLogo: false,
      quicklinkPosition: 'bottom',
      showQuicklinks: true
    }
  };

  // 应用预设
  function applyLayoutPreset(name) {
    const preset = LAYOUT_PRESETS[name];
    if (!preset) return;

    // 搜索框位置（内部会写 data-layout 与 ntp_layout）；为 null 时保持不动
    if (preset.layout) applyLayout(preset.layout);

    // 显示搜索框
    searchVisible = preset.searchVisible;
    Storage.set('ntp_search_visible', searchVisible);

    // 显示 Logo
    showLogo = preset.showLogo;
    Storage.set('ntp_show_logo', showLogo);
    applyLogoVisibility();
    if (toggleLogoSwitch) toggleLogoSwitch.checked = showLogo;

    // 显示快速链接
    showQuicklinks = preset.showQuicklinks;
    Storage.set('ntp_show_quicklinks', showQuicklinks);
    if (toggleQuicklinksSwitch) toggleQuicklinksSwitch.checked = showQuicklinks;

    // 快速链接位置
    quicklinkPosition = preset.quicklinkPosition;
    Storage.set('ntp_quicklink_position', quicklinkPosition);
    applyQuicklinkPosition();
    renderQuicklinks(true);

    // 同步界面（开关勾选、下拉文本）
    applySearchVisibility();

    // 按当前配置重新判定选中态
    syncLayoutPresetSelection();
  }

  // 当前配置是否与某个预设完全一致（只比预设里列出的项）
  // 注意 preset.layout 为 null 表示"该项不参与比较"
  function matchLayoutPreset() {
    const layout = document.body.getAttribute('data-layout') || 'focused';
    const names = Object.keys(LAYOUT_PRESETS);
    for (let i = 0; i < names.length; i++) {
      const preset = LAYOUT_PRESETS[names[i]];
      if (preset.layout && preset.layout !== layout) continue;
      if (preset.searchVisible !== searchVisible) continue;
      if (preset.showLogo !== showLogo) continue;
      if (preset.quicklinkPosition !== quicklinkPosition) continue;
      if (preset.showQuicklinks !== showQuicklinks) continue;
      return names[i];
    }
    return null;
  }

  // 刷新预设卡片选中态：与某个预设完全一致才选中，否则显示自定义覆盖层
  function syncLayoutPresetSelection() {
    const matched = matchLayoutPreset();
    document.querySelectorAll('.preset-card').forEach(card => {
      card.classList.toggle('active', card.dataset.layoutVal === matched);
    });

    // 无匹配预设时显示自定义覆盖层
    const presetsEl = document.querySelector('.layout-presets');
    if (presetsEl) {
      presetsEl.classList.toggle('no-thumb', matched === null);
    }
    // 选中项会加粗，文字宽度随之变化，重新测量溢出距离
    syncOverflowScroll(presetsEl);
  }

  // 初始化：按当前配置决定选中态
  syncLayoutPresetSelection();

  // 布局卡片点击与键盘激活监听
  document.querySelectorAll('.preset-card').forEach(card => {
    card.addEventListener('click', () => {
      applyLayoutPreset(card.dataset.layoutVal);
    });
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        applyLayoutPreset(card.dataset.layoutVal);
      }
    });
  });

  // 弹窗内「搜索框位置」下拉框监听
  selectLayout?.addEventListener('change', (e) => {
    applyLayout(e.target.value);
  });

  // 关闭弹窗内所有已展开的自定义下拉
  function closeLayoutDropdowns() {
    closeAllDropdowns();
  }

  // 布局二级页返回：回到主设置页
  function closeLayoutModal() {
    showSettingsPage('main');
    closeLayoutDropdowns();
  }

  // 布局设置：在设置面板内切换到二级页
  btnOpenLayoutModal?.addEventListener('click', () => {
    closeLayoutDropdowns();
    // 同步为当前实际布局
    if (selectLayout) {
      selectLayout.value = document.body.getAttribute('data-layout') || 'focused';
    }
    refreshCustomSelects();
    showSettingsPage('layout');
  });

  btnCloseLayoutModal?.addEventListener('click', closeLayoutModal);

  // 背景/布局是设置面板内的二级页，不需要遮罩点击关闭

  // 切换引擎时的统一刷新

  toggleHistorySwitch?.addEventListener('change', (e) => {
    historyEnabled = e.target.checked;
    Storage.set('ntp_history_enabled', historyEnabled);
    fetchAndShowSuggestions();
  });

  toggleEmptySearchHome?.addEventListener('change', (e) => {
    emptySearchHomeEnabled = e.target.checked;
    Storage.set('ntp_empty_search_home', emptySearchHomeEnabled);
  });

  btnEmptySearchHomeOk?.addEventListener('click', () => {
    Storage.set(EMPTY_SEARCH_HOME_NOTICED_KEY, true);
    modalEmptySearchHome?.classList.remove('active');
    const targetUrl = pendingEmptySearchHomeUrl || getEngineHomeUrl();
    const openInBackground = pendingEmptySearchHomeBackground;
    pendingEmptySearchHomeUrl = null;
    pendingEmptySearchHomeBackground = false;
    if (openInBackground) {
      openInBackgroundTab(targetUrl);
    } else {
      window.location.href = targetUrl;
    }
  });

  selectQuicklinks?.addEventListener('change', (e) => {
    let val = e.target.value;
    Storage.set('ntp_quicklinks', val);
    quicklinksElem?.setAttribute('rows', val);
    // 行数变化会改变每行/总数上限，强制重建一次
    renderQuicklinks(true);
  });

  // 快速链接位置切换
  selectQuicklinkPosition?.addEventListener('change', (e) => {
    quicklinkPosition = e.target.value;
    Storage.set('ntp_quicklink_position', quicklinkPosition);
    applyQuicklinkPosition();
    renderQuicklinks(true);
    syncLayoutPresetSelection();
  });

    // 时间开关事件
  const toggleTimeCapsuleSwitch = document.getElementById('toggle-time-capsule-switch');

  if (toggleTimeCapsuleSwitch) {
    toggleTimeCapsuleSwitch.checked = showTimeCapsule;

    toggleTimeCapsuleSwitch.addEventListener('change', (e) => {
      showTimeCapsule = e.target.checked;
      Storage.set('ntp_show_time_capsule', showTimeCapsule);
      applyTimeCapsuleVisibility();
    });
  }

  // 隐藏顶部按钮开关
  const toggleHideHeaderButtons = document.getElementById('toggle-hide-header-buttons');

  function applyHideHeaderButtons() {
    if (hideHeaderButtons) {
      document.body.setAttribute('data-hide-header-buttons', 'true');
    } else {
      document.body.removeAttribute('data-hide-header-buttons');
    }
  }

  if (toggleHideHeaderButtons) {
    toggleHideHeaderButtons.checked = hideHeaderButtons;

    toggleHideHeaderButtons.addEventListener('change', (e) => {
      hideHeaderButtons = e.target.checked;
      Storage.set('ntp_hide_header_buttons', hideHeaderButtons);
      applyHideHeaderButtons();
    });
  }

  applyHideHeaderButtons();

    // "显示搜索框"开关：控制搜索栏显隐（原"关闭"选项改由它承担）
  if (toggleSearchSwitch) {
    toggleSearchSwitch.checked = searchVisible;

    toggleSearchSwitch.addEventListener('change', (e) => {
      searchVisible = e.target.checked;
      Storage.set('ntp_search_visible', searchVisible);
      applySearchVisibility();
      syncLayoutPresetSelection();
    });
  }

    // 显示标题开关事件
  if (toggleLogoSwitch) {
    toggleLogoSwitch.checked = showLogo;

    toggleLogoSwitch.addEventListener('change', (e) => {
      showLogo = e.target.checked;
      Storage.set('ntp_show_logo', showLogo);
      applyLogoVisibility();
      syncLayoutPresetSelection();
    });
  }

  // 快速链接整体显示开关（关闭时快速链接区不渲染）
  if (toggleQuicklinksSwitch) {
    toggleQuicklinksSwitch.checked = showQuicklinks;

    toggleQuicklinksSwitch.addEventListener('change', (e) => {
      showQuicklinks = e.target.checked;
      Storage.set('ntp_show_quicklinks', showQuicklinks);
      applyQuicklinkPosition();
      renderQuicklinks(true);
      syncLayoutPresetSelection();
    });
  }

  // 快速链接"添加"按钮显隐开关（按钮由脚本渲染，改动后需要重建列表）
  if (toggleAddButtonSwitch) {
    toggleAddButtonSwitch.checked = showAddButton;

    toggleAddButtonSwitch.addEventListener('change', (e) => {
      showAddButton = e.target.checked;
      Storage.set('ntp_show_add_button', showAddButton);
      renderQuicklinks(true);
    });
  }

  // 如果初始状态是开启，启动定时器并显示
  if (showTimeCapsule) {
    applyTimeCapsuleVisibility();
  }
  
  // 自定义搜索引擎对话框逻辑
  // 刷新弹窗内标题图片预览区
  function updateEngineLogoPreview() {
    if (!engineLogoImg || !engineLogoEmpty) return;
    if (tempEngineLogo) {
      engineLogoImg.src = tempEngineLogo;
      engineLogoImg.style.display = 'block';
      engineLogoEmpty.style.display = 'none';
    } else {
      engineLogoImg.removeAttribute('src');
      engineLogoImg.style.display = 'none';
      engineLogoEmpty.style.display = 'block';
    }
    if (engineLogoPreview) {
      const labelKey = tempEngineLogo ? 'changeImage' : 'selectImageFile';
      engineLogoPreview.setAttribute('data-i18n-aria', labelKey);
      engineLogoPreview.setAttribute('aria-label', currentDict()[labelKey]);
    }
  }

  // 打开搜索引擎编辑弹窗
  // engineId 为 null 时新建，否则编辑对应自定义引擎
  function openCustomEngineModal(engineId) {
    editingEngineId = engineId || null;
    const sourceList = getEngineList();
    const eng = editingEngineId ? getEngineById(editingEngineId, sourceList) : null;
    const dict = currentDict();
    if (customEngineModal) {
      const header = customEngineModal.querySelector('.modal-header');
      if (header) header.textContent = editingEngineId
        ? (dict.editCustomEngine || '编辑搜索引擎')
        : (dict.addSearchEngine || '添加搜索引擎');
    }
    if (inputEngineName) inputEngineName.value = eng ? decodeInput(eng.name || '') : '';
    if (inputEngineUrl) inputEngineUrl.value = eng ? (eng.url || '') : '';
    tempEngineLogo = eng ? (eng.logo || '') : '';
    updateEngineLogoPreview();
    containerEngineName?.classList.remove('error');
    containerEngineUrl?.classList.remove('error');
    tipEngineName?.classList.remove('active');
    tipEngineUrl?.classList.remove('active');
    // 仅非当前引擎的已存在自定义引擎允许删除
    const isCurrentEngine = Boolean(eng && getCurrentEngine(sourceList)?.id === eng.id);
    if (btnEngineDelete) btnEngineDelete.style.display = (eng && !isCurrentEngine) ? '' : 'none';
    hideContextMenu(engineLogoMenu);
    customEngineModal?.classList.add('active');
    setTimeout(() => inputEngineName?.focus(), 50);
  }

  // 关闭搜索引擎编辑弹窗
  function closeCustomEngineModal() {
    hideContextMenu(engineLogoMenu);
    customEngineModal?.classList.remove('active');
    editingEngineId = null;
    if (modalEditEngines?.classList.contains('active')) {
      btnAddEngine?.focus({ preventScroll: true });
    }
  }

  btnEngineCancel?.addEventListener('click', closeCustomEngineModal);

  // 删除正在编辑的自定义引擎：当前引擎禁止删除
  btnEngineDelete?.addEventListener('click', () => {
    if (!editingEngineId) return;
    const list = getEngineList();
    if (getCurrentEngine(list)?.id === editingEngineId) return;
    const next = list.filter(e => e.id !== editingEngineId);
    saveEngineList(next);
    renderEngineList();
    renderSearchEngineSelect();
    applyCurrentEngine();
    closeCustomEngineModal();
  });
  // ===== 自定义标题图片：点击窗格选择/替换图片 =====
  engineLogoPreview?.addEventListener('click', () => {
    inputEngineLogoFile?.click();
  });
  engineLogoPreview?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      inputEngineLogoFile?.click();
    }
  });
  engineLogoPreview?.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    e.stopPropagation();
    showContextMenu(engineLogoMenu, e.clientX, e.clientY);
  });
  engineLogoMenu?.addEventListener('click', (e) => {
    const btn = e.target instanceof Element ? e.target.closest('.context-menu-item') : null;
    if (!btn) return;
    hideContextMenu(engineLogoMenu);
    if (btn.dataset.action === 'change') {
      inputEngineLogoFile?.click();
    } else if (btn.dataset.action === 'remove') {
      tempEngineLogo = '';
      updateEngineLogoPreview();
    }
  });
  document.addEventListener('click', (e) => {
    if (!engineLogoMenu?.classList.contains('active')) return;
    if (e.target instanceof Element && e.target.closest('#engine-logo-menu')) return;
    hideContextMenu(engineLogoMenu);
  });

  inputEngineLogoFile?.addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      inputEngineLogoFile.value = '';
      return;
    }
    try {
      const dataUrl = await compressLogoImage(file, { maxWidth: 600 });
      tempEngineLogo = dataUrl;
      updateEngineLogoPreview();
    } catch (err) {
      console.error('标题图片处理失败:', err);
    }
    inputEngineLogoFile.value = '';
  });

  customEngineForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    let name = sanitizeInput(inputEngineName.value.trim());
    // URL 原样保存，使用时经 encodeURIComponent 拼接
    let url = inputEngineUrl.value.trim();
    let hasError = false;

    containerEngineName?.classList.remove('error');
    containerEngineUrl?.classList.remove('error');
    tipEngineName?.classList.remove('active');
    tipEngineUrl?.classList.remove('active');

    if (!name) {
      containerEngineName?.classList.add('error');
      tipEngineName?.classList.add('active');
      inputEngineName?.focus();
      hasError = true;
    }

    if (!url) {
      containerEngineUrl?.classList.add('error');
      tipEngineUrl?.classList.add('active');
      if (!hasError) inputEngineUrl?.focus();
      hasError = true;
    } else {
      // 省略协议时补上 http://（与快速链接同一套规则）：
      // 否则 location.href 会把它当相对地址，跳到扩展自己的路径下
      if (!/^[a-z][a-z0-9+.-]*:/i.test(url)) {
        url = 'http://' + url;
      }
      if (!url.includes('%s')) {
        // 必须含 %s 作为搜索词占位符；不限制协议
        containerEngineUrl?.classList.add('error');
        tipEngineUrl?.classList.add('active');
        if (!hasError) inputEngineUrl?.focus();
        hasError = true;
      }
    }

    if (hasError) return;

    const list = getEngineList();
    if (editingEngineId) {
      // 编辑已有自定义引擎：原位置更新
      const idx = list.findIndex(e => e.id === editingEngineId);
      if (idx >= 0) {
        list[idx] = { ...list[idx], name, url, logo: tempEngineLogo || '' };
      }
    } else {
      // 新建：追加到列表末尾
      const id = 'custom_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
      list.push({ id, name, url, home: '', logo: tempEngineLogo || '', builtin: false });
    }
    saveEngineList(list);
    renderEngineList();
    renderSearchEngineSelect();
    applyCurrentEngine();
    closeCustomEngineModal();
  });

  // B2.快速链接列表管理
  let quicklinksList = Storage.get('ntp_quicklinks_list', []);
  if (!Array.isArray(quicklinksList)) quicklinksList = [];

  //=====快捷方式自适应计算--开始=====

  // 单个快捷方式项的宽度
  const QUICKLINK_ITEM_WIDTH = 104;
  // 项与项之间的间距
  const QUICKLINK_GAP = 18;
  // 页面左右各保留的安全边距
  const QUICKLINK_SIDE_MARGIN = 16;
  // 单行模式：每行最多显示的项数，超出的项与"添加"按钮都不再渲染
  const QUICKLINK_MAX_COLUMNS_ONE_ROW = 15;
  // 多行模式：每行显示的项数，行数不限（窗口过窄时按实际可用列数收缩）
  const QUICKLINK_MAX_COLUMNS_MULTI_ROW = 9;

  // 当前生效的列数；仅当它发生变化时才需要重建 DOM
  let quicklinksColumns = 0;
  let quicklinksLastRenderKey = '';

  // 由列数反推容器内容宽度：n*80 + (n-1)*16
  function quicklinksWidthForColumns(cols) {
    return cols * QUICKLINK_ITEM_WIDTH + Math.max(0, cols - 1) * QUICKLINK_GAP;
  }

  // 当前视口宽度下，单行最多能放多少项
  // 只读视口宽度、不读取布局，避免 resize 期间反复强制重排
  function quicklinksAvailableColumns() {
    if (!quicklinksElem) return 0;
    // 视口再宽也不会超过单行模式的上限；多行模式的每行项数更少，取两者较大值即可
    const maxColumns = Math.max(QUICKLINK_MAX_COLUMNS_ONE_ROW, QUICKLINK_MAX_COLUMNS_MULTI_ROW);
    // 可用宽度受「视口 - 两侧安全边距」与「每行项数上限」共同约束
    const availableWidth = Math.min(
      document.documentElement.clientWidth - QUICKLINK_SIDE_MARGIN * 2,
      quicklinksWidthForColumns(maxColumns)
    );
    // 反推列数：cols*80 + (cols-1)*16 <= availableWidth
    return Math.max(1, Math.min(
      maxColumns,
      Math.floor((availableWidth + QUICKLINK_GAP) / (QUICKLINK_ITEM_WIDTH + QUICKLINK_GAP))
    ));
  }

  // 当前设置下每行允许的列数
  // 单行模式：最多 10 列；多行模式：每行 9 列（窄窗口按实际可用列数收缩）
  function quicklinksColumnsPerRow(rowsValue) {
    const available = quicklinksAvailableColumns();
    if (rowsValue === '2') return Math.min(available, QUICKLINK_MAX_COLUMNS_MULTI_ROW);
    return Math.min(available, QUICKLINK_MAX_COLUMNS_ONE_ROW);
  }

  //=====快捷方式自适应计算--结束=====

  
  // 创建快速链接项（图标 + 标题 + 编辑按钮 + 拖拽事件）
  function createQuicklinkNode(item) {
    const linkElem = document.createElement('a');
    linkElem.href = item.url;
    linkElem.className = 'quicklink-item';
    linkElem.setAttribute('data-id', item.id);

    const rawTitle = decodeInput(item.title || '');
    const safeTitle = sanitizeInput(rawTitle);
    const initialChar = (Array.from(rawTitle.trim())[0] || 'W').toUpperCase();
    // 图标模式：auto = 解析站点图标（失败回退首字符）；text = 首字符；preset = 内置预置图标
    const faviconUrl = (item.iconMode === 'text' || item.iconMode === 'preset') ? '' : getFaviconUrl(item.url);
    const presetStyle = item.iconPresetStyle === 'regular' ? 'regular' : 'filled';
    const presetBody = item.iconMode === 'preset' ? quicklinkPresetBody(item.iconPreset, presetStyle) : '';
    // 站点图标覆盖只在"自动解析"模式下生效（首字符/预置是用户显式指定的）
    const siteOverride = (item.iconMode || 'auto') === 'auto' ? getSiteIconOverride(item.url) : null;
    // 取自 i18n 字典时是原文，需要转义；回退到 safeTitle 时已经转义过了
    const presetLabel = item.iconMode === 'preset' ? (currentDict()[iconPresetKey(item.iconPreset)] || '') : '';

    let iconContent = '';
    if (presetBody) {
      const label = presetLabel ? sanitizeInput(presetLabel) : safeTitle;
      iconContent = `<svg class="quicklink-preset-icon" viewBox="0 -960 960 960" width="20" height="20" role="img" aria-label="${label}">${presetBody}</svg>`;
    } else if (siteOverride) {
      // 用站点官方标记替代 favicon；fill=currentColor 让它跟随主题强调色
      iconContent = `<svg class="quicklink-site-icon" viewBox="${siteOverride.viewBox}" role="img" aria-label="${safeTitle}">${siteOverride.body}</svg>`;
    } else if (faviconUrl) {
      iconContent = `<img src="${faviconUrl}" alt="${safeTitle}" loading="lazy">`;
    } else {
      iconContent = `<span class="quicklink-initial">${sanitizeInput(initialChar)}</span>`;
    }

    linkElem.innerHTML = `
      <span class="quicklink-glow" aria-hidden="true"></span>
      <div class="quicklink-icon">${iconContent}</div>
      <span class="quicklink-title">${safeTitle}</span>
    `;

    // 站点图标加载失败时回退为首字符
    const quicklinkIconImg = linkElem.querySelector('.quicklink-icon img');
    quicklinkIconImg?.addEventListener('error', () => {
      const initialSpan = document.createElement('span');
      initialSpan.className = 'quicklink-initial';
      initialSpan.textContent = initialChar;
      quicklinkIconImg.replaceWith(initialSpan);
    }, { once: true });

    // 拖拽事件
    linkElem.draggable = true;
    linkElem.addEventListener('dragstart', onDragStart);
    linkElem.addEventListener('dragend', onDragEnd);
    linkElem.addEventListener('dragover', onDragOver);
    linkElem.addEventListener('dragenter', onDragEnter);
    linkElem.addEventListener('drop', onDrop);
    // 触屏：长按呼出菜单；长按后继续拖动则进入排序
    let touchTimer = null;
    let touchStartX = 0;
    let touchStartY = 0;
    let touchLongPress = false;
    let touchDragging = false;
    const LONG_PRESS_MS = 500;      // 长按判定时长
    const MOVE_THRESHOLD = 10;      // 超过该位移视为移动，取消长按判定

    linkElem.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1) return;
      const t = e.touches[0];
      touchStartX = t.clientX;
      touchStartY = t.clientY;
      touchLongPress = false;
      touchDragging = false;
      clearTimeout(touchTimer);
      touchTimer = setTimeout(() => {
        touchLongPress = true;
        if (navigator.vibrate) navigator.vibrate(10);
        showQuicklinkMenu(item, touchStartX, touchStartY, false, linkElem);
      }, LONG_PRESS_MS);
    }, { passive: true });

    linkElem.addEventListener('touchmove', (e) => {
      const t = e.touches[0];
      if (!t) return;
      const moved = Math.hypot(t.clientX - touchStartX, t.clientY - touchStartY);

      if (!touchLongPress) {
        // 长按判定前移动，视为滑动而非长按
        if (moved > MOVE_THRESHOLD) clearTimeout(touchTimer);
        return;
      }
      if (!touchDragging && moved > MOVE_THRESHOLD) {
        // 长按后开始移动：收起菜单，改判为排序
        touchDragging = true;
        hideQuicklinkMenu();
        draggedId = item.id;
        linkElem.classList.add('dragging');
      }
      if (!touchDragging) return;
      e.preventDefault();
      const hit = document.elementFromPoint(t.clientX, t.clientY);
      const target = hit && hit.closest ? hit.closest('.quicklink-item') : null;
      if (target && target.dataset.id && target.dataset.id !== item.id) {
        previewDropPosition(target, t.clientX);
      }
    }, { passive: false });

    const endTouch = () => {
      clearTimeout(touchTimer);
      if (touchDragging) {
        commitDropOrder();
      }
      linkElem.classList.remove('dragging');
      draggedId = null;
      previewDropKey = null;
      touchLongPress = false;
      touchDragging = false;
    };
    linkElem.addEventListener('touchend', endTouch, { passive: true });
    linkElem.addEventListener('touchcancel', endTouch, { passive: true });

    return linkElem;
  }

  // 创建"添加"按钮项（withLabel 为 true 时显示文字胶囊，否则显示纯加号圆形）
  function createQuicklinkAddNode(withLabel = false) {
    const labelText = (window._i18nDict && window._i18nDict.addQuicklink) || '添加快速链接';
    const addElem = document.createElement('div');
    addElem.className = withLabel
      ? 'quicklink-item quicklink-add-btn quicklink-add-btn-labeled'
      : 'quicklink-item quicklink-add-btn';
    addElem.setAttribute('role', 'button');
    addElem.setAttribute('data-i18n-aria', 'addQuicklink');
    addElem.setAttribute('aria-label', labelText);
    addElem.tabIndex = 0;
    addElem.innerHTML = `
      <div class="quicklink-icon quicklink-add-icon">
        <svg width="18" height="18" viewBox="0 -960 960 960" xmlns="http://www.w3.org/2000/svg" fill="currentColor" aria-hidden="true">
          <path d="M440-440H240q-17 0-28.5-11.5T200-480q0-17 11.5-28.5T240-520h200v-200q0-17 11.5-28.5T480-760q17 0 28.5 11.5T520-720v200h200q17 0 28.5 11.5T760-480q0 17-11.5 28.5T720-440H520v200q0 17-11.5 28.5T480-200q-17 0-28.5-11.5T440-240v-200Z"/>
        </svg>
      </div>
      ${withLabel ? `<span class="quicklink-title" data-i18n="addQuicklink">${labelText}</span>` : ''}
    `;
    addElem.addEventListener('click', () => openAddModal());
    addElem.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openAddModal();
      }
    });
    return addElem;
  }

  let activeQuicklinkId = null;

  // 快速链接组采用 roving tabindex：仅保留一个链接为 tabindex=0，其余为 -1；添加按钮独立保持 tabindex=0
  function syncQuicklinksTabIndex(targetEl) {
    if (!quicklinksElem) return;
    const links = Array.from(quicklinksElem.querySelectorAll('.quicklink-item:not(.quicklink-add-btn)'));
    if (!links.length) {
      activeQuicklinkId = null;
      return;
    }
    const chosen = (targetEl && links.includes(targetEl))
      ? targetEl
      : (links.find(el => el.dataset.id === activeQuicklinkId) || links[0]);
    activeQuicklinkId = chosen.dataset.id || null;
    links.forEach(el => { el.tabIndex = el === chosen ? 0 : -1; });
  }

  // 同步"添加"按钮的无障碍标签与空状态文案；语言切换时无需重建列表
  function syncQuicklinksLanguage() {
    if (!quicklinksElem) return;
    const addBtn = quicklinksElem.querySelector('.quicklink-add-btn');
    if (addBtn) {
      const dict = window._i18nDict
        || i18nData[getResolvedLanguageCode(localStorage.getItem(LANG_KEY) || 'auto')]
        || i18nData['zh-CN'];
      if (dict && dict.addQuicklink !== undefined) {
        addBtn.setAttribute('aria-label', dict.addQuicklink);
        const label = addBtn.querySelector('.quicklink-title');
        if (label) label.textContent = dict.addQuicklink;
      }
    }
    syncOverflowScroll(quicklinksElem);
  }

  // 渲染快速链接列表
  // 仅在「列数 / 行数设置 / 数据」变化时重建 DOM，窗口缩放不会引发无谓的重排

  let quicklinkRefitQueued = false;
  let quicklinkRefitAttempts = 0;
  // 布局就绪后校验一次分组：溢出则重测，最多补两次避免反复重建
  function scheduleQuicklinkRefit() {
    if (quicklinkRefitQueued || quicklinkRefitAttempts >= 2) return;
    quicklinkRefitQueued = true;
    requestAnimationFrame(() => {
      quicklinkRefitQueued = false;
      if (!quicklinksElem) return;
      const rows = Array.from(quicklinksElem.querySelectorAll('.quicklink-row'));
      const overflow = rows.some(row => row.scrollWidth > row.clientWidth + 2);
      if (overflow) {
        quicklinkRefitAttempts += 1;
        renderQuicklinks(true);
      } else {
        quicklinkRefitAttempts = 0;
      }
    });
  }

  function renderQuicklinks(force) {
    if (!quicklinksElem) return;

    const rows = quicklinksElem.getAttribute('rows') || '0';
    const perRow = quicklinksColumnsPerRow(rows);
    quicklinksColumns = perRow;

    // 关闭快速链接：清空内容并退出
    if (rows === '0') {
      quicklinksElem.textContent = '';
      quicklinksElem.style.removeProperty('--quicklinks-content-width');
      quicklinksLastRenderKey = 'off';
      return;
    }

    // 单行模式：最多渲染 perRow 项（超出部分与"添加"按钮都不渲染）
    // 多行模式：不限项数，全部渲染，由 CSS 换行成多行
    const multiRow = rows === '2';
    const maxItems = multiRow ? Infinity : perRow;
    const shownLinks = quicklinksList.slice(0, maxItems);
    // "添加"按钮显示条件：设置里开启 + 单行模式尚未排满（多行模式不限项数，只看开关）
    const hasAddButton = showAddButton && quicklinksList.length < maxItems;
    // 容器内容宽度：多行模式固定为 perRow 列，保证每行排满 perRow 项后才换行（行数不限）；
    // 单行模式按实际渲染项数收缩，左右不留空档
    const widthColumns = multiRow
      ? perRow
      : (shownLinks.length === 0 && hasAddButton)
        ? Math.min(perRow, 3)
        : Math.min(perRow, Math.max(1, shownLinks.length + (hasAddButton ? 1 : 0)));
    const contentWidth = quicklinksWidthForColumns(widthColumns);
    // 缓存键必须带上标题与网址：只改名称时项数与 id 都没变，
    // 否则这里会被判成"无需重建"，界面要刷新才更新
    const renderKey = [rows, perRow, document.body.getAttribute('data-quicklink-position') || '', showAddButton ? '1' : '0', quicklinksList.length,
      quicklinksList.map(i => i.id + '~' + i.title + '~' + i.url + '~' + (i.iconMode || 'auto') + '~' + (i.iconPreset || '') + '~' + (i.iconPresetStyle || '')).join(';')].join('|');
    const widthChanged = quicklinksElem.style.getPropertyValue('--quicklinks-content-width') !== contentWidth + 'px';

    if (!force && renderKey === quicklinksLastRenderKey && !widthChanged) return;
    quicklinksLastRenderKey = renderKey;
    quicklinksElem.style.setProperty('--quicklinks-content-width', contentWidth + 'px');
    quicklinksElem.style.setProperty('--quicklink-cols', String(perRow));
    quicklinksElem.style.setProperty('--quicklink-item-width', QUICKLINK_ITEM_WIDTH + 'px');

    // 整体重建：链接项在前，"添加"按钮在末尾（无快捷链接时展示带文字胶囊）
    const allNodes = [];
    shownLinks.forEach(item => { allNodes.push(createQuicklinkNode(item)); });
    if (hasAddButton) allNodes.push(createQuicklinkAddNode(shownLinks.length === 0));

    const isBottomMulti = multiRow && document.body.getAttribute('data-quicklink-position') === 'bottom';

    quicklinksElem.textContent = '';
    if (isBottomMulti && allNodes.length) {
      // 先切到行排布再平铺插入：纵向布局下每项独占一行，量出的宽度不可用
      quicklinksElem.classList.add('quicklink-measuring');
      allNodes.forEach(node => quicklinksElem.appendChild(node));
      const rowLimit = quicklinksElem.clientWidth;
      const gap = QUICKLINK_GAP;
      const widths = allNodes.map(node => node.offsetWidth);
      quicklinksElem.classList.remove('quicklink-measuring');

      if (rowLimit > 0) {
        // 从最后一项往前贪心收行：每行尽量排满，剩余的自然留在最上面
        const rows = [];
        let cursor = allNodes.length - 1;
        while (cursor >= 0) {
          const rowNodes = [];
          let rowWidth = 0;
          while (cursor >= 0) {
            const addWidth = widths[cursor] + (rowNodes.length ? gap : 0);
            if (rowNodes.length && rowWidth + addWidth > rowLimit) break;
            rowNodes.unshift(allNodes[cursor]);
            rowWidth += addWidth;
            cursor -= 1;
          }
          rows.unshift(rowNodes);
        }

        // 按行重新挂载
        quicklinksElem.textContent = '';
        rows.forEach(rowNodes => {
          const rowEl = document.createElement('div');
          rowEl.className = 'quicklink-row';
          rowNodes.forEach(node => rowEl.appendChild(node));
          quicklinksElem.appendChild(rowEl);
        });
      }
    } else {
      allNodes.forEach(node => quicklinksElem.appendChild(node));
    }

    syncQuicklinksLanguage();
    syncOverflowScroll(quicklinksElem);
    syncQuicklinksTabIndex();

    // 布局尚未就绪时分组可能偏空，下一帧校验一次并在溢出时重测
    if (isBottomMulti) scheduleQuicklinkRefit();

  }

  // 字体加载完成后重新分组：首次渲染时字体可能尚未就绪，量出的项宽偏小
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      syncOverflowScroll();
      if (!quicklinksElem || quicklinksElem.getAttribute('rows') !== '2') return;
      if (document.body.getAttribute('data-quicklink-position') !== 'bottom') return;
      renderQuicklinks(true);
    });
  }

  // 窗口尺寸变化：合并到下一帧处理，并且只在列数真正变化时才重建 DOM
  let quicklinksResizeQueued = false;
  window.addEventListener('resize', () => {
    if (quicklinksResizeQueued) return;
    quicklinksResizeQueued = true;
    requestAnimationFrame(() => {
      quicklinksResizeQueued = false;
      syncOverflowScroll();
      if (!quicklinksElem) return;
      const rows = quicklinksElem.getAttribute('rows');
      if (rows === '0') return;
      const isBottomMulti = rows === '2'
        && document.body.getAttribute('data-quicklink-position') === 'bottom';
      if (isBottomMulti) {
        // 行分组依赖容器实际宽度，窗口变化后必须强制重建
        renderQuicklinks(true);
      } else if (quicklinksColumnsPerRow(rows) !== quicklinksColumns) {
        renderQuicklinks();
      }
    });

  });

  // ========== 拖拽事件处理函数 ==========
function onDragStart(e) {
  const item = e.currentTarget;
  const id = item.dataset.id;
  if (!id) {
    e.preventDefault();
    return;
  }
  draggedId = id;
  e.dataTransfer.effectAllowed = 'move';
  // 部分浏览器（Firefox）必须在 dragstart 里写入数据才会真正开始拖拽
  try { e.dataTransfer.setData('text/plain', id); } catch (err) { /* 个别环境禁止写入，忽略 */ }
  // 给被拖拽元素添加样式
  item.classList.add('dragging');
}

function onDragEnd(e) {
  const item = e.currentTarget;
  item.classList.remove('dragging');
  draggedId = null;
  previewDropKey = null;
}

// 按鼠标落在目标项的左半/右半，决定"插到前面"还是"插到后面"
// 拖动中把被拖拽项实时插到目标位置，形成半透明预览
function previewDropPosition(target, clientX) {
  const rect = target.getBoundingClientRect();
  const after = clientX > rect.left + rect.width / 2;
  const draggedEl = document.querySelector('.quicklink-item.dragging');
  if (!draggedEl || draggedEl === target) return false;

  const key = target.dataset.id + (after ? ':after' : ':before');
  if (key === previewDropKey) return false;
  previewDropKey = key;

  // 记录移动前的布局，供 FLIP 动画计算位移
  const moving = Array.from(quicklinksElem.querySelectorAll('.quicklink-item'));
  const beforeRects = new Map();
  moving.forEach(el => beforeRects.set(el, el.getBoundingClientRect()));

  if (after) {
    target.after(draggedEl);
  } else {
    target.before(draggedEl);
  }

  // FLIP：其余项从旧位置滑到新位置，形成让位动画
  moving.forEach(el => {
    if (el === draggedEl) return;
    const first = beforeRects.get(el);
    const last = el.getBoundingClientRect();
    const dx = first.left - last.left;
    const dy = first.top - last.top;
    if (!dx && !dy) return;
    el.animate(
      [
        { transform: 'translate(' + dx + 'px, ' + dy + 'px)' },
        { transform: 'translate(0, 0)' }
      ],
      { duration: 160, easing: 'ease-out' }
    );
  });
  return true;
}

// 松手时按 DOM 当前顺序回写数组，完成排序（保留单行模式未渲染的超出项）
function commitDropOrder() {
  if (!quicklinksElem) return;
  const ids = Array.from(quicklinksElem.querySelectorAll('.quicklink-item[data-id]'))
    .map(el => el.dataset.id);
  if (!ids.length) return;
  const byId = new Map(quicklinksList.map(item => [item.id, item]));
  const reorderedShown = ids.map(id => byId.get(id)).filter(Boolean);
  if (reorderedShown.length !== ids.length) return;
  const renderedSet = new Set(ids);
  const hiddenRest = quicklinksList.filter(item => !renderedSet.has(item.id));
  quicklinksList = reorderedShown.concat(hiddenRest);
  Storage.set('ntp_quicklinks_list', quicklinksList);
  renderQuicklinks(true);
}

function onDragOver(e) {
  e.preventDefault();
  e.dataTransfer.dropEffect = 'move';
  // dragenter 只在进入时触发一次，鼠标在同一项内左右移动要靠 dragover 持续更新
  const target = e.currentTarget;
  const targetId = target.dataset.id;
  if (targetId && targetId !== draggedId) {
    previewDropPosition(target, e.clientX);
  }
}

function onDragEnter(e) {
  e.preventDefault();
  const target = e.currentTarget;
  const targetId = target.dataset.id;
  // 只有快速链接（有 data-id）且不是被拖拽自身时，才显示落点
  if (targetId && targetId !== draggedId) {
    previewDropPosition(target, e.clientX);
  }
}

function onDrop(e) {
  e.preventDefault();
  commitDropOrder();
}
// ========== 拖拽事件处理函数结束 ==========

  // ===== 拖入链接保存为快速链接 =====
  const toastOverlay = document.getElementById('toast-overlay');
  const dropLinkOverlay = document.getElementById('drop-link-overlay');
  const activeToastEntries = [];
  let isInternalDrag = false;
  const TOAST_EXIT_MS = 190;
  const TOAST_MAX_COUNT = 5;
  const TOAST_DEFAULT_TIMEOUT = 2000;
  const QUICKLINK_UNDO_TIMEOUT = 4000;
  const QUICKLINK_UNDO_RESUME_DELAY = 1500;

  const TOAST_ICONS = {
    add: {
      viewBox: '0 -960 960 960',
      path: 'M440-440H240q-17 0-28.5-11.5T200-480q0-17 11.5-28.5T240-520h200v-200q0-17 11.5-28.5T480-760q17 0 28.5 11.5T520-720v200h200q17 0 28.5 11.5T760-480q0 17-11.5 28.5T720-440H520v200q0 17-11.5 28.5T480-200q-17 0-28.5-11.5T440-240v-200Z'
    },
    check: {
      viewBox: '0 -960 960 960',
      path: 'm382-354 339-339q12-12 28-12t28 12q12 12 12 28.5T777-636L410-268q-12 12-28 12t-28-12L182-440q-12-12-11.5-28.5T183-497q12-12 28.5-12t28.5 12l142 143Z'
    },
    copy: {
      viewBox: '0 -960 960 960',
      path: 'M360-240q-33 0-56.5-23.5T280-320v-480q0-33 23.5-56.5T360-880h360q33 0 56.5 23.5T800-800v480q0 33-23.5 56.5T720-240H360Zm0-80h360v-480H360v480ZM200-80q-33 0-56.5-23.5T120-160v-520q0-17 11.5-28.5T160-720q17 0 28.5 11.5T200-680v520h400q17 0 28.5 11.5T640-120q0 17-11.5 28.5T600-80H200Zm160-240v-480 480Z'
    },
    delete: {
      viewBox: '0 -960 960 960',
      path: 'M280-120q-33 0-56.5-23.5T200-200v-520q-17 0-28.5-11.5T160-760q0-17 11.5-28.5T200-800h160q0-17 11.5-28.5T400-840h160q17 0 28.5 11.5T600-800h160q17 0 28.5 11.5T800-760q0 17-11.5 28.5T760-720v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM400-280q17 0 28.5-11.5T440-320v-280q0-17-11.5-28.5T400-640q-17 0-28.5 11.5T360-600v280q0 17 11.5 28.5T400-280Zm160 0q17 0 28.5-11.5T600-320v-280q0-17-11.5-28.5T560-640q-17 0-28.5 11.5T520-600v280q0 17 11.5 28.5T560-280ZM280-720v520-520Z'
    },
    info: {
      viewBox: '0 -960 960 960',
      path: 'M508.5-291.5Q520-303 520-320t-11.5-28.5Q497-360 480-360t-28.5 11.5Q440-337 440-320t11.5 28.5Q463-280 480-280t28.5-11.5Zm0-160Q520-463 520-480v-160q0-17-11.5-28.5T480-680q-17 0-28.5 11.5T440-640v160q0 17 11.5 28.5T480-440q17 0 28.5-11.5ZM480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z'
    }
  };

  function buildToastCard(messageText, iconKind) {
    const icon = TOAST_ICONS[iconKind] || TOAST_ICONS.add;
    const card = document.createElement('div');
    card.className = 'toast-card';
    card.setAttribute('role', 'status');

    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'toast-icon');
    svg.setAttribute('viewBox', icon.viewBox);
    svg.setAttribute('fill', 'currentColor');
    svg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', icon.path);
    svg.appendChild(path);

    const textWrap = document.createElement('div');
    textWrap.className = 'toast-text';
    const title = document.createElement('span');
    title.className = 'toast-title';
    title.textContent = messageText;
    textWrap.appendChild(title);

    card.appendChild(svg);
    card.appendChild(textWrap);
    return { card, title };
  }

  // FLIP 位移过渡：新增或移除卡片时让其余卡片平滑移动到目标位置
  function reflowToasts(mutateFn) {
    if (!toastOverlay) {
      mutateFn();
      return;
    }
    const existing = Array.from(toastOverlay.querySelectorAll('.toast-card'));
    const firstTops = new Map(existing.map(el => [el, el.getBoundingClientRect().top]));
    mutateFn();
    const connected = existing.filter(el => el.isConnected);
    if (!connected.length) return;
    for (const el of connected) {
      el.style.transition = 'none';
      el.style.transform = 'translateY(0)';
    }
    void toastOverlay.offsetHeight;
    const moved = [];
    for (const el of connected) {
      const deltaY = firstTops.get(el) - el.getBoundingClientRect().top;
      if (Math.abs(deltaY) > 0.5) {
        el.style.transform = `translateY(${deltaY}px)`;
        moved.push(el);
      } else {
        el.style.transition = '';
        el.style.transform = '';
      }
    }
    if (!moved.length) return;
    void toastOverlay.offsetHeight;
    for (const el of moved) {
      el.style.transition = '';
      el.style.transform = '';
    }
  }

  function removeToastEntryNode(entry) {
    clearTimeout(entry.removeTimer);
    entry.removeTimer = 0;
    if (entry.el.isConnected) {
      reflowToasts(() => entry.el.remove());
    }
  }

  function dismissToastEntry(entry, { immediate = false } = {}) {
    if (!entry || entry.removed) return;
    clearTimeout(entry.timer);
    entry.timer = 0;
    entry.paused = false;
    entry.pinned = false;
    entry.expired = false;
    entry.undo = null;
    const idx = activeToastEntries.indexOf(entry);
    if (idx !== -1) activeToastEntries.splice(idx, 1);

    entry.removed = true;
    entry.el.classList.add('is-exiting');
    if (immediate) {
      removeToastEntryNode(entry);
      return;
    }
    entry.removeTimer = setTimeout(() => removeToastEntryNode(entry), TOAST_EXIT_MS);
  }

  function hideQuicklinkDropHint({ immediate = false } = {}) {
    if (!dropLinkOverlay || !dropLinkOverlay.classList.contains('active')) return;
    if (immediate) {
      dropLinkOverlay.classList.add('no-transition');
      dropLinkOverlay.classList.remove('active');
      void dropLinkOverlay.offsetHeight;
      dropLinkOverlay.classList.remove('no-transition');
      return;
    }
    dropLinkOverlay.classList.remove('active');
  }

  function scheduleToastExpiry(entry, duration) {
    clearTimeout(entry.timer);
    entry.timer = 0;
    if (duration <= 0) return;
    entry.timer = setTimeout(() => {
      entry.timer = 0;
      if (entry.removed) return;
      entry.expired = true;
      if (!entry.pinned) dismissToastEntry(entry);
    }, duration);
  }

  function pinToastEntry(entry) {
    if (!entry || entry.removed || entry.pinned) return;
    entry.pinned = true;
  }

  document.addEventListener('pointerdown', (e) => {
    const target = e.target;
    for (const entry of activeToastEntries.slice()) {
      if (entry.pinned && entry.expired && !entry.el.contains(target)) {
        dismissToastEntry(entry);
      }
    }
  }, true);

  function openToast(messageKey, iconKind, duration, { textOverride = null } = {}) {
    if (!toastOverlay) return null;
    const messageText = textOverride !== null ? textOverride : (currentDict()[messageKey] || '');
    const { card, title } = buildToastCard(messageText, iconKind);
    const entry = {
      el: card,
      title,
      timer: 0,
      removeTimer: 0,
      paused: false,
      pinned: false,
      expired: false,
      removed: false,
      undo: null
    };

    card.addEventListener('click', (e) => {
      if (entry.removed) return;
      if (e.target instanceof Element && e.target.closest('.toast-action')) return;
      pinToastEntry(entry);
    });

    while (activeToastEntries.length >= TOAST_MAX_COUNT) {
      dismissToastEntry(activeToastEntries[activeToastEntries.length - 1]);
    }

    activeToastEntries.unshift(entry);
    reflowToasts(() => {
      toastOverlay.prepend(card);
    });
    void card.offsetHeight;
    card.classList.add('is-visible');

    scheduleToastExpiry(entry, duration);
    return entry;
  }

  // 拖入过程中显示全屏遮罩提示，链接地址在松开后读取
  function showQuicklinkDropHint() {
    if (!dropLinkOverlay || dropLinkOverlay.classList.contains('active')) return;
    dropLinkOverlay.classList.add('active');
  }

  function showToast(messageKey, iconKind = 'add') {
    openToast(messageKey, iconKind, TOAST_DEFAULT_TIMEOUT);
  }

  function undoDeletedQuicklink(entry) {
    if (!entry || !entry.undo) return;
    const { item, index } = entry.undo;
    dismissToastEntry(entry, { immediate: true });
    if (!quicklinksList.some(x => x.id === item.id)) {
      const at = Math.max(0, Math.min(index, quicklinksList.length));
      quicklinksList.splice(at, 0, item);
      Storage.set('ntp_quicklinks_list', quicklinksList);
      renderQuicklinks();
    }
  }

  function formatToastQuicklinkName(item) {
    const raw = decodeInput(item && item.title ? item.title : '').trim();
    if (!raw) return '';
    const chars = Array.from(raw);
    return chars.length > 25 ? `${chars.slice(0, 25).join('')}…` : raw;
  }

  // 删除后的提示在限定时间内可通过右侧文字按钮撤销
  function showQuicklinkUndoDeleteToast(item, index) {
    const name = formatToastQuicklinkName(item);
    const template = currentDict().quicklinkDeletedNamed;
    const textOverride = (name && template) ? template.replace('{name}', () => name) : null;
    const entry = openToast('quicklinkDeleted', 'delete', QUICKLINK_UNDO_TIMEOUT, { textOverride });
    if (!entry) return;
    const card = entry.el;
    entry.undo = { item, index };
    card.classList.add('undoable');

    const undoLabel = currentDict().clickToUndo || '撤销';
    const actionBtn = document.createElement('button');
    actionBtn.type = 'button';
    actionBtn.className = 'toast-action';
    actionBtn.textContent = undoLabel;
    actionBtn.setAttribute('aria-label', `${entry.title.textContent}，${undoLabel}`);
    card.appendChild(actionBtn);

    const pauseTimer = () => {
      if (entry.removed || !entry.undo || entry.paused || entry.expired) return;
      entry.paused = true;
      clearTimeout(entry.timer);
      entry.timer = 0;
    };

    const resumeTimer = () => {
      if (entry.removed || !entry.undo || !entry.paused || entry.expired) return;
      if (card.matches(':hover') || card.contains(document.activeElement)) return;
      entry.paused = false;
      scheduleToastExpiry(entry, QUICKLINK_UNDO_RESUME_DELAY);
    };

    card.addEventListener('mouseenter', pauseTimer);
    card.addEventListener('mouseleave', resumeTimer);
    card.addEventListener('focusin', pauseTimer);
    card.addEventListener('focusout', resumeTimer);
    actionBtn.addEventListener('click', () => undoDeletedQuicklink(entry));
  }

  // 仅接管外部拖入的链接，排除页内拖拽与模态弹窗
  function isExternalLinkDrag(e) {
    if (draggedId || isInternalDrag) return false;
    if (document.querySelector('.modal-overlay.active')) return false;
    const dt = e.dataTransfer;
    if (!dt) return false;
    const types = Array.from(dt.types || []);
    return types.includes('text/uri-list');
  }

  function readDroppedLinkUrl(dt) {
    if (!dt) return '';
    const firstUrl = (text) => {
      const lines = String(text || '').split(/\r?\n/);
      for (const line of lines) {
        const trimmed = line.trim();
        if (trimmed && !trimmed.startsWith('#')) return trimmed;
      }
      return '';
    };
    let candidate = '';
    try { candidate = firstUrl(dt.getData('text/uri-list')); } catch (err) { /* 忽略 */ }
    if (!candidate) {
      try { candidate = firstUrl(dt.getData('text/plain')); } catch (err) { /* 忽略 */ }
    }
    return candidate.replace(/^<|>$/g, '').trim();
  }

  function isWebLinkUrl(value) {
    try {
      const parsed = new URL(value);
      return parsed.protocol === 'http:' || parsed.protocol === 'https:';
    } catch (err) {
      return false;
    }
  }

  function normalizeLinkUrl(value) {
    try {
      return new URL(value).href;
    } catch (err) {
      return String(value || '').trim();
    }
  }

  // 以链接地址作为名称追加到快速链接列表末尾；同一地址不重复添加
  function saveDroppedQuicklink(url) {
    const normalized = normalizeLinkUrl(url);
    const exists = quicklinksList.some(item => normalizeLinkUrl(item.url) === normalized);
    if (exists) {
      showToast('dropQuicklinkDuplicate', 'info');
      return;
    }
    const newItem = {
      id: Date.now().toString(),
      title: sanitizeInput(url),
      url,
      iconMode: 'auto',
      iconPreset: '',
      iconPresetStyle: ''
    };
    quicklinksList.push(newItem);
    Storage.set('ntp_quicklinks_list', quicklinksList);
    renderQuicklinks();
    showToast('dropQuicklinkSaved', 'check');
  }

  document.addEventListener('dragstart', () => {
    isInternalDrag = true;
  }, true);

  document.addEventListener('dragend', () => {
    isInternalDrag = false;
    hideQuicklinkDropHint();
  }, true);

  window.addEventListener('blur', () => {
    isInternalDrag = false;
    hideQuicklinkDropHint();
  });

  document.addEventListener('dragenter', (e) => {
    if (!isExternalLinkDrag(e)) {
      hideQuicklinkDropHint();
      return;
    }
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer) e.dataTransfer.dropEffect = 'copy';
    showQuicklinkDropHint();
  }, true);

  document.addEventListener('dragover', (e) => {
    if (!isExternalLinkDrag(e)) {
      hideQuicklinkDropHint();
      return;
    }
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer) e.dataTransfer.dropEffect = 'copy';
    showQuicklinkDropHint();
  }, true);

  document.addEventListener('dragleave', (e) => {
    if (!dropLinkOverlay?.classList.contains('active')) return;
    if (!e.relatedTarget ||
        e.clientX <= 0 || e.clientY <= 0 ||
        e.clientX >= window.innerWidth || e.clientY >= window.innerHeight) {
      hideQuicklinkDropHint();
    }
  }, true);

  document.addEventListener('drop', (e) => {
    if (!isExternalLinkDrag(e)) return;
    e.preventDefault();
    e.stopPropagation();
    hideQuicklinkDropHint({ immediate: true });
    const url = readDroppedLinkUrl(e.dataTransfer);
    if (!isWebLinkUrl(url)) {
      showToast('dropQuicklinkUnsupported', 'info');
      return;
    }
    saveDroppedQuicklink(url);
  }, true);

  // B3.自定义校验与 Modal 对话框逻辑
  // 清除表单中所有的错误高亮状态
  function clearErrors() {
    containerName?.classList.remove('error');
    containerUrl?.classList.remove('error');
    tipName?.classList.remove('active');
    tipUrl?.classList.remove('active');
  }

  // 显示名称字段的错误提示
  function showNameError() {
    containerName?.classList.add('error');
    tipName?.classList.add('active');
  }

  // 显示URL字段的错误提示
  function showUrlError() {
    containerUrl?.classList.add('error');
    tipUrl?.classList.add('active');
  }

  inputName?.addEventListener('input', () => {
    containerName?.classList.remove('error');
    tipName?.classList.remove('active');
  });

  inputUrl?.addEventListener('input', () => {
    containerUrl?.classList.remove('error');
    tipUrl?.classList.remove('active');
  });

  // 复制文本到剪贴板：优先 Clipboard API，失败时退回旧的 execCommand 方案
  // （扩展页面是安全上下文，正常走第一条路径）
  async function copyTextToClipboard(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (err) {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.top = '-1000px';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        const done = document.execCommand('copy');
        document.body.removeChild(ta);
        return done;
      } catch (err2) {
        console.warn('复制链接失败:', err2);
        return false;
      }
    }
  }

  // ===== 快速链接的右键菜单：在新标签页打开 / 复制链接 / 编辑 =====
  const quicklinkMenu = document.getElementById('quicklink-menu');
  const backgroundMenu = document.getElementById('background-menu');

  // 通用右键菜单：先定位，下一帧再显示，保证淡入有起点
  function showContextMenu(menuEl, x, y) {
    if (!menuEl) return;
    menuEl.classList.remove('active');
    syncOverflowScroll(menuEl);
    const rect = menuEl.getBoundingClientRect();
    if (x + rect.width > window.innerWidth - 8) x = window.innerWidth - rect.width - 8;
    if (y + rect.height > window.innerHeight - 8) y = window.innerHeight - rect.height - 8;
    menuEl.style.left = Math.max(8, x) + 'px';
    menuEl.style.top = Math.max(8, y) + 'px';
    requestAnimationFrame(() => menuEl.classList.add('active'));
  }

  function hideContextMenu(menuEl) {
    menuEl?.classList.remove('active');
  }
  // 空白处右键：屏蔽浏览器菜单，改为页面自己的菜单
  // 右键与长按都不接管的交互区域
  // 注意：不排除 ntp-quicklinks 容器本身——展望布局下它被拉伸铺满搜索框
  // 以下的整片区域，排除容器会导致该片空白右键无响应；空白处应弹出页面菜单
  const contextMenuExclude = [
    '#header', '#popover-settings',
    '#search-container', '.quicklink-item',
    '.modal-overlay', '.modal-dialog', '.context-menu'
  ].join(',');

  document.addEventListener('contextmenu', (e) => {
    if (e.defaultPrevented) return;                       // 快速链接已自行处理
    const target = e.target instanceof Element ? e.target : null;
    if (!target) return;
    // 输入控件保留浏览器原生菜单
    if (target.closest('input, textarea, select, [contenteditable="true"]')) return;
    // 其余位置一律屏蔽浏览器菜单
    e.preventDefault();
    // 右键外部时收起已展开的面板，与左键点击一致
    if (!target.closest('#popover-settings, #settings')) {
      popoverSettings?.classList.remove('active');
    }
    // 交互区域不弹出页面菜单，只有背景与空白处才弹
    if (target.closest(contextMenuExclude)) return;
    hideQuicklinkMenu();
    syncBackgroundMenuItems();
    showContextMenu(backgroundMenu, e.clientX, e.clientY);
  });

  // 空白处长按：触屏上与右键等价，呼出同一个菜单
  const BACKGROUND_LONG_PRESS = 500;
  const BACKGROUND_MOVE_THRESHOLD = 10;
  let backgroundTouchTimer = 0;
  let backgroundTouchX = 0;
  let backgroundTouchY = 0;

  document.addEventListener('touchstart', (e) => {
    if (e.touches.length !== 1) return;
    const target = e.target instanceof Element ? e.target : null;
    if (!target) return;
    if (target.closest('input, textarea, select, [contenteditable="true"]')) return;
    if (target.closest(contextMenuExclude)) return;
    const t = e.touches[0];
    backgroundTouchX = t.clientX;
    backgroundTouchY = t.clientY;
    clearTimeout(backgroundTouchTimer);
    backgroundTouchTimer = setTimeout(() => {
      if (navigator.vibrate) navigator.vibrate(10);
      hideQuicklinkMenu();
      syncBackgroundMenuItems();
      showContextMenu(backgroundMenu, backgroundTouchX, backgroundTouchY);
    }, BACKGROUND_LONG_PRESS);
  }, { passive: true });

  document.addEventListener('touchmove', (e) => {
    const t = e.touches[0];
    if (!t) return;
    if (Math.hypot(t.clientX - backgroundTouchX, t.clientY - backgroundTouchY) > BACKGROUND_MOVE_THRESHOLD) {
      clearTimeout(backgroundTouchTimer);
    }
  }, { passive: true });

  document.addEventListener('touchend', () => {
    clearTimeout(backgroundTouchTimer);
  }, { passive: true });

  document.addEventListener('touchcancel', () => {
    clearTimeout(backgroundTouchTimer);
  }, { passive: true });

  // 下载项只在背景启用且壁纸来自网络时提供（在线图片或必应每日壁纸）
  function syncBackgroundMenuItems() {
    const wallpaperType = customWallpaperData?.type;
    const wallpaperUrl = customWallpaperData?.url || '';
    const canDownloadWallpaper = !!bgEnabled && (
      wallpaperType === 'bing_daily' ||
      (wallpaperType === 'image' && /^https?:/i.test(wallpaperUrl))
    );
    const item = backgroundMenu?.querySelector('[data-action="download-image"]');
    if (item) item.hidden = !canDownloadWallpaper;
  }

  // 从壁纸地址推断保存文件名；blob/data 地址或取不到名字时用 wallpaper + 扩展名兜底
  function wallpaperFilename(url, mime) {
    let name = '';
    if (/^https?:/i.test(url)) {
      try { name = decodeURIComponent(new URL(url).pathname.split('/').pop() || ''); } catch (e) {}
    }
    const extFromMime = (mime || '').split('/')[1];
    const ext = extFromMime ? '.' + extFromMime.replace(/^jpeg$/i, 'jpg') : '';
    if (!name || !/\.[a-z0-9]{2,5}$/i.test(name)) name = 'wallpaper' + (ext || '.jpg');
    return name;
  }

  // 下载壁纸图像：优先保存当前页缓存的在线壁纸快照；
  // 否则扩展环境用下载接口保存远程图片，网页环境 fetch 转 blob 保存，跨域失败时退回直链
  async function downloadWallpaperImage() {
    const url = customWallpaperData ? customWallpaperData.url : getDefaultWallpaperUrl();
    if (wallpaperSnapshot && wallpaperSnapshot.sourceUrl === url) {
      const mime = wallpaperSnapshot.blob.type || 'image/jpeg';
      const objUrl = URL.createObjectURL(wallpaperSnapshot.blob);
      const a = document.createElement('a');
      a.href = objUrl;
      a.download = wallpaperFilename(url, mime);
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(objUrl), 5000);
      return;
    }
    const isExtensionEnv = typeof chrome !== 'undefined' && Boolean(chrome.runtime && chrome.runtime.id);
    if (isExtensionEnv && chrome.downloads && typeof chrome.downloads.download === 'function') {
      const filename = wallpaperFilename(url, 'image/jpeg');
      try {
        await new Promise((resolve, reject) => {
          chrome.downloads.download({ url, filename }, (id) => {
            const err = chrome.runtime.lastError;
            if (err || id === undefined) reject(new Error(err ? err.message : 'download failed'));
            else resolve(id);
          });
        });
        return;
      } catch (e) {
        console.warn('下载背景图像失败:', e);
      }
    }
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const blob = await res.blob();
      const objUrl = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = objUrl;
      a.download = wallpaperFilename(url, blob.type);
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(objUrl), 5000);
    } catch (e) {
      // 跨域图片无 CORS 时取不到数据，退化为直链下载：
      // 同源可直接触发下载，跨域则由浏览器按自身策略处理
      const a = document.createElement('a');
      a.href = url;
      a.download = wallpaperFilename(url, 'image/jpeg');
      a.rel = 'noopener';
      document.body.appendChild(a);
      a.click();
      a.remove();
    }
  }
  // 背景菜单的动作
  backgroundMenu?.addEventListener('click', (e) => {
    const btn = e.target instanceof Element ? e.target.closest('.context-menu-item') : null;
    if (!btn) return;
    // 阻止冒泡到 document 的点击处理，否则刚打开的面板会被立刻收起
    e.stopPropagation();
    const action = btn.dataset.action;
    hideContextMenu(backgroundMenu);
    if (action === 'edit-background') {
      const wasOpen = !!popoverSettings?.classList.contains('active');
      // 面板未展开时先触发打开，让展开过渡完整播放
      if (!wasOpen) btnSettings?.click();
      const applyBackgroundPage = () => {
        showSettingsPage('bg');
        renderWallpaper();
      };
      // 面板刚展开时延后切页，避免切页的高度处理打断展开动画
      if (wasOpen) applyBackgroundPage();
      else setTimeout(applyBackgroundPage, 120);
    } else if (action === 'add-quicklink') {
      openAddModal();
    } else if (action === 'download-image') {
      downloadWallpaperImage();
    }
  });

  let quicklinkMenuTarget = null;

  function hideQuicklinkMenu() {
    quicklinkMenu?.classList.remove('active');
    // 收起时清掉选中态，下次弹出不会残留高亮
    quicklinkMenu?.querySelectorAll('.context-menu-item').forEach(item => {
      item.classList.remove('selected');
      item.removeAttribute('aria-current');
    });
    // 菜单打开期间触发元素保持高亮，收起时一并撤销
    quicklinkMenu?._sourceEl?.classList.remove('menu-open');
    if (quicklinkMenu) quicklinkMenu._sourceEl = null;
    quicklinkMenuTarget = null;
  }

  // 在指定位置弹出菜单（三个点按钮与右键共用同一套）
  // forAddButton 为真时只显示针对添加按钮的项
  // sourceEl 为触发菜单的元素，菜单展开期间保持它的悬停态
  function showQuicklinkMenu(link, left, top, forAddButton, sourceEl) {
    if (!quicklinkMenu) return;
    // 先撤掉显示状态：菜单已开着时右键别处，也要先消失再重新淡入
    quicklinkMenu.classList.remove('active');
    // 连续右键不同项时先撤掉上一次的高亮
    if (quicklinkMenu._sourceEl && quicklinkMenu._sourceEl !== sourceEl) {
      quicklinkMenu._sourceEl.classList.remove('menu-open');
    }
    quicklinkMenu._sourceEl = sourceEl || null;
    sourceEl?.classList.add('menu-open');
    quicklinkMenuTarget = link;
    quicklinkMenu.querySelectorAll('.context-menu-item').forEach(item => {
      item.hidden = forAddButton ? item.dataset.action !== 'hide-add' : item.dataset.action === 'hide-add';
      item.classList.remove('selected');
      item.removeAttribute('aria-current');
    });
    const rect = quicklinkMenu.getBoundingClientRect();
    if (left + rect.width > window.innerWidth - 8) left = window.innerWidth - rect.width - 8;
    if (top + rect.height > window.innerHeight - 8) top = window.innerHeight - rect.height - 8;
    quicklinkMenu.style.left = Math.max(8, left) + 'px';
    quicklinkMenu.style.top = Math.max(8, top) + 'px';
    requestAnimationFrame(() => {
      quicklinkMenu.classList.add('active');
      syncOverflowScroll(quicklinkMenu);
    });
  }

  quicklinksElem?.addEventListener('contextmenu', (e) => {
    const item = e.target instanceof Element ? e.target.closest('.quicklink-item') : null;
    if (!item) return;
    e.preventDefault();
    if (item.classList.contains('quicklink-add-btn')) {
      showQuicklinkMenu(null, e.clientX, e.clientY, true, item);
      return;
    }
    const link = quicklinksList.find(x => x.id === item.getAttribute('data-id'));
    if (!link) return;
    showQuicklinkMenu(link, e.clientX, e.clientY, false, item);
  });

  quicklinkMenu?.addEventListener('click', (e) => {
    const btn = e.target instanceof Element ? e.target.closest('.context-menu-item') : null;
    if (!btn) return;
    // 点击时先落到该项上（视觉与键盘导航一致），再执行动作并收起
    setQuicklinkMenuItemSelected(btn);
    const link = quicklinkMenuTarget;
    const action = btn.dataset.action;
    hideQuicklinkMenu();
    if (action === 'hide-add') {
      hideQuicklinkAddButton();
      return;
    }
    if (!link) return;
    if (action === 'open') {
      window.open(link.url, '_blank', 'noopener');
    } else if (action === 'copy') {
      copyTextToClipboard(link.url).then(ok => {
        if (ok) showToast('quicklinkCopied', 'copy');
      });
    } else if (action === 'edit') {
      openEditModal(link);            // 与三个点按钮同一个入口
    } else if (action === 'delete') {
      // 与编辑弹窗的删除按钮同一套数据操作：移除后立即持久化并重渲染
      const removedIndex = quicklinksList.findIndex(item => item.id === link.id);
      const removedItem = removedIndex >= 0 ? quicklinksList[removedIndex] : null;
      quicklinksList = quicklinksList.filter(item => item.id !== link.id);
      Storage.set('ntp_quicklinks_list', quicklinksList);
      renderQuicklinks();
      if (removedItem) showQuicklinkUndoDeleteToast(removedItem, removedIndex);
      else showToast('quicklinkDeleted', 'delete');
    }
  });

  // 隐藏添加按钮：等同于关闭设置中的开关，并给出重新开启的入口说明
  const modalAddButtonHidden = document.getElementById('modal-add-button-hidden');
  const btnAddButtonHiddenOk = document.getElementById('btn-add-button-hidden-ok');
  const btnAddButtonHiddenMute = document.getElementById('btn-add-button-hidden-mute');

  // 隐藏添加按钮后的说明弹窗；用户选择"不再提醒"后不再弹出
  const ADD_BUTTON_NOTICE_KEY = 'ntp_add_button_notice_muted';
  function hideQuicklinkAddButton() {
    showAddButton = false;
    Storage.set('ntp_show_add_button', false);
    if (toggleAddButtonSwitch) toggleAddButtonSwitch.checked = false;
    renderQuicklinks(true);
    if (!Storage.get(ADD_BUTTON_NOTICE_KEY, false)) {
      modalAddButtonHidden?.classList.add('active');
    }
  }

  btnAddButtonHiddenOk?.addEventListener('click', () => {
    modalAddButtonHidden?.classList.remove('active');
  });

  btnAddButtonHiddenMute?.addEventListener('click', () => {
    // 记住选择：此后隐藏添加按钮不再弹出说明
    Storage.set(ADD_BUTTON_NOTICE_KEY, true);
    modalAddButtonHidden?.classList.remove('active');
  });

  // 指针按下即收起菜单：捕获阶段执行，不受控件自身 stopPropagation 影响
  document.addEventListener('pointerdown', (e) => {
    if (e.target instanceof Element && e.target.closest('.context-menu')) return;
    hideQuicklinkMenu();
    hideContextMenu(backgroundMenu);
    if (!(e.target instanceof Element && e.target.closest('.engine-item-menu-btn'))) {
      hideEngineActionMenu(false);
    }
  }, true);
  // 选中项按选项菜单的规则：单选、铺满整项、加粗强调色。
  // 菜单内的当前选中项以 aria-current 标记，供样式与键盘导航共用。
  function setQuicklinkMenuItemSelected(item) {
    if (!quicklinkMenu) return;
    quicklinkMenu.querySelectorAll('.context-menu-item').forEach(el => {
      const on = el === item;
      el.classList.toggle('selected', on);
      if (on) el.setAttribute('aria-current', 'true');
      else el.removeAttribute('aria-current');
    });
  }

  // 所有右键菜单统一支持键盘上下键切换与选中聚焦
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    const menu = document.querySelector('.context-menu.active:not(.search-tool-menu)');
    if (!menu) return;
    const items = Array.from(menu.querySelectorAll('.context-menu-item')).filter(el => !el.hidden && !el.disabled);
    if (!items.length) return;
    e.preventDefault();
    const cur = items.indexOf(document.activeElement);
    const step = e.key === 'ArrowDown' ? 1 : -1;
    const next = cur < 0
      ? (step > 0 ? 0 : items.length - 1)
      : (cur + step + items.length) % items.length;
    if (menu === quicklinkMenu) {
      setQuicklinkMenuItemSelected(items[next]);
    }
    items[next].focus({ preventScroll: true });
  });

  // 关闭所有临时浮层（右键菜单 + 预置宫格）
  function hideQuicklinkPopups() {
    hideQuicklinkMenu();
    hideContextMenu(backgroundMenu);
    hideContextMenu(engineLogoMenu);
    hideEngineActionMenu(false);
    hideIconPresetPanel();
  }
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (engineActionMenu?.classList.contains('active')) {
      e.preventDefault();
      e.stopImmediatePropagation();
      hideEngineActionMenu(true);
      return;
    }
    hideQuicklinkPopups();
  });
  window.addEventListener('blur', hideQuicklinkPopups);
  window.addEventListener('resize', hideQuicklinkPopups);

  // ===== 「预置」图标的二级宫格面板 =====
  const iconPresetPanel = document.getElementById('icon-preset-panel');
  let iconPresetHideTimer = 0;

  // 用内置的 35 个图标填充面板（5 列 × 7 行）
  if (iconPresetPanel) {
    // 左：实心（filled）；右：描边（regular）
    [['filled', 'body'], ['regular', 'regular']].forEach(([variant, field]) => {
      const group = document.createElement('div');
      group.className = 'icon-preset-group';
      QUICKLINK_PRESET_ICONS.forEach(icon => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'icon-preset-item';
        btn.dataset.iconId = icon.id;
        btn.dataset.variant = variant;
        btn.setAttribute('role', 'option');
        btn.innerHTML = '<svg viewBox="0 -960 960 960" aria-hidden="true">' + (icon[field] || '') + '</svg>';
        group.appendChild(btn);
      });
      iconPresetPanel.appendChild(group);
    });
  }

  function markSelectedIconPreset() {
    if (!iconPresetPanel) return;
    iconPresetPanel.querySelectorAll('.icon-preset-item').forEach(btn => {
      const style = iconPresetStyle === 'regular' ? 'regular' : 'filled';
      btn.classList.toggle('selected',
        btn.dataset.iconId === iconPresetId && btn.dataset.variant === style);
    });
  }

  function hideIconPresetPanel() {
    clearTimeout(iconPresetHideTimer);
    if (!iconPresetPanel) return;
    iconPresetPanel.classList.remove('active');
    clearDropdownInlineStyles(iconPresetPanel);
    iconPresetPanel._anchor?.classList.remove('submenu-open');
    iconPresetPanel._anchor = null;
  }

  // 面板贴在「预置」选项右侧（放不下则改放左侧），与自定义下拉使用同一套展开动效
  function showIconPresetPanel(anchor) {
    if (!iconPresetPanel || !anchor) return;
    clearTimeout(iconPresetHideTimer);
    markSelectedIconPreset();
    if (iconPresetPanel._anchor && iconPresetPanel._anchor !== anchor) {
      iconPresetPanel._anchor.classList.remove('submenu-open');
    }
    iconPresetPanel._anchor = anchor;
    anchor.classList.add('submenu-open');

    placeIconPresetPanel(anchor, iconPresetPanel);
    if (iconPresetPanel.classList.contains('active')) return;

    iconPresetPanel.style.transform = 'translateY(-4px)';
    iconPresetPanel.style.visibility = 'visible';
    void iconPresetPanel.offsetHeight;
    iconPresetPanel.classList.add('active');
    iconPresetPanel.style.transform = '';
  }

  // 悬停或点击「预置」选项时展开二级面板
  document.addEventListener('mouseover', (e) => {
    const opt = e.target instanceof Element ? e.target.closest('.custom-select-option') : null;
    if (!opt) return;
    if (opt.dataset.value === 'preset') {
      showIconPresetPanel(opt);
    } else {
      hideIconPresetPanel();
    }
  });
  window.addEventListener('liteStart:openIconPreset', (e) => {
    if (e.detail?.optionEl) showIconPresetPanel(e.detail.optionEl);
  });

  // 鼠标在选项与面板之间移动时保留短暂缓冲，移回触发项时不收起
  iconPresetPanel?.addEventListener('mouseenter', () => clearTimeout(iconPresetHideTimer));
  iconPresetPanel?.addEventListener('mouseleave', (e) => {
    if (e.relatedTarget instanceof Element &&
        e.relatedTarget.closest('.custom-select-option[data-value="preset"]')) {
      return;
    }
    iconPresetHideTimer = setTimeout(hideIconPresetPanel, 150);
  });

  // 选中一个预置图标；浮层内部点击不外传，避免点空白处误关下拉
  iconPresetPanel?.addEventListener('click', (e) => {
    e.stopPropagation();
    const btn = e.target instanceof Element ? e.target.closest('.icon-preset-item') : null;
    if (!btn) return;
    iconPresetId = btn.dataset.iconId || '';
    iconPresetStyle = btn.dataset.variant === 'regular' ? 'regular' : 'filled';
    if (selectIconMode) selectIconMode.value = 'preset';
    updateIconPresetOption();
    markSelectedIconPreset();
    hideIconPresetPanel();
    closeAllDropdowns();
  });

  hideIconPresetPanel();

  // 打开"添加快速链接"弹窗，清空表单并隐藏删除按钮
  function openAddModal() {
    currentEditingId = null;
    if (inputName) inputName.value = '';
    if (inputUrl) inputUrl.value = '';
    if (selectIconMode) selectIconMode.value = 'auto';
    iconPresetId = '';
    iconPresetStyle = 'filled';
    hideIconPresetPanel();           // 收掉上一次残留的宫格面板
    updateIconPresetOption();        // 同步下拉的显示文本
    clearErrors();
    if (btnDelete) btnDelete.style.display = 'none';
    modalOverlay?.classList.add('active');
    setTimeout(() => inputName?.focus(), 50);
  }

  // 打开"编辑快速链接"弹窗，填充当前数据并显示删除按钮
  function openEditModal(item) {
    currentEditingId = item.id;
    if (inputName) inputName.value = decodeInput(item.title || '');
    if (inputUrl) inputUrl.value = item.url;
    if (selectIconMode) {
      selectIconMode.value = (item.iconMode === 'text' || item.iconMode === 'preset') ? item.iconMode : 'auto';
    }
    iconPresetId = item.iconPreset || '';
    iconPresetStyle = item.iconPresetStyle === 'regular' ? 'regular' : 'filled';
    hideIconPresetPanel();
    updateIconPresetOption();
    clearErrors();
    if (btnDelete) btnDelete.style.display = '';
    modalOverlay?.classList.add('active');
    setTimeout(() => inputName?.focus(), 50);
  }

  // 关闭快速链接编辑弹窗，清空编辑状态
  function closeModal() {
    closeDropdownsIn(modalOverlay);
    modalOverlay?.classList.remove('active');
    currentEditingId = null;
    clearErrors();
    hideIconPresetPanel();
  }

  // 从下拉里改选图标模式后，触发器文本会被 updateDisplayText 整体重写，
  // 需要重挂一次预置图标（否则切回「预置」时图标会丢）
  selectIconMode?.addEventListener('change', () => {
    updateIconPresetOption();
  });

  btnCancel?.addEventListener('click', closeModal);

  btnDelete?.addEventListener('click', () => {
    if (currentEditingId) {
      const removedIndex = quicklinksList.findIndex(item => item.id === currentEditingId);
      const removedItem = removedIndex >= 0 ? quicklinksList[removedIndex] : null;
      quicklinksList = quicklinksList.filter(item => item.id !== currentEditingId);
      Storage.set('ntp_quicklinks_list', quicklinksList);
      renderQuicklinks();
      closeModal();
      if (removedItem) showQuicklinkUndoDeleteToast(removedItem, removedIndex);
      else showToast('quicklinkDeleted', 'delete');
    }
  });

  modalForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    clearErrors();

    const title = sanitizeInput(inputName.value.trim());
    const rawIconMode = selectIconMode?.value;
    let iconMode = (rawIconMode === 'text' || rawIconMode === 'preset') ? rawIconMode : 'auto';
    const iconPreset = iconMode === 'preset' ? (iconPresetId || '') : '';
    if (iconMode === 'preset' && !iconPreset) iconMode = 'auto';
    const savedPresetStyle = iconMode === 'preset'
      ? (iconPresetStyle === 'regular' ? 'regular' : 'filled')
      : '';
    // URL 原样保存：它只会被赋给 href/src 这类属性，不经过 HTML 解析；
    // 在这里转义会把含 & 的地址（多个查询参数）写坏
    let url = inputUrl.value.trim();
    let hasError = false;

    if (!title) {
      showNameError();
      inputName.focus();
      hasError = true;
    }

    if (!url) {
      showUrlError();
      if (!hasError) inputUrl.focus();
      hasError = true;
    } else {
      // 省略协议时补上 http://（带任何协议的都原样保留，
      // 这样 javascript:、about:blank、edge://flags、WeChat:// 都能直接用）。
      // 用 http 而不是 https 作默认值：只支持 http 的站点用 https 会连不上，
      // 而支持 https 的站点收到 http 请求会自行 301 跳转，兼容性更好。
      if (!/^[a-z][a-z0-9+.-]*:/i.test(url)) {
        url = 'http://' + url;
      }
      // 只校验能被解析成合法 URL，不限制协议。
      // 这里不能用 getDomain()（它取 hostname）：about:blank、javascript:xxx
      // 这类地址没有主机名，会被误判为空而拒绝。
      let parsedOk = true;
      try {
        new URL(url);
      } catch (err) {
        parsedOk = false;
      }
      if (!parsedOk) {
        showUrlError();
        if (!hasError) inputUrl.focus();
        hasError = true;
      }
    }

    if (hasError) return;

    if (currentEditingId) {
      const itemIndex = quicklinksList.findIndex(item => item.id === currentEditingId);
      if (itemIndex !== -1) {
        quicklinksList[itemIndex] = { ...quicklinksList[itemIndex], title, url, iconMode, iconPreset, iconPresetStyle: savedPresetStyle };
      }
    } else {
      const newItem = {
        id: Date.now().toString(),
        title,
        url,
        iconMode,
        iconPreset,
        iconPresetStyle: savedPresetStyle
      };
      quicklinksList.push(newItem);
    }

    Storage.set('ntp_quicklinks_list', quicklinksList);
    renderQuicklinks();
    closeModal();
  });

  // 弹窗打开时将 Tab / Shift+Tab 焦点锁定在最顶层弹窗内部循环
  const MODAL_FOCUSABLE_SELECTOR = [
    'button:not([disabled]):not([tabindex="-1"])',
    'a[href]:not([tabindex="-1"])',
    'input:not([disabled]):not([type="hidden"]):not([type="file"]):not([tabindex="-1"])',
    'textarea:not([disabled]):not([tabindex="-1"])',
    'select:not([disabled]):not([tabindex="-1"])',
    '[tabindex]:not([tabindex="-1"])'
  ].join(', ');

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const activeModals = document.querySelectorAll('.modal-overlay.active');
    if (!activeModals.length) return;
    const modal = activeModals[activeModals.length - 1];
    const focusables = Array.from(modal.querySelectorAll(MODAL_FOCUSABLE_SELECTOR)).filter((el) => {
      if (el.closest('[hidden], .disabled, [inert]')) return false;
      return el.offsetParent !== null;
    });
    e.preventDefault();
    if (!focusables.length) return;
    const idx = focusables.indexOf(document.activeElement);
    if (idx < 0) {
      (e.shiftKey ? focusables[focusables.length - 1] : focusables[0]).focus({ preventScroll: true });
    } else {
      const step = e.shiftKey ? -1 : 1;
      focusables[(idx + step + focusables.length) % focusables.length].focus({ preventScroll: true });
    }
  });

  // 模态弹窗 Escape 关闭（按叠放优先级处理，避免穿透到底层设置面板）
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (modalEmptySearchHome?.classList.contains('active')) return;
    if (modalSearchToolsIntro?.classList.contains('active')) return;
    if (document.querySelector('.custom-select-dropdown.active')) return;
    if (modalRestoreWarn?.classList.contains('active')) {
      modalRestoreWarn.classList.remove('active');
      return;
    }
    if (modalResetDone?.classList.contains('active') || modalRestoreDone?.classList.contains('active')) {
      window.location.reload();
      return;
    }
    if (modalOverlay?.classList.contains('active')) {
      closeModal();
    } else if (modalOnlineWallpaper?.classList.contains('active')) {
      closeOnlineModal();
    } else if (customEngineModal?.classList.contains('active')) {
      closeCustomEngineModal();
    } else if (modalEditEngines?.classList.contains('active')) {
      closeEditEnginesModal();
    } else if (modalAbout?.classList.contains('active')) {
      modalAbout.classList.remove('active');
    } else if (modalResetGuidesConfirm?.classList.contains('active')) {
      modalResetGuidesConfirm.classList.remove('active');
    } else if (modalResetConfirm?.classList.contains('active')) {
      modalResetConfirm.classList.remove('active');
    } else if (modalManageProfiles?.classList.contains('active')) {
      closeManageProfilesModal();
    } else if (modalAddButtonHidden?.classList.contains('active')) {
      modalAddButtonHidden.classList.remove('active');
    }
  });

  renderQuicklinks();

  // B4.搜索框历史记录与搜索建议词条
  // 将搜索关键词存入历史记录（去重、限长20条）
  function saveSearchHistory(query) {
    if (!historyEnabled || !query) return;
    const safeQuery = sanitizeInput(query);
    searchHistory = searchHistory.filter(item => item.toLowerCase() !== safeQuery.toLowerCase());
    searchHistory.unshift(safeQuery);
    if (searchHistory.length > MAX_SEARCH_HISTORY) {
      searchHistory = searchHistory.slice(0, MAX_SEARCH_HISTORY);
    }
    Storage.set('ntp_search_history', searchHistory);
  }

  const historySvgIcon = `<svg width="18" height="18" viewBox="0 -960 960 960" fill="currentColor"><path d="M480-120q-126 0-223-76.5T131-392q-4-15 6-27.5t27-14.5q16-2 29 6t18 24q24 90 99 147t170 57q117 0 198.5-81.5T760-480q0-117-81.5-198.5T480-760q-69 0-129 32t-101 88h70q17 0 28.5 11.5T360-600q0 17-11.5 28.5T320-560H160q-17 0-28.5-11.5T120-600v-160q0-17 11.5-28.5T160-800q17 0 28.5 11.5T200-760v54q51-64 124.5-99T480-840q75 0 140.5 28.5t114 77q48.5 48.5 77 114T840-480q0 75-28.5 140.5t-77 114q-48.5 48.5-114 77T480-120Zm40-376 100 100q11 11 11 28t-11 28q-11 11-28 11t-28-11L452-452q-6-6-9-13.5t-3-15.5v-159q0-17 11.5-28.5T480-680q17 0 28.5 11.5T520-640v144Z"/></svg>`;
  const searchSvgIcon = `<svg width="18" height="18" viewBox="0 -960 960 960" fill="currentColor" aria-hidden="true"><path d="M380-320q-109 0-184.5-75.5T120-580q0-109 75.5-184.5T380-840q109 0 184.5 75.5T640-580q0 44-14 83t-38 69l224 224q11 11 11 28t-11 28q-11 11-28 11t-28-11L532-372q-30 24-69 38t-83 14Zm0-80q75 0 127.5-52.5T560-580q0-75-52.5-127.5T380-760q-75 0-127.5 52.5T200-580q0 75 52.5 127.5T380-400Z"/></svg>`;

  // 只渲染最后一次请求的结果，避免慢响应覆盖新输入或在失焦后弹出
  let suggestRequestSeq = 0;

  // 关闭搜索联想下拉面板，重置选中索引并作废在途异步建议请求
  function closeSuggestions() {
    suggestRequestSeq++;
    searchContainer?.classList.remove('suggestions-open');
    selectedSuggestionIndex = -1;
  }

  // 单条建议高度下限（面板至少保留一行）、距视口底部的留白
  const SUGGEST_ITEM_H = 40;
  const SUGGEST_EDGE = 8;

  // 从搜索历史中移除一条并重渲染
  function removeSearchHistoryEntry(text) {
    const index = searchHistory.indexOf(text);
    if (index === -1) return;
    searchHistory.splice(index, 1);
    Storage.set('ntp_search_history', searchHistory);
    fetchAndShowSuggestions();
  }

  // 渲染搜索联想下拉列表，合并历史记录与在线建议词条
  function renderSuggestions(historyItems, suggestionItems) {
    if (!suggestionList) return;
    suggestionList.innerHTML = '';
    selectedSuggestionIndex = -1;

    const totalItems = [];

    historyItems.forEach(item => {
      totalItems.push({ text: item, isHistory: true });
    });

    suggestionItems.forEach(item => {
      const norm = decodeInput(item).toLowerCase();
      if (!totalItems.some(i => decodeInput(i.text).toLowerCase() === norm)) {
        totalItems.push({ text: item, isHistory: false });
      }
    });

    if (totalItems.length === 0) {
      closeSuggestions();
      return;
    }

    totalItems.forEach((itemObj) => {
      const li = document.createElement('li');
      li.className = 'suggestion-item' + (itemObj.isHistory ? ' history' : '');
      // 历史项入库时已转义，只需转义来自接口的建议词
      const labelText = itemObj.isHistory ? itemObj.text : sanitizeInput(itemObj.text);
      li.innerHTML = `${itemObj.isHistory ? historySvgIcon : searchSvgIcon}<span class="suggestion-text">${labelText}</span>`;

      // 右侧「填入搜索框」按钮：悬停或键盘选中时显现，点击只填充不直接搜索
      const fillBtn = document.createElement('button');
      fillBtn.type = 'button';
      fillBtn.tabIndex = -1;
      fillBtn.className = 'suggestion-fill';
      const fillLabel = (window._i18nDict && window._i18nDict.fillSuggestion) || '填入搜索框';
      fillBtn.setAttribute('data-tooltip', fillLabel);
      fillBtn.setAttribute('aria-label', fillLabel);
      fillBtn.innerHTML = `<svg width="18" height="18" viewBox="0 -960 960 960" fill="currentColor" aria-hidden="true"><path d="M280-624v224q0 17-11.5 28.5T240-360q-17 0-28.5-11.5T200-400v-320q0-17 11.5-28.5T240-760h320q17 0 28.5 11.5T600-720q0 17-11.5 28.5T560-680H336l436 436q11 11 11 28t-11 28q-11 11-28 11t-28-11L280-624Z"/></svg>`;
      // mousedown 阻止默认行为：避免按钮抢走输入框焦点（保持光标在框内）
      fillBtn.addEventListener('mousedown', (e) => {
        e.preventDefault();
        e.stopPropagation();
      });
      fillBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const text = decodeInput(itemObj.text);
        if (searchInput) {
          searchInput.value = text;
          searchInput.focus();
          try { searchInput.setSelectionRange(text.length, text.length); } catch (err) { /* 忽略 */ }
          // 触发 input 事件：同步 fakebox 的 has-value 状态并按新词刷新联想
          searchInput.dispatchEvent(new Event('input', { bubbles: true }));
        }
      });
      li.appendChild(fillBtn);

      // 历史项额外提供删除按钮，位置在填入按钮右侧
      if (itemObj.isHistory) {
        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.tabIndex = -1;
        delBtn.className = 'suggestion-fill suggestion-delete';
        const delLabel = (window._i18nDict && window._i18nDict.delete) || '删除';
        delBtn.setAttribute('data-tooltip', delLabel);
        delBtn.setAttribute('aria-label', delLabel);
        delBtn.innerHTML = `<svg width="18" height="18" viewBox="0 -960 960 960" fill="currentColor" aria-hidden="true"><path d="M480-424 284-228q-11 11-28 11t-28-11q-11-11-11-28t11-28l196-196-196-196q-11-11-11-28t11-28q11-11 28-11t28 11l196 196 196-196q11-11 28-11t28 11q11 11 11 28t-11 28L536-480l196 196q11 11 11 28t-11 28q-11 11-28 11t-28-11L480-424Z"/></svg>`;
        delBtn.addEventListener('mousedown', (e) => {
          e.preventDefault();
          e.stopPropagation();
        });
        delBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          removeSearchHistoryEntry(itemObj.text);
        });
        li.appendChild(delBtn);
      }

      li.addEventListener('click', () => {
        if (searchInput) searchInput.value = decodeInput(itemObj.text);
        doSearch(decodeInput(itemObj.text));   // 搜索要用原文，不能用转义后的实体
      });

      suggestionList.appendChild(li);
    });

    // 面板高度不超过视口：按实际渲染高度从末尾裁掉多余条目，不出现滚动条
    const box = document.getElementById('suggestions-box');
    if (box) {
      const top = box.getBoundingClientRect().top;
      const maxHeight = Math.max(SUGGEST_ITEM_H, window.innerHeight - top - SUGGEST_EDGE);
      box.style.maxHeight = maxHeight + 'px';
      box.style.overflowY = 'hidden';
      let guard = 0;
      while (box.scrollHeight > maxHeight &&
             suggestionList.children.length > 1 &&
             guard++ < 100) {
        suggestionList.removeChild(suggestionList.lastElementChild);
      }
    }

    searchContainer?.classList.add('suggestions-open');
    syncOverflowScroll(suggestionList);
  }

  // JSONP 工具：动态插入 <script> 跨域获取数据
  // 网页 / file:// / 扩展页面三种环境通用（JSONP 不受 CORS 限制）
  let jsonpSeq = 0;
  function jsonpFetch(url, { timeout = 5000, charset } = {}) {
    return new Promise((resolve, reject) => {
      const cbName = `__litestartSugCb${Date.now()}_${jsonpSeq++}`;
      const script = document.createElement('script');
      if (charset) script.setAttribute('charset', charset);
      let settled = false;
      const cleanup = () => {
        clearTimeout(timer);
        try { delete window[cbName]; } catch (e) { window[cbName] = undefined; }
        script.remove();
      };
      const timer = setTimeout(() => {
        if (settled) return;
        settled = true;
        cleanup();
        reject(new Error('JSONP 请求超时'));
      }, timeout);
      window[cbName] = (data) => {
        if (settled) return;
        settled = true;
        cleanup();
        resolve(data);
      };
      script.onerror = () => {
        if (settled) return;
        settled = true;
        cleanup();
        reject(new Error('JSONP 请求失败'));
      };
      script.src = url.replace('{cb}', cbName);
      document.head.appendChild(script);
    });
  }

  // 取联想词：扩展环境交给 background 代取并解析，网页环境返回 null 由调用方走 JSONP。
  // 扩展页面的 fetch 受 CORS 限制，而三家接口都不返回 CORS 头，只能由 service worker 代取
  async function requestSuggestFromProxy(engine, query) {
    const runtime = (typeof chrome !== 'undefined' && chrome.runtime &&
      typeof chrome.runtime.sendMessage === 'function') ? chrome.runtime : null;
    if (!runtime) return null;

    // 加超时避免调用方永久停在 await
    const PROXY_TIMEOUT = 3000;
    const reply = await new Promise(resolve => {
      let settled = false;
      let timer = null;
      const finish = (value) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        resolve(value);
      };
      timer = setTimeout(() => {
        console.warn('联想词代理超时，回退到直连');
        finish(null);
      }, PROXY_TIMEOUT);
      try {
        runtime.sendMessage({ type: 'liteSuggest', engine, query }, res => {
          // 没有接收方时 lastError 会被置位，此处按失败处理并回退
          if (runtime.lastError) {
            console.warn('联想词代理不可用:', runtime.lastError.message);
            finish(null);
          } else {
            finish(res || null);
          }
        });
      } catch (e) {
        console.warn('联想词代理调用异常:', e);
        finish(null);
      }
    });
    if (reply && reply.ok) return reply.items;
    if (reply && reply.error) console.warn('联想词代理返回失败:', reply.error);
    return null;
  }

  // 解析必应 qsonhs 接口返回的数据结构
  function parseBingSuggestions(data) {
    const results = data?.AS?.Results || [];
    const items = results.flatMap(r => (r?.Suggests || []).map(s => s?.Txt).filter(Boolean));
    return [...new Set(items)];
  }

  // 解析百度 su 接口返回的数据结构
  function parseBaiduSuggestions(data) {
    const grouped = (data?.g || []).map(item => item?.q).filter(Boolean);
    if (grouped.length) return grouped;
    return Array.isArray(data?.s) ? data.s : [];
  }

  // 获取搜索联想建议：扩展环境仅经 background 代理（避免 MV3 CSP 拦截外域脚本），静态网页环境走 JSONP
  async function fetchSearchSuggestions(engine, query) {
    const isExtensionEnv = typeof chrome !== 'undefined' && Boolean(chrome.runtime && chrome.runtime.id);
    if (isExtensionEnv) {
      const proxied = await requestSuggestFromProxy(engine, query);
      return Array.isArray(proxied) ? proxied : [];
    }
    const q = encodeURIComponent(query);
    try {
      if (engine === 'baidu') {
        const data = await jsonpFetch(`https://suggestion.baidu.com/su?wd=${q}&p=3&cb={cb}`, { charset: 'gbk' });
        return parseBaiduSuggestions(data);
      }
      if (engine === 'bing') {
        try {
          const data = await jsonpFetch(`https://api.bing.com/qsonhs.aspx?type=cb&q=${q}&cb={cb}`);
          return parseBingSuggestions(data);
        } catch (bingError) {
          console.warn('必应联想词获取失败，回退到百度词条:', bingError);
          const data = await jsonpFetch(`https://suggestion.baidu.com/su?wd=${q}&p=3&cb={cb}`, { charset: 'gbk' });
          return parseBaiduSuggestions(data);
        }
      }
      if (engine === 'google') {
        const data = await jsonpFetch(`https://suggestqueries.google.com/complete/search?client=youtube&q=${q}&callback={cb}`);
        if (Array.isArray(data) && Array.isArray(data[1])) {
          return data[1].map(item => Array.isArray(item) ? item[0] : item).filter(Boolean);
        }
      }
    } catch (e) {
      console.warn('获取搜索联想建议词条失败:', e);
    }
    return [];
  }

  // 获取搜索联想建议：匹配历史记录 + 异步请求搜索引擎建议
  async function fetchAndShowSuggestions() {
    if (!searchInput || document.activeElement !== searchInput) {
      closeSuggestions();
      return;
    }
    const seq = ++suggestRequestSeq;
    const query = searchInput.value.trim();

    let matchedHistory = [];
    if (historyEnabled) {
      if (query) {
        const qLower = query.toLowerCase();
        matchedHistory = searchHistory.filter(h => decodeInput(h).toLowerCase().includes(qLower)).slice(0, 5);
      } else {
        matchedHistory = searchHistory.slice(0, 5);
      }
    }

    if (!query) {
      if (matchedHistory.length > 0) {
        renderSuggestions(matchedHistory, []);
      } else {
        closeSuggestions();
      }
      return;
    }

    const eng = getActiveSearchEngine();
    let fetchedSuggestions = [];

    // 联想词服务仅支持内置引擎；自定义引擎跳过
    if (eng && eng.builtin) {
      fetchedSuggestions = await fetchSearchSuggestions(suggestProviderOf(eng.id), query);
    }

    // 丢弃已过期或输入框已失焦的异步结果
    if (seq !== suggestRequestSeq || document.activeElement !== searchInput) return;

    renderSuggestions(matchedHistory, fetchedSuggestions.slice(0, 8));
  }

  // 通用防抖工具函数：延迟执行高频触发的函数调用
  function debounce(fn, delay) {
    let timer = null;
    return function(...args) {
      clearTimeout(timer);
      timer = setTimeout(() => fn.apply(this, args), delay);
    };
  }

  const debouncedFetchSuggestions = debounce(fetchAndShowSuggestions, 150);

  // 视口尺寸变化后按新的剩余空间重排条数；面板未展开时不处理
  window.addEventListener('resize', () => {
    if (searchContainer?.classList.contains('suggestions-open')) {
      debouncedFetchSuggestions();
    }
  });

  // 悬停光晕跟随指针：把相对坐标写进 CSS 变量，供 radial-gradient 定位
  fakebox?.addEventListener('pointermove', (e) => {
    const rect = fakebox.getBoundingClientRect();
    fakebox.style.setProperty('--pointer-x', ((e.clientX - rect.left) / rect.width * 100).toFixed(2) + '%');
    fakebox.style.setProperty('--pointer-y', ((e.clientY - rect.top) / rect.height * 100).toFixed(2) + '%');
  });

  // 快速链接悬停光晕：事件委托 + 每帧合并，任意时刻只有被指向的那一项在更新
  let quicklinkGlowFrame = 0;
  let quicklinkGlowTarget = null;
  let quicklinkGlowX = 0;
  let quicklinkGlowY = 0;

  quicklinksElem?.addEventListener('pointermove', (e) => {
    const item = e.target instanceof Element ? e.target.closest('.quicklink-item') : null;
    if (!item) return;
    quicklinkGlowTarget = item;
    quicklinkGlowX = e.clientX;
    quicklinkGlowY = e.clientY;
    if (quicklinkGlowFrame) return;
    quicklinkGlowFrame = requestAnimationFrame(() => {
      quicklinkGlowFrame = 0;
      if (!quicklinkGlowTarget) return;
      const rect = quicklinkGlowTarget.getBoundingClientRect();
      quicklinkGlowTarget.style.setProperty('--pointer-x', ((quicklinkGlowX - rect.left) / rect.width * 100).toFixed(2) + '%');
      quicklinkGlowTarget.style.setProperty('--pointer-y', ((quicklinkGlowY - rect.top) / rect.height * 100).toFixed(2) + '%');
    });
  });

  // 点击后光晕进入 2s 冷却：避免按下动画刚结束就立刻回到指针位置
  let quicklinkGlowCooldownTimer = 0;

  quicklinksElem?.addEventListener('pointerdown', (e) => {
    const item = e.target instanceof Element ? e.target.closest('.quicklink-item') : null;
    if (!item) return;
    const rect = item.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    // 以按下点为原点，在光晕层上直接写渐变与动画：
    // 真实元素可以用 transform-origin 精确控制扩散中心，无需依赖伪元素的属性解析
    const percentX = ((e.clientX - rect.left) / rect.width * 100).toFixed(2) + '%';
    const percentY = ((e.clientY - rect.top) / rect.height * 100).toFixed(2) + '%';
    const glowEl = item.querySelector('.quicklink-glow');
    if (glowEl) {
      const glowColor = getComputedStyle(item).getPropertyValue('--quicklink-glow').trim()
        || 'rgba(255, 255, 255, 0.13)';
      glowEl.style.background = 'radial-gradient(70px circle at ' + percentX + ' ' + percentY + ', ' + glowColor + ', transparent 70%)';
      glowEl.style.transformOrigin = percentX + ' ' + percentY;
      glowEl.getAnimations().forEach(anim => anim.cancel());
      glowEl.animate(
        [
          { opacity: 1, transform: 'scale(1)' },
          { opacity: 0, transform: 'scale(8)' }
        ],
        { duration: 700, easing: 'ease-out', fill: 'forwards' }
      );
    }

    item.classList.add('glow-cooldown');
    clearTimeout(quicklinkGlowCooldownTimer);
    quicklinkGlowCooldownTimer = setTimeout(() => item.classList.remove('glow-cooldown'), 2000);
  });

  quicklinksElem?.addEventListener('pointerout', (e) => {
    const item = e.target instanceof Element ? e.target.closest('.quicklink-item') : null;
    if (!item) return;
    if (e.relatedTarget instanceof Node && item.contains(e.relatedTarget)) return;
    // 指针离开该项就解除冷却，下次移入立刻恢复
    clearTimeout(quicklinkGlowCooldownTimer);
    item.classList.remove('glow-cooldown');
  });

  // 超长被裁切名称与添加按钮的快速链接工具提示：复用通用事件委托工具提示
  if (quicklinksElem) {
    bindDelegatedTooltip(quicklinksElem, {
      itemSelector: '.quicklink-item',
      getContent: (item) => {
        if (item.classList.contains('menu-open') || item.classList.contains('dragging')) return '';
        if (item.classList.contains('quicklink-add-btn')) {
          if (item.classList.contains('quicklink-add-btn-labeled')) return '';
          return (window._i18nDict && window._i18nDict.addQuicklink) || '添加快速链接';
        }
        const titleEl = item.querySelector('.quicklink-title.is-overflowing');
        return titleEl ? titleEl.textContent.trim() : '';
      }
    });
  }

  fakebox?.addEventListener('click', () => {
    searchInput?.focus();
  });

  // 键盘 Tab 选中搜索框后保持默认态，按回车进入输入态
  fakebox?.addEventListener('keydown', (e) => {
    if (e.target === fakebox && e.key === 'Enter' && !e.isComposing) {
      e.preventDefault();
      searchInput?.focus();
    }
  });

  // 页面默认态（无元素获焦且无浮层展开）按回车直接进入搜索输入态
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' || e.isComposing || e.defaultPrevented) return;
    if (e.ctrlKey || e.altKey || e.metaKey || e.shiftKey) return;
    if (!searchVisible || !searchInput) return;
    const active = document.activeElement;
    if (active && active !== document.body && active !== document.documentElement) return;
    if (document.querySelector('.modal-overlay.active, .popover-panel.active, .context-menu.active, .custom-select-dropdown.active, .search-tool-menu.active')) return;
    e.preventDefault();
    searchInput.focus();
  });

  // 建议面板内按下不抢走输入框焦点，保证点击条目、填入、删除按钮能正常触发
  document.getElementById('suggestions-box')?.addEventListener('mousedown', (e) => {
    e.preventDefault();
  });

  searchInput?.addEventListener('focus', () => {
    closeSearchToolMenu();
    fetchAndShowSuggestions();
  });

  searchInput?.addEventListener('blur', () => {
    closeSuggestions();
  });

searchInput?.addEventListener('input', () => {
  closeSearchToolMenu();
  const fakebox = document.getElementById('fakebox');
  if (searchInput.value.trim() !== '') {
    fakebox?.classList.add('has-value');
  } else {
    fakebox?.classList.remove('has-value');
  }
  debouncedFetchSuggestions();
});

  searchInput?.addEventListener('keydown', (e) => {
    if (!suggestionList) return;
    const items = suggestionList.querySelectorAll('.suggestion-item');

    if (e.key === 'Backspace' && hasVisibleSearchToolPills()) {
      const start = searchInput.selectionStart ?? 0;
      const end = searchInput.selectionEnd ?? 0;
      if (start === end && start === 0) {
        e.preventDefault();
        removeLastSearchToolPill();
        return;
      }
    }

    if (e.key === 'ArrowDown') {
      if (items.length > 0) {
        e.preventDefault();
        if (selectedSuggestionIndex < items.length - 1) {
          selectedSuggestionIndex++;
        } else {
          selectedSuggestionIndex = 0;
        }
        updateSuggestionSelection(items);
      }
    } else if (e.key === 'ArrowUp') {
      if (items.length > 0) {
        e.preventDefault();
        if (selectedSuggestionIndex > 0) {
          selectedSuggestionIndex--;
        } else {
          selectedSuggestionIndex = items.length - 1;
        }
        updateSuggestionSelection(items);
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const background = e.ctrlKey || e.metaKey;
      if (selectedSuggestionIndex >= 0 && items[selectedSuggestionIndex]) {
        const text = items[selectedSuggestionIndex].querySelector('.suggestion-text').textContent;
        if (searchInput) searchInput.value = text;
        doSearch(text, { background });
      } else {
        doSearch(searchInput.value.trim(), { background });
      }
    } else if (e.key === 'Escape') {
      e.preventDefault();
      closeSuggestions();
      searchInput.blur();
    }
  });

  // 更新联想列表中键盘选中项的高亮状态
  function updateSuggestionSelection(items) {
    items.forEach((item, index) => {
      if (index === selectedSuggestionIndex) {
        item.classList.add('selected');
        if (searchInput) searchInput.value = item.querySelector('.suggestion-text').textContent;
      } else {
        item.classList.remove('selected');
      }
    });
  }

  // ===== 搜索工具 =====
  const searchToolBtn = document.getElementById('search-tool-btn');
  const searchToolPills = document.getElementById('search-tool-pills');
  const searchToolMenu = document.getElementById('search-tool-menu');
  const toggleSearchTools = document.getElementById('toggle-search-tools');
  let searchToolsEnabled = Storage.get('ntp_search_tools', true);
  let searchToolEngineIds = [];
  let searchToolMultiEngine = false;
  let searchToolPrivate = false;
  const SEARCH_TOOL_VISIBLE_COUNT = 5;
  const SEARCH_TOOL_CHECK_SVG = '<svg width="18" height="18" viewBox="0 -960 960 960" fill="currentColor" aria-hidden="true"><path transform="translate(-120 120) scale(1.25)" d="m382-354 339-339q12-12 28-12t28 12q12 12 12 28.5T777-636L410-268q-12 12-28 12t-28-12L182-440q-12-12-11.5-28.5T183-497q12-12 28.5-12t28.5 12l142 143Z"/></svg>';
  const SEARCH_TOOL_DOT_SVG = '<svg width="18" height="18" viewBox="0 -960 960 960" fill="currentColor" aria-hidden="true"><rect x="400" y="-853" width="160" height="746" rx="80"/></svg>';
  const SEARCH_TOOL_ICON_SLOT = '<svg width="18" height="18" viewBox="0 -960 960 960" aria-hidden="true"></svg>';
  // 通用悬浮滚动条控制器：挂载于 wrapEl，联动 scrollEl 滚动与上下边界柔化
  function createOverlayScrollbar(wrapEl, scrollEl, { inset = 4, hideDelay = 1500, hoverZone = 16 } = {}) {
    const track = document.createElement('div');
    track.className = 'overlay-scrollbar';
    track.setAttribute('aria-hidden', 'true');

    const thumb = document.createElement('div');
    thumb.className = 'overlay-scrollbar-thumb';
    track.appendChild(thumb);
    wrapEl.appendChild(track);

    let hideTimer = null;
    let hovering = false;
    let canScroll = false;
    let drag = null;

    const measure = () => {
      const viewHeight = scrollEl.clientHeight;
      const contentHeight = scrollEl.scrollHeight;
      const maxScroll = contentHeight - viewHeight;
      const trackHeight = Math.max(1, viewHeight - inset * 2);
      const thumbHeight = Math.min(
        trackHeight,
        Math.max(24, Math.round(trackHeight * viewHeight / Math.max(1, contentHeight)))
      );
      return { maxScroll, thumbHeight, maxThumbTop: Math.max(0, trackHeight - thumbHeight) };
    };

    const hide = () => {
      if (hideTimer) {
        clearTimeout(hideTimer);
        hideTimer = null;
      }
      track.classList.remove('visible');
    };

    const scheduleHide = () => {
      if (hideTimer) clearTimeout(hideTimer);
      hideTimer = setTimeout(() => {
        hideTimer = null;
        if (hovering || drag) return;
        track.classList.remove('visible');
      }, hideDelay);
    };

    const reveal = () => {
      if (!canScroll) return;
      track.classList.add('visible');
      scheduleHide();
    };

    const update = () => {
      const m = measure();
      canScroll = m.maxScroll > 2;
      scrollEl.classList.toggle('is-scrollable', canScroll);
      scrollEl.classList.toggle('fade-top', canScroll && scrollEl.scrollTop > 1);
      scrollEl.classList.toggle('fade-bottom', canScroll && scrollEl.scrollTop < m.maxScroll - 1);
      if (!canScroll) {
        if (scrollEl.scrollTop !== 0) scrollEl.scrollTop = 0;
        hide();
        return;
      }
      const progress = scrollEl.scrollTop / m.maxScroll;
      const top = inset + Math.round(progress * m.maxThumbTop);
      thumb.style.height = m.thumbHeight + 'px';
      thumb.style.transform = 'translateY(' + top + 'px)';
    };

    scrollEl.addEventListener('scroll', () => {
      update();
      reveal();
    }, { passive: true });

    scrollEl.addEventListener('wheel', (e) => {
      if (!canScroll) e.preventDefault();
    }, { passive: false });

    wrapEl.addEventListener('pointermove', (e) => {
      const rect = wrapEl.getBoundingClientRect();
      const inZone = e.clientX >= rect.right - hoverZone &&
        e.clientY >= rect.top && e.clientY <= rect.bottom;
      if (inZone === hovering) return;
      hovering = inZone;
      if (inZone) reveal();
      else scheduleHide();
    });

    wrapEl.addEventListener('pointerleave', () => {
      if (!hovering) return;
      hovering = false;
      scheduleHide();
    });

    thumb.addEventListener('pointerdown', (e) => {
      if (!canScroll) return;
      const m = measure();
      e.preventDefault();
      e.stopPropagation();
      drag = {
        startY: e.clientY,
        startScroll: scrollEl.scrollTop,
        ratio: m.maxScroll / Math.max(1, m.maxThumbTop)
      };
      if (thumb.setPointerCapture) {
        try { thumb.setPointerCapture(e.pointerId); } catch (_) { /* 忽略 */ }
      }
    });

    thumb.addEventListener('pointermove', (e) => {
      if (!drag) return;
      const delta = e.clientY - drag.startY;
      scrollEl.scrollTop = drag.startScroll + delta * drag.ratio;
    });

    const endDrag = (e) => {
      if (!drag) return;
      if (e) e.stopPropagation();
      drag = null;
      scheduleHide();
    };
    thumb.addEventListener('pointerup', endDrag);
    thumb.addEventListener('pointercancel', endDrag);
    thumb.addEventListener('click', (e) => e.stopPropagation());
    window.addEventListener('blur', () => endDrag());

    const reset = () => {
      hovering = false;
      drag = null;
      hide();
    };

    return {
      update,
      reveal,
      hide,
      reset,
      canScroll: () => canScroll
    };
  }

  let searchToolScrollWrap = null;
  let searchToolScrollList = null;
  let searchToolScrollbarCtrl = null;
  let searchToolFooter = null;

  function ensureSearchToolMenuStructure() {
    if (!searchToolMenu) return false;
    if (searchToolScrollList && searchToolFooter && searchToolMenu.contains(searchToolScrollWrap)) {
      return true;
    }
    searchToolMenu.innerHTML = '';

    searchToolScrollWrap = document.createElement('div');
    searchToolScrollWrap.className = 'menu-group menu-group-scroll-wrap';

    searchToolScrollList = document.createElement('div');
    searchToolScrollList.className = 'menu-group-scroll-list';

    searchToolScrollWrap.appendChild(searchToolScrollList);
    searchToolScrollbarCtrl = createOverlayScrollbar(searchToolScrollWrap, searchToolScrollList);

    searchToolFooter = document.createElement('div');
    searchToolFooter.className = 'menu-group menu-group-fixed';

    searchToolMenu.appendChild(searchToolScrollWrap);
    searchToolMenu.appendChild(searchToolFooter);
    return true;
  }

  // 本次搜索勾选的引擎，按全部引擎列表顺序返回并剔除已删除项
  function getSearchToolEngines() {
    if (!searchToolsEnabled || !searchToolEngineIds.length) return [];
    const list = getVisibleEngineList();
    const engines = list.filter(eng => searchToolEngineIds.includes(eng.id));
    if (!engines.length) {
      searchToolEngineIds = [];
      return [];
    }
    searchToolEngineIds = engines.map(eng => eng.id);
    return engines;
  }

  function isTempEngineSelected() {
    if (!searchToolsEnabled || searchToolMultiEngine) return false;
    const engines = getSearchToolEngines();
    return engines.length > 0 && engines[0].id !== getCurrentEngine().id;
  }

  function isMultiEngineEmpty() {
    return !!searchToolsEnabled && !!searchToolMultiEngine && getSearchToolEngines().length === 0;
  }

  function hasVisibleSearchToolPills() {
    if (!searchToolsEnabled) return false;
    return !!searchToolPrivate || (searchToolMultiEngine && getSearchToolEngines().length > 0);
  }

  // 本次搜索实际使用的引擎：搜索工具已选时优先，否则取当前引擎
  function getActiveSearchEngine() {
    return getSearchToolEngines()[0] || getCurrentEngine();
  }

  // 本次搜索全部引擎：多引擎模式勾选多个时同时搜索，否则仅单个生效引擎
  function getActiveSearchEngines() {
    const engines = getSearchToolEngines();
    if (!engines.length) return [getCurrentEngine()];
    return searchToolMultiEngine ? engines : [engines[0]];
  }
  window.getActiveSearchEngine = getActiveSearchEngine;
  window.getSearchToolPlaceholderState = () => ({
    enabled: !!searchToolsEnabled,
    multiEngine: !!searchToolsEnabled && !!searchToolMultiEngine,
    multiEngineEmpty: isMultiEngineEmpty(),
    isTempEngine: isTempEngineSelected()
  });

  // 退格逐项移除末尾可见胶囊
  function removeLastSearchToolPill() {
    if (searchToolPrivate) {
      searchToolPrivate = false;
    } else if (searchToolMultiEngine) {
      const engines = getSearchToolEngines();
      if (!engines.length) return;
      const lastId = engines[engines.length - 1].id;
      searchToolEngineIds = searchToolEngineIds.filter(id => id !== lastId);
    } else {
      return;
    }
    updateSearchToolPill();
    applySearchPlaceholder();
    if (searchToolMenu?.classList.contains('active')) syncSearchToolMenuSelection();
  }

  function updateSearchToolPill() {
    if (!searchToolPills) return;
    const engines = (searchToolsEnabled && searchToolMultiEngine) ? getSearchToolEngines() : [];
    const privateOn = searchToolsEnabled && searchToolPrivate;
    const dict = currentDict();
    searchToolPills.innerHTML = '';
    if (!engines.length && !privateOn) {
      searchToolPills.classList.remove('active');
      fakebox?.style.setProperty('--search-tool-shift', '0px');
      return;
    }
    const appendPrivatePill = () => {
      if (!privateOn) return;
      const pill = document.createElement('span');
      pill.className = 'search-tool-pill';
      pill.textContent = dict.searchToolPrivate || '隐私搜索';
      searchToolPills.appendChild(pill);
    };
    const appendSummaryPill = () => {
      searchToolPills.innerHTML = '';
      const summary = document.createElement('span');
      summary.className = 'search-tool-pill search-tool-pill-summary';
      const tpl = dict.searchToolEngineCount || '{count} 个搜索引擎';
      summary.textContent = tpl.replace('{count}', String(engines.length));
      searchToolPills.appendChild(summary);
      appendPrivatePill();
    };
    if (engines.length > 1 && engines.length + (privateOn ? 1 : 0) > 4) {
      appendSummaryPill();
      searchToolPills.classList.add('active');
    } else {
      engines.forEach(eng => {
        const pill = document.createElement('span');
        pill.className = 'search-tool-pill';
        pill.textContent = engineName(eng);
        searchToolPills.appendChild(pill);
      });
      appendPrivatePill();
      searchToolPills.classList.add('active');

      // 引擎胶囊总宽超出容器上限时合并为数量汇总胶囊
      if (engines.length > 1 && searchToolPills.scrollWidth > searchToolPills.clientWidth + 1) {
        appendSummaryPill();
      }
    }
    fakebox?.style.setProperty('--search-tool-shift', (searchToolPills.offsetWidth + 7) + 'px');
  }

  // 超过 5 项时列表高度限制为前 5 项加第 6 项一半，提示可滚动
  function applySearchToolListMaxHeight() {
    if (!searchToolScrollList) return;
    const items = Array.from(searchToolScrollList.querySelectorAll('[data-engine-id]'));
    if (items.length <= SEARCH_TOOL_VISIBLE_COUNT) {
      searchToolScrollList.style.maxHeight = '';
      return;
    }
    let height = 0;
    for (let i = 0; i < SEARCH_TOOL_VISIBLE_COUNT; i++) {
      height += items[i].getBoundingClientRect().height;
    }
    height += Math.round(items[SEARCH_TOOL_VISIBLE_COUNT].getBoundingClientRect().height / 2);
    searchToolScrollList.style.maxHeight = height + 'px';
  }

  function getFocusableSearchToolItems() {
    if (!searchToolMenu) return [];
    return Array.from(searchToolMenu.querySelectorAll('.search-tool-menu-item'));
  }

  function setSearchToolItemIcon(item, kind) {
    if (item.dataset.iconKind === kind) return;
    item.dataset.iconKind = kind;
    const svg = kind === 'check'
      ? SEARCH_TOOL_CHECK_SVG
      : (kind === 'dot' ? SEARCH_TOOL_DOT_SVG : SEARCH_TOOL_ICON_SLOT);
    const oldSvg = item.querySelector(':scope > svg');
    if (oldSvg) {
      oldSvg.outerHTML = svg;
    } else {
      item.insertAdjacentHTML('afterbegin', svg);
    }
  }

  // 原地更新选中状态与图标，避免重建节点造成 hover 背景闪烁
  function syncSearchToolMenuSelection() {
    if (!searchToolMenu || !searchToolScrollList || !searchToolFooter) return;
    searchToolMenu.setAttribute('aria-multiselectable', searchToolMultiEngine ? 'true' : 'false');
    const defaultId = getCurrentEngine().id;
    const activeSingleId = searchToolEngineIds.length ? searchToolEngineIds[0] : defaultId;

    searchToolScrollList.querySelectorAll('[data-engine-id]').forEach(item => {
      const id = item.dataset.engineId;
      const selected = searchToolMultiEngine
        ? searchToolEngineIds.includes(id)
        : id === activeSingleId;
      item.setAttribute('aria-selected', selected ? 'true' : 'false');
      item.classList.toggle('selected', selected);
      setSearchToolItemIcon(item, selected ? (searchToolMultiEngine ? 'check' : 'dot') : 'none');
    });

    const toolStateMap = {
      multi: searchToolMultiEngine,
      private: searchToolPrivate
    };
    searchToolFooter.querySelectorAll('[data-tool]').forEach(item => {
      const active = !!toolStateMap[item.dataset.tool];
      item.setAttribute('aria-selected', active ? 'true' : 'false');
      item.classList.toggle('selected', active);
      setSearchToolItemIcon(item, active ? 'check' : 'none');
    });

    syncOverflowScroll(searchToolMenu);
  }

  function renderSearchToolMenu() {
    if (!ensureSearchToolMenuStructure()) return;
    const prevScrollTop = searchToolScrollList.scrollTop;
    searchToolScrollList.innerHTML = '';
    searchToolFooter.innerHTML = '';
    searchToolMenu.setAttribute('aria-multiselectable', searchToolMultiEngine ? 'true' : 'false');
    const dict = currentDict();
    const allEngines = getVisibleEngineList();
    const defaultId = getCurrentEngine().id;
    const activeSingleId = searchToolEngineIds.length ? searchToolEngineIds[0] : defaultId;

    allEngines.forEach(eng => {
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'context-menu-item search-tool-menu-item';
      item.setAttribute('role', 'option');
      item.dataset.engineId = eng.id;
      const selected = searchToolMultiEngine
        ? searchToolEngineIds.includes(eng.id)
        : eng.id === activeSingleId;
      item.setAttribute('aria-selected', selected ? 'true' : 'false');
      if (selected) item.classList.add('selected');
      const iconKind = selected ? (searchToolMultiEngine ? 'check' : 'dot') : 'none';
      item.dataset.iconKind = iconKind;
      item.innerHTML = iconKind === 'check'
        ? SEARCH_TOOL_CHECK_SVG
        : (iconKind === 'dot' ? SEARCH_TOOL_DOT_SVG : SEARCH_TOOL_ICON_SLOT);
      const name = document.createElement('span');
      name.textContent = engineName(eng);
      item.appendChild(name);
      searchToolScrollList.appendChild(item);
    });

    const tools = [
      { key: 'multi', label: dict.searchToolMultiEngine || '多引擎搜索', active: searchToolMultiEngine },
      { key: 'private', label: dict.searchToolPrivate || '隐私搜索', active: searchToolPrivate }
    ];
    tools.forEach(tool => {
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'context-menu-item search-tool-menu-item search-tool-option';
      item.setAttribute('role', 'option');
      item.dataset.tool = tool.key;
      item.setAttribute('aria-selected', tool.active ? 'true' : 'false');
      if (tool.active) item.classList.add('selected');
      const iconKind = tool.active ? 'check' : 'none';
      item.dataset.iconKind = iconKind;
      item.innerHTML = iconKind === 'check' ? SEARCH_TOOL_CHECK_SVG : SEARCH_TOOL_ICON_SLOT;
      const name = document.createElement('span');
      name.textContent = tool.label;
      item.appendChild(name);
      searchToolFooter.appendChild(item);
    });

    applySearchToolListMaxHeight();
    searchToolScrollList.scrollTop = prevScrollTop;
    searchToolScrollbarCtrl?.update();
    syncOverflowScroll(searchToolMenu);
  }

  function updateSearchToolMenuMaxHeight() {
    if (!searchToolMenu || !fakebox) return;
    const rect = fakebox.getBoundingClientRect();
    const available = Math.max(180, Math.floor(window.innerHeight - rect.bottom - 22));
    searchToolMenu.style.setProperty('--search-tool-max-height', available + 'px');
  }

  function openSearchToolMenu({ focusItem = false } = {}) {
    if (!searchToolsEnabled || !searchToolMenu || !searchToolBtn) return;
    closeSuggestions();
    updateSearchToolMenuMaxHeight();
    renderSearchToolMenu();
    searchToolMenu.classList.add('active');
    searchToolBtn.classList.add('active');
    searchToolBtn.setAttribute('aria-expanded', 'true');
    searchToolScrollbarCtrl?.update();
    if (searchToolScrollbarCtrl?.canScroll()) searchToolScrollbarCtrl.reveal();
    if (!Storage.get(SEARCH_TOOLS_INTRO_NOTICED_KEY, false) && modalSearchToolsIntro) {
      searchInput?.blur();
      modalSearchToolsIntro.classList.add('active');
      btnSearchToolsIntroOk?.focus({ preventScroll: true });
      return;
    }
    if (focusItem) {
      const items = getFocusableSearchToolItems();
      const target = items.find(el => el.classList.contains('selected')) || items[0];
      target?.focus({ preventScroll: true });
    }
  }

  btnSearchToolsIntroOk?.addEventListener('click', (e) => {
    e.stopPropagation();
    Storage.set(SEARCH_TOOLS_INTRO_NOTICED_KEY, true);
    modalSearchToolsIntro?.classList.remove('active');
    if (e.detail === 0) searchToolBtn?.focus({ preventScroll: true });
  });

  function closeSearchToolMenu({ restoreFocus = false } = {}) {
    if (!searchToolMenu) return;
    const wasActive = searchToolMenu.classList.contains('active');
    searchToolMenu.classList.remove('active');
    searchToolBtn?.classList.remove('active');
    searchToolScrollbarCtrl?.reset();
    searchToolBtn?.setAttribute('aria-expanded', 'false');
    if (restoreFocus && wasActive) searchToolBtn?.focus({ preventScroll: true });
  }

  function applySearchToolsState() {
    fakebox?.classList.toggle('search-tools-enabled', !!searchToolsEnabled);
    if (!searchToolsEnabled) {
      closeSearchToolMenu();
      searchToolEngineIds = [];
      searchToolMultiEngine = false;
      searchToolPrivate = false;
    }
    updateSearchToolPill();
    applySearchPlaceholder();
  }

  if (toggleSearchTools) {
    toggleSearchTools.checked = searchToolsEnabled;
    toggleSearchTools.addEventListener('change', (e) => {
      searchToolsEnabled = e.target.checked;
      Storage.set('ntp_search_tools', searchToolsEnabled);
      applySearchToolsState();
    });
  }

  // 按下加号时不抢走输入框焦点，避免搜索框收起导致按钮位移
  searchToolBtn?.addEventListener('mousedown', (e) => {
    e.preventDefault();
  });

  searchToolBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (searchToolMenu?.classList.contains('active')) closeSearchToolMenu();
    else openSearchToolMenu({ focusItem: e.detail === 0 });
  });

  searchToolBtn?.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      openSearchToolMenu({ focusItem: true });
    }
  });

  searchToolMenu?.addEventListener('mousedown', (e) => {
    e.preventDefault();
  });

  searchToolMenu?.addEventListener('click', (e) => {
    const item = e.target instanceof Element ? e.target.closest('.search-tool-menu-item') : null;
    if (!item || !searchToolMenu.contains(item)) return;
    e.stopPropagation();
    const restoreFocus = e.detail === 0;
    const tool = item.dataset.tool;
    if (tool) {
      if (tool === 'private') {
        searchToolPrivate = !searchToolPrivate;
      } else if (tool === 'multi') {
        searchToolMultiEngine = !searchToolMultiEngine;
        const defaultId = getCurrentEngine().id;
        if (searchToolMultiEngine) {
          if (!searchToolEngineIds.length) searchToolEngineIds = [defaultId];
        } else {
          if (searchToolEngineIds.length > 1) searchToolEngineIds = [searchToolEngineIds[0]];
          if (searchToolEngineIds.length === 1 && searchToolEngineIds[0] === defaultId) {
            searchToolEngineIds = [];
          }
        }
      }
      syncSearchToolMenuSelection();
      if (restoreFocus) searchToolMenu.querySelector(`[data-tool="${tool}"]`)?.focus({ preventScroll: true });
      updateSearchToolPill();
      applySearchPlaceholder();
      return;
    }
    const id = item.dataset.engineId;
    if (!id || !getEngineById(id)) return;
    if (searchToolMultiEngine) {
      const idx = searchToolEngineIds.indexOf(id);
      if (idx >= 0) searchToolEngineIds.splice(idx, 1);
      else searchToolEngineIds.push(id);
    } else {
      searchToolEngineIds = (id === getCurrentEngine().id) ? [] : [id];
    }
    syncSearchToolMenuSelection();
    if (restoreFocus) searchToolMenu.querySelector(`[data-engine-id="${CSS.escape(id)}"]`)?.focus({ preventScroll: true });
    updateSearchToolPill();
    applySearchPlaceholder();
  });

  searchToolMenu?.addEventListener('keydown', (e) => {
    const items = getFocusableSearchToolItems();
    if (!items.length) return;
    const idx = items.indexOf(document.activeElement);
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const step = e.key === 'ArrowDown' ? 1 : -1;
      const next = idx < 0 ? (step > 0 ? 0 : items.length - 1) : (idx + step + items.length) % items.length;
      items[next].focus({ preventScroll: true });
    } else if (e.key === 'Home' || e.key === 'End') {
      e.preventDefault();
      items[e.key === 'Home' ? 0 : items.length - 1].focus({ preventScroll: true });
    } else if (e.key === 'Escape') {
      e.preventDefault();
      closeSearchToolMenu({ restoreFocus: true });
    } else if (e.key === 'Tab') {
      closeSearchToolMenu();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (!searchToolMenu?.classList.contains('active')) return;
    if (modalSearchToolsIntro?.classList.contains('active')) return;
    if (searchToolMenu.contains(document.activeElement)) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeSearchToolMenu({ restoreFocus: true });
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      const items = getFocusableSearchToolItems();
      if (!items.length) return;
      e.preventDefault();
      items[e.key === 'ArrowDown' ? 0 : items.length - 1].focus({ preventScroll: true });
    }
  });

  // 外部指针按下或呼出右键菜单时收起搜索工具菜单（捕获阶段执行，不受控件 stopPropagation 影响；首次引导弹窗激活期间除外）
  function dismissSearchToolMenuOnOutside(e) {
    if (!searchToolMenu?.classList.contains('active')) return;
    if (modalSearchToolsIntro?.classList.contains('active')) return;
    if (e.target instanceof Element && (
      searchToolMenu.contains(e.target) ||
      searchToolBtn?.contains(e.target) ||
      modalSearchToolsIntro?.contains(e.target)
    )) return;
    closeSearchToolMenu();
  }
  document.addEventListener('pointerdown', dismissSearchToolMenuOnOutside, true);
  document.addEventListener('contextmenu', dismissSearchToolMenuOnOutside, true);

  window.addEventListener('resize', () => {
    updateSearchToolPill();
    if (searchToolMenu?.classList.contains('active')) {
      updateSearchToolMenuMaxHeight();
      searchToolScrollbarCtrl?.update();
      syncOverflowScroll(searchToolMenu);
    }
  });

  window.refreshSearchToolUI = function () {
    if (!searchToolsEnabled) return;
    const validIds = new Set(getVisibleEngineList().map(eng => eng.id));
    let filtered = searchToolEngineIds.filter(id => validIds.has(id));
    if (!searchToolMultiEngine && filtered.length === 1 && filtered[0] === getCurrentEngine().id) {
      filtered = [];
    }
    const changed = filtered.length !== searchToolEngineIds.length
      || filtered.some((id, i) => id !== searchToolEngineIds[i]);
    if (changed) {
      searchToolEngineIds = filtered;
    }
    updateSearchToolPill();
    applySearchPlaceholder();
    if (searchToolMenu?.classList.contains('active')) closeSearchToolMenu();
  };

  applySearchToolsState();

  // 当前引擎的主页地址；搜索工具选定引擎时同样生效
  function getEngineHomeUrl() {
    return engineHome(getActiveSearchEngine());
  }

  // 后台新标签页打开链接
  function openInBackgroundTab(url) {
    if (typeof chrome !== 'undefined' && chrome.tabs && typeof chrome.tabs.create === 'function') {
      try {
        chrome.tabs.create({ url, active: false });
        return;
      } catch (e) {}
    }
    window.open(url, '_blank', 'noopener');
  }

  // 执行搜索逻辑；搜索与跳转使用本次选定的引擎，未选时取列表第一项
  function doSearch(queryText = searchInput ? searchInput.value.trim() : '', { background = false } = {}) {
    if (isMultiEngineEmpty()) {
      closeSearchToolMenu();
      closeSuggestions();
      showToast('searchToolSelectEngineFirst', 'info');
      return;
    }
    const query = queryText;
    const engines = getActiveSearchEngines();
    const eng = engines[0];
    closeSearchToolMenu();
    closeSuggestions();

    if (!query) {
      if (!emptySearchHomeEnabled) {
        searchInput?.blur();
        return;
      }
      if (!Storage.get(EMPTY_SEARCH_HOME_NOTICED_KEY, false)) {
        pendingEmptySearchHomeUrl = engineHome(eng);
        pendingEmptySearchHomeBackground = background;
        searchInput?.blur();
        modalEmptySearchHome?.classList.add('active');
        return;
      }
      if (background) {
        openInBackgroundTab(engineHome(eng));
      } else {
        window.location.href = engineHome(eng);
      }
      return;
    }

    if (!searchToolPrivate) saveSearchHistory(query);

    const encoded = encodeURIComponent(query);
    // 内置引擎的地址是查询前缀（如 ...?q=），自定义引擎可能用 %s 占位，两种都要支持
    const buildSearchUrl = (engine) => {
      const tpl = (engine && engine.url) || BUILTIN_ENGINES[0].url;
      return tpl.includes('%s') ? tpl.replace('%s', encoded) : tpl + encoded;
    };
    if (background) {
      engines.forEach(engine => openInBackgroundTab(buildSearchUrl(engine)));
      return;
    }
    const searchUrl = buildSearchUrl(eng);
    engines.slice(1).forEach(extra => openInBackgroundTab(buildSearchUrl(extra)));
    window.location.href = searchUrl;
  }

  // 语言选择与应用初始化
  const savedLang = getSavedLang();
  // 若存的是已下架的语言（例如 zh-WY），回落到"跟随设备"
  const initialLang = (savedLang === 'auto' || i18nData[savedLang]) ? savedLang : 'auto';
  if (selectLanguage) {
    selectLanguage.value = initialLang;
    selectLanguage.addEventListener('change', (e) => {
      const val = e.target.value;
      localStorage.setItem(LANG_KEY, val);
      applyLanguage(val);
    });
  }

  // 初始化应用全页翻译
  applyLanguage(initialLang);

  // 初始化自定义下拉组件
  initCustomSelects();

  // 开关手柄可拖拽
  initSwitchDrag();

  // 初始化悬浮滚动条
  updateSettingsScrollbar();

  // 开关设置行整行可点：点击非子控件区域时切换同行开关
  document.addEventListener('click', (e) => {
    const target = e.target instanceof Element ? e.target : null;
    if (!target) return;
    if (target.closest('.switch-container, .custom-select-wrapper, .custom-select-dropdown, .settings-action-row, button, a, input, label, .tooltip-icon')) return;
    const row = target.closest('.setting-row');
    if (!row || row.closest('.disabled, [inert]')) return;
    const input = row.querySelector(':scope > .switch-container input[type="checkbox"]');
    if (!input || input.disabled) return;
    input.click();
  });

  // 快速链接组：方向键在快捷链接间切换并更新 roving tabindex，Tab 直接跳向添加按钮
  quicklinksElem?.addEventListener('focusin', (e) => {
    const link = e.target instanceof Element ? e.target.closest('.quicklink-item:not(.quicklink-add-btn)') : null;
    if (link) syncQuicklinksTabIndex(link);
  });

  quicklinksElem?.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight' && e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
    if (document.querySelector('.modal-overlay.active, .popover-panel.active, .context-menu.active')) return;
    const links = Array.from(quicklinksElem.querySelectorAll('.quicklink-item:not(.quicklink-add-btn)'));
    const idx = links.indexOf(document.activeElement);
    if (idx < 0 || links.length <= 1) return;

    let nextEl = null;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      const step = e.key === 'ArrowRight' ? 1 : -1;
      nextEl = links[(idx + step + links.length) % links.length];
    } else {
      // 多行时按视觉行垂直跳转，对齐最近水平中心
      const rects = links.map(el => {
        const r = el.getBoundingClientRect();
        return { el, cx: r.left + r.width / 2, cy: r.top + r.height / 2 };
      });
      const visualRows = [];
      rects.forEach(item => {
        const row = visualRows.find(r => Math.abs(r.cy - item.cy) <= 12);
        if (row) row.items.push(item);
        else visualRows.push({ cy: item.cy, items: [item] });
      });
      if (visualRows.length <= 1) return;
      const curItem = rects[idx];
      const curRowIdx = visualRows.findIndex(r => r.items.includes(curItem));
      const step = e.key === 'ArrowDown' ? 1 : -1;
      const targetRow = visualRows[(curRowIdx + step + visualRows.length) % visualRows.length];
      let best = targetRow.items[0];
      let bestDist = Math.abs(best.cx - curItem.cx);
      for (let i = 1; i < targetRow.items.length; i++) {
        const d = Math.abs(targetRow.items[i].cx - curItem.cx);
        if (d < bestDist) {
          best = targetRow.items[i];
          bestDist = d;
        }
      }
      nextEl = best.el;
    }

    if (nextEl) {
      e.preventDefault();
      syncQuicklinksTabIndex(nextEl);
      nextEl.focus({ preventScroll: true });
    }
  });

  // 开关在键盘聚焦时支持回车切换（与空格一致）
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' || e.isComposing) return;
    const target = e.target;
    if (target instanceof HTMLInputElement && target.type === 'checkbox' && target.closest('.switch')) {
      e.preventDefault();
      target.click();
    }
  });
});

// ===== 开关手柄拖拽 =====
// 手柄是 .slider::before 伪元素，没法直接绑事件，所以指针事件由铺满控件的 .slider 接收，
// 再用坐标判断指针是否落在手柄上 —— 只有按到手柄才进入拖动；
// 按在两侧胶囊上则完全不接管，交给 <label> 的默认行为完成普通点击切换。
//
// 起步有阈值（DRAG_THRESHOLD）：pointerdown 时只记下候选，不立刻改状态也不加类，
// 位移超过阈值才真正开始拖。这样手抖、误触、想点击却略微移动一下都不会误拖。
//
// 拖动时把进度写进内联的 --p 驱动手柄位移，松手后移除内联值并由 CSS 原生 transform 过渡收尾。
function initSwitchDrag() {
  const root = document.documentElement;
  if (root.dataset.switchDragReady) return;
  root.dataset.switchDragReady = '1';

  // 位移超过这个像素数才算拖动，否则按点击处理
  const DRAG_THRESHOLD = 5;
  // 手柄命中范围的左右容差：手柄只有 5px 宽，太窄不好按
  const HIT_TOLERANCE = 5;

  // 拖动上下文；未按下时为 null。dragging 为 true 才算真正进入拖动
  let ctx = null;

  // 手柄直径。--thumb-w 是字面量，未注册也能被 getComputedStyle 读到
  // （若值是 calc() 表达式，读取会得到原始表达式串而无法解析）。
  const thumbWidthOf = sw =>
    parseFloat(getComputedStyle(sw).getPropertyValue('--thumb-w')) || 11;

  // 手柄在两端的位置，和样式里的 --thumb-start / --thumb-end 同源。
  // 分开读是因为左右两端可以不同（关闭态向内收、打开态贴边）。
  const thumbStartOf = sw =>
    parseFloat(getComputedStyle(sw).getPropertyValue('--thumb-start')) || 0;
  const thumbEndOf = sw =>
    parseFloat(getComputedStyle(sw).getPropertyValue('--thumb-end')) || 0;

  const scaleOf = (sw, rect) => rect.width / (sw.offsetWidth || rect.width || 1);

  // 当前进度：优先读内联值（拖动中），否则是 CSS 算出来的 0 / 1
  const progressOf = sw => {
    const v = parseFloat(getComputedStyle(sw).getPropertyValue('--p'));
    return Number.isFinite(v) ? v : 0;
  };

  // 手柄在视口坐标下的水平范围（带容差）
  const thumbHitRange = sw => {
    const rect = sw.getBoundingClientRect();
    const scale = scaleOf(sw, rect);
    const thumbPx = thumbWidthOf(sw) * scale;
    const startPx = thumbStartOf(sw) * scale;
    const endPx = thumbEndOf(sw) * scale;
    const travelPx = Math.max(1, rect.width - thumbPx - startPx - endPx);
    const left = rect.left + startPx + progressOf(sw) * travelPx;
    const tol = HIT_TOLERANCE * scale;
    return { left: left - tol, right: left + thumbPx + tol };
  };

  // 由指针位置反推进度（0~1），让手柄中心跟着指针走
  const progressAt = (sw, clientX) => {
    const rect = sw.getBoundingClientRect();
    // 元素可能被 transform: scale() 缩放过：rect 是视口坐标下的尺寸，
    // 而 --thumb-w / --thumb-start / --thumb-end 读到的是原始像素。求出缩放比统一坐标系后再算。
    const scale = scaleOf(sw, rect);
    const thumbPx = thumbWidthOf(sw) * scale;
    const startPx = thumbStartOf(sw) * scale;
    const endPx = thumbEndOf(sw) * scale;
    const travelPx = Math.max(1, rect.width - thumbPx - startPx - endPx);
    const p = (clientX - rect.left - startPx - thumbPx / 2) / travelPx;
    return p < 0 ? 0 : p > 1 ? 1 : p;
  };

  const clearCtx = () => {
    if (ctx) {
      ctx.sw.classList.remove('dragging');
      ctx.sw.style.removeProperty('--p');
    }
    ctx = null;
  };

  document.addEventListener('pointerdown', e => {
    const sw = e.target.closest && e.target.closest('.switch');
    if (!sw) return;
    const input = sw.querySelector('input[type="checkbox"]');
    const slider = sw.querySelector('.slider');
    if (!input || !slider || input.disabled || sw.classList.contains('disabled')) return;
    if (!slider.contains(e.target) && e.target !== slider) return;
    // 只有按在手柄上才接管；按到两侧胶囊则完全不管，让 label 正常切换
    const hit = thumbHitRange(sw);
    if (e.clientX < hit.left || e.clientX > hit.right) return;

    // 阻止 label 默认行为，松手时自行决定是否切换
    e.preventDefault();
    // 只记候选，先不改状态、不加类 —— 要等位移超过阈值才真正进入拖动
    ctx = { sw, input, slider, dragging: false, startX: e.clientX };
    // 捕获指针，拖出控件也能继续跟手；个别环境会抛错，忽略即可
    try { slider.setPointerCapture(e.pointerId); } catch (_) { /* 忽略 */ }
  });

  document.addEventListener('pointermove', e => {
    if (!ctx) return;
    if (!ctx.dragging) {
      // 还没进入拖动：位移不够就当什么都没发生（防抖）
      if (Math.abs(e.clientX - ctx.startX) <= DRAG_THRESHOLD) return;
      ctx.dragging = true;
      ctx.sw.classList.add('dragging');
    }
    ctx.sw.style.setProperty('--p', String(progressAt(ctx.sw, e.clientX)));
  });

  document.addEventListener('pointerup', e => {
    if (!ctx) return;
    const { sw, input, dragging } = ctx;

    if (dragging) {
      // 按最终位置提交：先恢复过渡再移除内联 --p，确保从当前拖放位置平滑过渡到目标端
      const p = progressAt(sw, e.clientX);
      const next = p >= 0.5;
      sw.classList.remove('dragging');
      void sw.offsetWidth;
      ctx = null;
      if (next !== input.checked) {
        input.checked = next;
        // 程序改 checked 不会派发 change，此处补发以触发设置项保存
        input.dispatchEvent(new Event('change', { bubbles: true }));
      }
      sw.style.removeProperty('--p');
    } else {
      // 按下后位移未超过阈值：按点击切换
      clearCtx();
      input.checked = !input.checked;
      input.dispatchEvent(new Event('change', { bubbles: true }));
    }
    // 标记本次指针交互已处理状态，拦截紧随其后的 label 默认 click；若未触发 click 则下一宏任务清理
    root.dataset.switchDragHandled = '1';
    setTimeout(() => { delete root.dataset.switchDragHandled; }, 0);
  });

  document.addEventListener('pointercancel', clearCtx);
  window.addEventListener('blur', clearCtx);

  // 指针交互后浏览器还会补一个 click，而 .slider 在 <label> 内，
  // label 的默认行为会再切换一次（等于把刚设好的状态切回去），这里拦下。
  // 只拦"指针处理过的"那一次：按在胶囊上时我们没接管（不会走上面那条路径），
  // 键盘（Tab + 空格）也不产生 pointer 事件，它们的 label 默认行为都照常生效。
  document.addEventListener('click', e => {
    if (!root.dataset.switchDragHandled) return;
    delete root.dataset.switchDragHandled;
    e.preventDefault();
    e.stopPropagation();
  }, true);
}

// ===== 搜索框提示与「自定义」选项的引擎名同步 =====
// 必须和 applyLanguage / refreshCustomSelects 同级（即在 DOMContentLoaded 回调之外）：
// applyLanguage 内部会调用它们，若定义在回调内部，那边的作用域看不到，会抛 ReferenceError。
// 实现上只读 DOM 与 localStorage，不依赖回调里尚未初始化的模块级变量。

// 当前搜索引擎的展示名：取引擎列表第一项（当前引擎）
function getEngineDisplayName() {
  const eng = (typeof window.getActiveSearchEngine === 'function')
    ? window.getActiveSearchEngine()
    : ((typeof getCurrentEngine === 'function') ? getCurrentEngine() : null);
  return engineName(eng);
}

// 预置图标 id（如 'music-note-2'）→ i18n 键名（presetMusicNote2）
function iconPresetKey(id) {
  return 'preset' + String(id || '').split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join('');
}

// 取当前语言字典（供顶层函数使用）
function currentDict() {
  return i18nData[getResolvedLanguageCode(getSavedLang())] || i18nData['zh-CN'];
}

// 刷新「预置」选项的显示文本，并在触发器上补一个已选图标。
// <option> 只能放文本，所以选项文字固定是"预置"，图形只能画在
// .custom-select-text 里（见下面的 .custom-select-preset-icon）。
// 必须与 applyLanguage / refreshCustomSelects 同级：applyLanguage 内部会调用它，
// 否则切语言时触发器会丢掉那个图标。
function updateIconPresetOption() {
  const sel = document.getElementById('select-icon-mode');
  if (!sel) return;
  const opt = sel.querySelector('option[value="preset"]');
  if (!opt) return;
  const base = currentDict().iconPreset || '预置';
  opt.textContent = base;
  refreshCustomSelects();

  const textEl = sel.closest('.custom-select-wrapper')?.querySelector('.custom-select-text');
  if (!textEl) return;
  textEl.querySelector('.custom-select-preset-icon')?.remove();
  const id = iconPresetId || '';
  if (sel.value !== 'preset' || !id) return;
  const body = quicklinkPresetBody(id, iconPresetStyle);
  if (!body) return;
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', 'custom-select-preset-icon');
  svg.setAttribute('viewBox', '0 -960 960 960');
  svg.setAttribute('aria-hidden', 'true');
  svg.innerHTML = body;
  textEl.appendChild(svg);
}

// 通用单行文本超宽滚动：自动包裹 .marquee-inner，测量溢出后应用来回滚动动画
const OVERFLOW_SCROLL_SELECTOR = [
  '.theme-option-label',
  '.preset-card-label',
  '.custom-select-text',
  '.custom-select-option',
  '.quicklink-title',
  '.suggestion-text',
  '.context-menu-item > span:last-child',
  '#fakebox #placeholder'
].join(', ');

const MARQUEE_PAUSE_SECONDS = 2;
const MARQUEE_SPEED_PX_PER_SEC = 60;
const marqueeKeyframeCache = new Set();

// 按固定首尾停顿占比生成并缓存成对的滚动/渐隐关键帧
function ensureMarqueeKeyframes(pausePct) {
  const key = String(Math.round(pausePct * 10));
  const scrollName = `text-overflow-scroll-${key}`;
  const fadeName = `text-overflow-fade-${key}`;
  if (marqueeKeyframeCache.has(key)) return { scrollName, fadeName };
  marqueeKeyframeCache.add(key);

  let styleEl = document.getElementById('marquee-keyframes-style');
  if (!styleEl) {
    styleEl = document.createElement('style');
    styleEl.id = 'marquee-keyframes-style';
    document.head.appendChild(styleEl);
  }
  const half = Number((pausePct / 2).toFixed(2));
  const movePct = Number(((100 - pausePct * 2) / 2).toFixed(2));
  const p0 = half;
  const p1 = Number((half + movePct).toFixed(2));
  const p2 = Number((p1 + pausePct).toFixed(2));
  const p3 = Number((100 - half).toFixed(2));
  const ft = Number(Math.min(2, movePct * 0.2).toFixed(2));
  const f1 = Number((p0 + ft).toFixed(2));
  const f2 = Number((p1 - ft).toFixed(2));
  const f3 = Number((p2 + ft).toFixed(2));
  const f4 = Number((p3 - ft).toFixed(2));

  styleEl.appendChild(document.createTextNode(
    `@keyframes ${scrollName}{` +
      `0%,${p0}%{transform:translateX(0);}` +
      `${p1}%,${p2}%{transform:translateX(calc(-1 * var(--marquee-x, 0px)));}` +
      `${p3}%,100%{transform:translateX(0);}` +
    `}` +
    `@keyframes ${fadeName}{` +
      `0%,${p0}%{--fade-l:0px;--fade-r:8px;}` +
      `${f1}%,${f2}%{--fade-l:8px;--fade-r:8px;}` +
      `${p1}%,${p2}%{--fade-l:8px;--fade-r:0px;}` +
      `${f3}%,${f4}%{--fade-l:8px;--fade-r:8px;}` +
      `${p3}%,100%{--fade-l:0px;--fade-r:8px;}` +
    `}`
  ));
  return { scrollName, fadeName };
}

function syncOverflowScroll(root) {
  const scope = root && root.querySelectorAll ? root : document;
  scope.querySelectorAll(OVERFLOW_SCROLL_SELECTOR).forEach(el => {
    if (el.clientWidth === 0) return;
    // 下拉选项自身带背景色与内边距，单独包一层 .marquee-clip 以免遮罩裁切悬停底色
    const needsClip = el.classList.contains('custom-select-option');
    let clip = needsClip ? el.querySelector(':scope > .marquee-clip') : el;
    let inner = clip ? clip.querySelector(':scope > .marquee-inner') : null;
    if (!inner) {
      if (el.children.length > 0) return;
      const text = el.textContent;
      if (!text) return;
      inner = document.createElement('span');
      inner.className = 'marquee-inner';
      inner.textContent = text;
      el.textContent = '';
      if (needsClip) {
        clip = document.createElement('span');
        clip.className = 'marquee-clip';
        clip.appendChild(inner);
        el.appendChild(clip);
      } else {
        el.appendChild(inner);
      }
    }
    const availWidth = clip.clientWidth;
    const overflow = inner.scrollWidth - availWidth;
    if (overflow > 1) {
      const move = Math.max(0.5, overflow / MARQUEE_SPEED_PX_PER_SEC);
      const total = MARQUEE_PAUSE_SECONDS * 2 + move * 2;
      const pausePct = Math.min(45, Math.max(1, Number(((MARQUEE_PAUSE_SECONDS / total) * 100).toFixed(1))));
      const { scrollName, fadeName } = ensureMarqueeKeyframes(pausePct);
      clip.style.setProperty('--marquee-dur', total.toFixed(2) + 's');
      clip.style.setProperty('--marquee-fade-name', fadeName);
      inner.style.setProperty('--marquee-scroll-name', scrollName);
      inner.style.setProperty('--marquee-x', (overflow + 1) + 'px');
      clip.classList.add('is-overflowing');
      inner.classList.add('overflowing');
    } else {
      clip.classList.remove('is-overflowing');
      clip.style.removeProperty('--marquee-dur');
      clip.style.removeProperty('--marquee-fade-name');
      inner.classList.remove('overflowing');
      inner.style.removeProperty('--marquee-scroll-name');
      inner.style.removeProperty('--marquee-x');
    }
  });
}

// 搜索框提示文本：把模板里的 {name} 换成当前引擎名。
// 必须排在 applyLanguage 的 data-i18n 扫描之后，否则模板会被原样写进 DOM
// 4 月 1 日愚人节：整日使用彩蛋文案（优先级高于"今晚"）。
// 注意 getMonth() 从 0 开始，所以 4 月是 3。
function isAprilFools() {
  const now = new Date();
  return now.getMonth() === 3 && now.getDate() === 1;
}

// 19:40 – 次日 04:00 之间算"今晚"；04:00 整点起回到"今天"。
// 只在页面加载 / 切换语言 / 切换引擎时求值，不做实时轮询。
function isTonight() {
  const now = new Date();
  const h = now.getHours(), m = now.getMinutes();
  if (h < 4) return true;                 // 00:00 – 03:59
  if (h > 19) return true;                // 20:00 – 23:59
  return h === 19 && m >= 40;             // 19:40 – 19:59
}

function applySearchPlaceholder() {
  const el = document.getElementById('placeholder');
  if (!el) return;
  const dict = currentDict();
  const toolState = (typeof window.getSearchToolPlaceholderState === 'function')
    ? window.getSearchToolPlaceholderState()
    : { enabled: false, multiEngine: false, isTempEngine: false };
  const aprilFools = isAprilFools() && dict.searchPlaceholderAprilFool;
  const tonight = isTonight();

  let plainText = '';
  const inner = document.createElement('span');
  inner.className = 'marquee-inner';

  if (toolState.multiEngineEmpty && dict.searchToolSelectEngineFirst) {
    plainText = String(dict.searchToolSelectEngineFirst);
    inner.textContent = plainText;
  } else if (aprilFools) {
    plainText = String(dict.searchPlaceholderAprilFool);
    inner.textContent = plainText;
  } else if (toolState.multiEngine) {
    const tpl = (tonight && dict.searchPlaceholderMultiNight) || dict.searchPlaceholderMulti || dict.searchPlaceholder;
    if (!tpl) return;
    plainText = String(tpl);
    inner.textContent = plainText;
  } else if (toolState.isTempEngine && dict.searchPlaceholderTemp && dict.searchPlaceholderTempWord) {
    const engineLabel = getEngineDisplayName();
    const tempWord = String(dict.searchPlaceholderTempWord);
    plainText = String(dict.searchPlaceholderTemp)
      .replace('{name}', () => engineLabel)
      .replace('{time}', () => tempWord);
    inner.textContent = plainText;
  } else {
    // 优先级：愚人节彩蛋 > 今晚 > 今天；任一模板缺失都会自动回退，不会出现空白
    const tpl = (tonight && dict.searchPlaceholderNight) || dict.searchPlaceholder;
    if (!tpl) return;
    plainText = String(tpl).replace('{name}', () => getEngineDisplayName());
    inner.textContent = plainText;
  }

  el.textContent = '';
  el.appendChild(inner);
  const fakebox = document.getElementById('fakebox');
  if (fakebox) {
    fakebox.setAttribute('aria-label', plainText);
    syncOverflowScroll(fakebox);
  }
}

// 语言切换后重绘引擎列表与自定义下拉
function updateCustomEngineOption() {
  if (typeof renderSearchEngineSelect === 'function') renderSearchEngineSelect();
  if (typeof renderEngineList === 'function') renderEngineList();
  if (typeof refreshCustomSelects === 'function') refreshCustomSelects();
}
