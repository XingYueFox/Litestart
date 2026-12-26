// 搜索工具与页面初始化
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
