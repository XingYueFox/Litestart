// 搜索引擎列表数据、渲染与列表事件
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
