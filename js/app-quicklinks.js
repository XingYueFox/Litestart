// 快速链接渲染与拖拽排序、Toast 提示、拖入链接保存与右键菜单

// 应用快速链接位置（"底部"模式会强制一行并锁定数量下拉）
applyQuicklinkPosition();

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
  const labelText = currentDict().addQuicklink || '添加快速链接';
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
    const dict = currentDict();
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
  const isExtensionEnv = typeof chrome !== 'undefined' && Boolean(chrome.runtime && chrome.runtime.id);
  let snapshot = (wallpaperSnapshot && wallpaperSnapshot.sourceUrl === url) ? wallpaperSnapshot : null;
  if (!snapshot && isExtensionEnv && isOnlineImageWallpaper(customWallpaperData)) {
    if (await requestWallpaperHostPermission(url)) {
      snapshot = await getWallpaperSnapshot(url);
    }
  }
  if (snapshot) {
    const mime = snapshot.blob.type || 'image/jpeg';
    const objUrl = URL.createObjectURL(snapshot.blob);
    const a = document.createElement('a');
    a.href = objUrl;
    a.download = wallpaperFilename(url, mime);
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(objUrl), 5000);
    return;
  }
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
