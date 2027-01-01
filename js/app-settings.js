// 设置面板：DOM 引用、二级页切换、键盘导航、悬浮滚动条、更新提示与关于弹窗
// DOM元素引用
const btnSettings = document.getElementById('settings');
const popoverSettings = document.getElementById('popover-settings');
const settingsUpdateCard = document.getElementById('settings-update-card');
const settingsUpdateLink = document.getElementById('settings-update-link');
const settingsUpdateClose = document.getElementById('settings-update-close');
const settingsRestoreCard = document.getElementById('settings-restore-card');
const settingsRestoreAction = document.getElementById('settings-restore-action');
const settingsRestoreClose = document.getElementById('settings-restore-close');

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
    const groupEl = el.closest('.segmented-control, .md-preset-grid, .setting-row, .engine-list-item, #wallpaper-file-row, .settings-notice-card');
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

// ===== 设置面板的恢复配置提示 =====
// 未点关闭或完成恢复前一直显示，关闭后不再出现；重置配置或引导后会再次出现
const RESTORE_PROMPT_DISMISSED_KEY = 'ntp_restore_prompt_dismissed';

function syncRestorePromptCard() {
  if (!settingsRestoreCard) return;
  const shouldShow = !Storage.get(RESTORE_PROMPT_DISMISSED_KEY, false);
  if (settingsRestoreCard.hidden === !shouldShow) return;
  settingsRestoreCard.hidden = !shouldShow;
  if (popoverSettings?.classList.contains('active')) updateSettingsScrollbar();
}

function markRestorePromptDismissed() {
  Storage.set(RESTORE_PROMPT_DISMISSED_KEY, true);
  if (settingsRestoreCard) settingsRestoreCard.hidden = true;
  if (popoverSettings?.classList.contains('active')) updateSettingsScrollbar();
}

settingsRestoreClose?.addEventListener('click', () => {
  markRestorePromptDismissed();
  if (document.activeElement === settingsRestoreClose) {
    const nextFocus = popoverSettings?.querySelector(':scope > .settings-content .settings-action-row');
    (nextFocus || btnSettings)?.focus({ preventScroll: true });
  }
});

settingsRestoreAction?.addEventListener('click', () => {
  popoverSettings?.classList.remove('active');
  openRestoreConfigFlow();
});

syncRestorePromptCard();

// ===== 设置面板与关于弹窗的更新提示 =====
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
let latestUpdateVersion = '';

async function refreshUpdateNotice() {
  if (updateNotice) updateNotice.style.display = 'none';   // 先隐藏，避免上次结果残留

  // 仅在存在未忽略的新版本时展示提示，检查失败或无更新时保持隐藏
  const result = await checkForUpdate();
  const shouldShowUpdate = Boolean(result?.hasUpdate) && getSkippedUpdateVersion() !== result.latest;
  latestUpdateVersion = shouldShowUpdate ? result.latest : '';

  if (settingsUpdateCard) {
    settingsUpdateCard.hidden = !shouldShowUpdate;
    if (shouldShowUpdate) settingsUpdateLink.href = result.url;
    if (popoverSettings?.classList.contains('active')) updateSettingsScrollbar();
  }
  if (!shouldShowUpdate || !updateNotice) return;

  updateVersionText.textContent = result.latest;
  updateDownloadBtn.href = result.url;
  updateNotice.style.display = 'flex';
}

// 忽略该版本并收起设置与关于两处更新提示
function dismissUpdateNotice(version) {
  const fromClose = Boolean(settingsUpdateClose && document.activeElement === settingsUpdateClose);
  if (version) Storage.set(UPDATE_SKIP_KEY, { date: getLocalDateStr(), version });
  if (updateNotice) updateNotice.style.display = 'none';
  if (settingsUpdateCard) settingsUpdateCard.hidden = true;
  if (popoverSettings?.classList.contains('active')) updateSettingsScrollbar();
  if (fromClose) {
    const nextFocus = popoverSettings?.querySelector(':scope > .settings-content .settings-action-row');
    (nextFocus || btnSettings)?.focus({ preventScroll: true });
  }
}

// 「暂时忽略」：记录今天已忽略该版本并收起提示框
updateSkipBtn?.addEventListener('click', () => {
  dismissUpdateNotice((updateVersionText?.textContent || '').trim().split(' ')[0]);
});

settingsUpdateClose?.addEventListener('click', () => {
  dismissUpdateNotice(latestUpdateVersion);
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
