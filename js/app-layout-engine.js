// 布局切换与预设、顶栏按钮隐藏、自定义搜索引擎弹窗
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
