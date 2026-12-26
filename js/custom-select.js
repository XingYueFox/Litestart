// 自定义下拉菜单（Custom Select）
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
