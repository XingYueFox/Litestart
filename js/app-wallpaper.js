// 页面设置状态、搜索引擎初始化、背景显隐与壁纸渲染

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
  const promise = hasWallpaperHostPermission(sourceUrl)
    .then(hasPermission => {
      if (!hasPermission) return null;
      return fetch(sourceUrl)
        .then(res => {
          if (!res.ok) throw new Error('HTTP ' + res.status);
          return res.blob();
        })
        .then(blob => {
          if (!wallpaperSnapshotRequest || wallpaperSnapshotRequest.token !== token) return null;
          const objectUrl = URL.createObjectURL(blob);
          wallpaperSnapshot = { sourceUrl, blob, objectUrl };
          return wallpaperSnapshot;
        });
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

// 扩展环境检查是否已获得壁纸站点的读取权限；网页环境不受扩展权限限制
function hasWallpaperHostPermission(url) {
  return new Promise((resolve) => {
    if (typeof chrome === 'undefined' || !chrome.permissions || typeof chrome.permissions.contains !== 'function') {
      resolve(true);
      return;
    }
    try {
      const u = new URL(url);
      if (u.protocol !== 'http:' && u.protocol !== 'https:') {
        resolve(false);
        return;
      }
      chrome.permissions.contains({ origins: [u.origin + '/*'] }, (granted) => {
        void chrome.runtime.lastError;
        resolve(!!granted);
      });
    } catch (e) {
      resolve(false);
    }
  });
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
// 首屏前同步写入仅依赖 localStorage 的背景开关类，避免等 IndexedDB 期间底色跳变
document.body.classList.toggle('bg-enabled', !!bgEnabled);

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
  applyMdColor();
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

// 应用增强元素可见性与边角晕影（首屏前同步写入仅依赖 localStorage 的标记）
applyEnhancedVisibility();
applyBgVignette();
