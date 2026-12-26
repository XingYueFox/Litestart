// 预置图标面板、快速链接弹窗、搜索历史与搜索联想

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
