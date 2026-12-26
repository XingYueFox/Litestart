// 全局常量、Logo、语言应用、工具提示、本地存储、版本检查与通用界面工具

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

// 取当前语言字典
function currentDict() {
  return i18nData[getResolvedLanguageCode(getSavedLang())] || i18nData['zh-CN'];
}

// 刷新「预置」选项的显示文本，并在触发器上补一个已选图标。
// <option> 只能放文本，所以选项文字固定是"预置"，图形画在 .custom-select-text 里。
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
