// 重置与备份恢复弹窗、本地与在线壁纸应用、壁纸来源切换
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
  'ntp_time_format',
  'ntp_hide_header_buttons',
  'ntp_show_logo',
  'ntp_show_add_button',
  'ntp_add_button_notice_muted',
  'ntp_restore_prompt_dismissed',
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
  'ntp_restore_prompt_dismissed',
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
  syncRestorePromptCard();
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

function openRestoreConfigFlow() {
  modalRestoreWarn?.classList.add('active');
}

function runManageProfilesAction() {
  if (manageSelectedAction === 'import') {
    // 先弹风险提示，用户点「继续」才打开文件选择器
    openRestoreConfigFlow();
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
      markRestorePromptDismissed();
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
