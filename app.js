(function (global) {
  'use strict';

  const MonAuth = global.MonAuth;
  if (!MonAuth) return;

  /* ==========================================================================
     Constants & Shared Formatters
     ========================================================================== */
  const METRIC_LABELS = Object.freeze({
    total: 'Total',
    uh: 'UH',
    transport: 'Transport',
    penginapan: 'Penginapan 30%',
    representatif: 'Representatif',
    durasi: 'Durasi',
    count: 'Perjadin'
  });

  const MONTH_ORDER = Object.freeze([
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ]);

  const MONTHS_ID = Object.freeze([
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ]);

  const DAYS_ID = Object.freeze([
    'Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'
  ]);

  const MONTH_EN_TO_IDX = Object.freeze({
    jan: 0, feb: 1, mar: 2, apr: 3, mei: 4, may: 4,
    jun: 5, jul: 6, agu: 7, aug: 7, sep: 8, okt: 9, oct: 9,
    nov: 10, des: 11, dec: 11
  });

  const MONTH_ID_MAP = Object.freeze({
    January: 'Januari', February: 'Februari', March: 'Maret', April: 'April',
    May: 'Mei', June: 'Juni', July: 'Juli', August: 'Agustus',
    September: 'September', October: 'Oktober', November: 'November', December: 'Desember'
  });

  const ICONS = Object.freeze({
    eyeOpen: '<svg class="ui-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/></svg>',
    eyeClosed: '<svg class="ui-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/></svg>',
    calendar: '<svg class="ui-icon" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></svg>',
    table: '<svg class="ui-icon" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M3 15h18"/><path d="M9 9v12"/></svg>',
    menu: '<svg class="ui-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg>',
    calendarDays: '<svg class="ui-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/><path d="M8 18h.01"/><path d="M12 18h.01"/><path d="M16 18h.01"/></svg>',
    home: '<svg class="ui-icon" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>',
    refresh: '<svg class="ui-icon" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/></svg>',
    power: '<svg class="ui-icon" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2v10"/><path d="M18.4 6.6a9 9 0 1 1-12.77.04"/></svg>',
    user: '<svg class="ui-icon" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
    users: '<svg class="ui-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    plane: '<svg class="ui-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg>',
    wallet: '<svg class="ui-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/></svg>',
    search: '<svg class="ui-icon" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
    closeSm: '<svg class="ui-icon" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
    closeMd: '<svg class="ui-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
    chevLeft: '<svg class="ui-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>',
    chevRight: '<svg class="ui-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>',
    sortBoth: '<svg class="ui-icon sort-svg" viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/></svg>',
    sortAsc: '<svg class="ui-icon sort-svg" viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 15-6-6-6 6"/></svg>',
    sortDesc: '<svg class="ui-icon sort-svg" viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
    edit: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>',
    trash: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>',
    sun: '<svg class="theme-icon theme-icon-sun" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2"/><path d="M12 19.5v2"/><path d="m5.28 5.28 1.42 1.42"/><path d="m17.3 17.3 1.42 1.42"/><path d="M2.5 12h2"/><path d="M19.5 12h2"/><path d="m5.28 18.72 1.42-1.42"/><path d="m17.3 6.7 1.42-1.42"/></svg>',
    moon: '<svg class="theme-icon theme-icon-moon" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>'
  });

  const NUM_FMT = new Intl.NumberFormat('id-ID');
  const ESC_MAP = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

  const escapeHtml = (str) => String(str == null ? '' : str).replace(/[&<>"']/g, ch => ESC_MAP[ch]);

  const THEME_STORAGE_KEY = 'monperjadin_theme';

  function getSavedTheme() {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch (_e) {}
    return 'light';
  }

  function applyTheme(theme) {
    const resolved = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', resolved);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, resolved);
    } catch (_e) {}
    document.querySelectorAll('.theme-toggle-btn').forEach(btn => {
      const isDark = resolved === 'dark';
      btn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
      btn.setAttribute('title', isDark ? 'Ganti ke mode terang' : 'Ganti ke mode gelap');
      btn.classList.toggle('is-dark', isDark);
    });
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    applyTheme(current === 'dark' ? 'light' : 'dark');
  }

  function buildThemeToggleHtml(idAttr = 'themeToggleBtn') {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    return `<button type="button" class="theme-toggle-btn${isDark ? ' is-dark' : ''}" id="${idAttr}" data-action="toggle-theme" role="switch" aria-checked="${isDark ? 'true' : 'false'}" aria-label="Ganti tema gelap atau terang" title="${isDark ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'}">
      <span class="theme-toggle-track" aria-hidden="true">
        <span class="theme-toggle-thumb"></span>
        <span class="theme-toggle-slot theme-toggle-slot-sun">${ICONS.sun}</span>
        <span class="theme-toggle-slot theme-toggle-slot-moon">${ICONS.moon}</span>
      </span>
    </button>`;
  }

  applyTheme(getSavedTheme());
  const formatNumber = (val) => (!val || Number(val) === 0) ? '-' : NUM_FMT.format(Number(val));
  const formatGroupLabel = (dim, key) => (dim === 'helperMonth' && MONTH_ID_MAP[key]) ? MONTH_ID_MAP[key] : key;

  /* ==========================================================================
     Application State
     ========================================================================== */
  const state = {
    route: '',
    rawData: [],
    isFetching: false,
    isLoggingIn: false,
    toastTimer: null,
    // Rekap state
    tripsByParticipant: new Map(),
    currentModalParticipant: null,
    activeEditTrip: null,
    activeDeleteTrip: null,
    sortState: { type: 'nama', colKey: null, metric: null, dir: 'asc' },
    rekapSearch: '',
    rekapColDim: 'helperMonth',
    rekapShowNip: true,
    rekapMetrics: new Set(),
    rekapMobileColumnsOpen: false,
    // Calendar state
    parsedTrips: [],
    calendarViewMode: 'daily',
    calendarActiveDate: normalizeDate(new Date()),
    calendarDateInitialized: false,
    calendarSearch: '',
    calendarLokus: ''
  };

  /* ==========================================================================
     Date & Utility Helpers
     ========================================================================== */
  function normalizeDate(d) {
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
  }

  function dateToKey(d) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function formatIndoDate(d, includeDay = false) {
    const base = `${d.getDate()} ${MONTHS_ID[d.getMonth()]} ${d.getFullYear()}`;
    return includeDay ? `${DAYS_ID[d.getDay()]}, ${base}` : base;
  }

  function getMondayOfWeek(d) {
    const diff = (d.getDay() + 6) % 7;
    return new Date(d.getFullYear(), d.getMonth(), d.getDate() - diff);
  }

  function parseDateFlexible(str) {
    if (!str) return null;
    const s = String(str).trim();

    const isoMatch = s.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})/);
    if (isoMatch) return new Date(Number(isoMatch[1]), Number(isoMatch[2]) - 1, Number(isoMatch[3]));

    const dmyMatch = s.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})/);
    if (dmyMatch) return new Date(Number(dmyMatch[3]), Number(dmyMatch[2]) - 1, Number(dmyMatch[1]));

    const textMatch = s.match(/^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})/);
    if (textMatch) {
      const prefix = textMatch[2].toLowerCase().slice(0, 3);
      if (prefix in MONTH_EN_TO_IDX) {
        return new Date(Number(textMatch[3]), MONTH_EN_TO_IDX[prefix], Number(textMatch[1]));
      }
    }

    const fallback = new Date(s);
    return isNaN(fallback.getTime()) ? null : normalizeDate(fallback);
  }

  function parseDateTimestamp(str) {
    const parsed = parseDateFlexible(str);
    return parsed ? parsed.getTime() : Number.MAX_SAFE_INTEGER;
  }

  function toIsoInputDate(str) {
    if (!str) return '';
    const s = String(str).trim();
    const iso = s.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})/);
    if (iso) {
      return `${iso[1]}-${String(iso[2]).padStart(2, '0')}-${String(iso[3]).padStart(2, '0')}`;
    }
    const dmy = s.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})/);
    if (dmy) {
      return `${dmy[3]}-${String(dmy[2]).padStart(2, '0')}-${String(dmy[1]).padStart(2, '0')}`;
    }
    return '';
  }

  function setHidden(el, hidden) {
    if (!el) return;
    const isHidden = Boolean(hidden);
    el.classList.toggle('is-hidden', isHidden);
    if (el._customWrap) {
      el._customWrap.classList.toggle('is-hidden', isHidden);
      if (isHidden) {
        closeCustomSelect(el._customWrap);
      }
    }
  }

  /* ==========================================================================
     Beautified Custom Select Dropdowns (CSP-Safe, Synced with Native <select>)
     ========================================================================== */
  let activeCustomSelectWrap = null;
  let customSelectDocBound = false;

  function closeCustomSelect(wrap) {
    if (!wrap) return;
    wrap.classList.remove('is-open');
    const trigger = wrap.querySelector('.custom-select-trigger');
    if (trigger) trigger.setAttribute('aria-expanded', 'false');
    if (activeCustomSelectWrap === wrap) {
      activeCustomSelectWrap = null;
    }
  }

  function closeAllCustomSelects(exceptWrap = null) {
    document.querySelectorAll('.custom-select-wrap.is-open').forEach(w => {
      if (w !== exceptWrap) closeCustomSelect(w);
    });
  }

  function openCustomSelect(wrap) {
    if (!wrap || wrap.classList.contains('is-disabled')) return;
    closeAllCustomSelects(wrap);
    wrap.classList.add('is-open');
    activeCustomSelectWrap = wrap;
    const trigger = wrap.querySelector('.custom-select-trigger');
    const menu = wrap.querySelector('.custom-select-menu');
    if (trigger) trigger.setAttribute('aria-expanded', 'true');
    if (menu) {
      menu.classList.remove('align-right');
      const rect = menu.getBoundingClientRect();
      if (rect.right > window.innerWidth - 12) {
        menu.classList.add('align-right');
      }
      const selectedBtn = menu.querySelector('.custom-select-option.is-selected');
      if (selectedBtn && typeof selectedBtn.scrollIntoView === 'function') {
        selectedBtn.scrollIntoView({ block: 'nearest' });
      }
    }
  }

  function syncCustomSelect(selectEl) {
    if (!selectEl || !selectEl._customWrap) return;
    const wrap = selectEl._customWrap;
    const valueSpan = wrap.querySelector('.custom-select-value');
    const menu = wrap.querySelector('.custom-select-menu');
    const trigger = wrap.querySelector('.custom-select-trigger');
    const options = Array.from(selectEl.options || []);
    const selectedOpt = options.find(o => o.selected) || options[0];

    if (valueSpan) {
      valueSpan.textContent = selectedOpt ? selectedOpt.textContent : '';
    }
    if (trigger) {
      trigger.disabled = Boolean(selectEl.disabled);
    }
    wrap.classList.toggle('is-disabled', Boolean(selectEl.disabled));
    wrap.classList.toggle('is-hidden', selectEl.classList.contains('is-hidden'));

    if (!menu) return;
    menu.innerHTML = '';
    options.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'custom-select-option';
      btn.setAttribute('role', 'option');
      btn.dataset.value = opt.value;
      const isSelected = opt.value === selectEl.value;
      if (isSelected) {
        btn.classList.add('is-selected');
        btn.setAttribute('aria-selected', 'true');
      } else {
        btn.setAttribute('aria-selected', 'false');
      }
      if (opt.disabled) {
        btn.disabled = true;
      }

      const labelSpan = document.createElement('span');
      labelSpan.className = 'custom-select-option-label';
      labelSpan.textContent = opt.textContent;
      btn.appendChild(labelSpan);

      if (isSelected) {
        const checkSpan = document.createElement('span');
        checkSpan.className = 'custom-select-option-check';
        checkSpan.setAttribute('aria-hidden', 'true');
        checkSpan.innerHTML = '<svg class="ui-icon" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>';
        btn.appendChild(checkSpan);
      }

      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (opt.disabled) return;
        const changed = selectEl.value !== opt.value;
        selectEl.value = opt.value;
        syncCustomSelect(selectEl);
        closeCustomSelect(wrap);
        if (trigger) trigger.focus();
        if (changed) {
          selectEl.dispatchEvent(new Event('change', { bubbles: true }));
        }
      });

      menu.appendChild(btn);
    });
  }

  function initCustomSelect(selectEl) {
    if (!selectEl) return;
    if (selectEl._customWrap) {
      syncCustomSelect(selectEl);
      return;
    }

    if (!customSelectDocBound) {
      customSelectDocBound = true;
      document.addEventListener('click', (e) => {
        if (activeCustomSelectWrap && !activeCustomSelectWrap.contains(e.target)) {
          closeCustomSelect(activeCustomSelectWrap);
        }
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && activeCustomSelectWrap) {
          const trigger = activeCustomSelectWrap.querySelector('.custom-select-trigger');
          closeCustomSelect(activeCustomSelectWrap);
          if (trigger) trigger.focus();
        }
      });
    }

    const wrap = document.createElement('div');
    wrap.className = 'custom-select-wrap';
    if (selectEl.classList.contains('is-hidden')) {
      wrap.classList.add('is-hidden');
    }

    selectEl.parentNode.insertBefore(wrap, selectEl);
    wrap.appendChild(selectEl);
    selectEl.classList.add('custom-select-native');
    selectEl.tabIndex = -1;
    selectEl.setAttribute('aria-hidden', 'true');

    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'custom-select-trigger';
    trigger.setAttribute('aria-haspopup', 'listbox');
    trigger.setAttribute('aria-expanded', 'false');
    const ariaLabel = selectEl.getAttribute('aria-label');
    if (ariaLabel) {
      trigger.setAttribute('aria-label', ariaLabel);
    }

    const valueSpan = document.createElement('span');
    valueSpan.className = 'custom-select-value';

    const arrowSpan = document.createElement('span');
    arrowSpan.className = 'custom-select-arrow';
    arrowSpan.setAttribute('aria-hidden', 'true');
    arrowSpan.innerHTML = '<svg class="ui-icon" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>';

    trigger.appendChild(valueSpan);
    trigger.appendChild(arrowSpan);

    const menu = document.createElement('div');
    menu.className = 'custom-select-menu';
    menu.setAttribute('role', 'listbox');

    wrap.appendChild(trigger);
    wrap.appendChild(menu);

    selectEl._customWrap = wrap;

    if (selectEl.id) {
      const associatedLabel = document.querySelector(`label[for="${selectEl.id}"]`);
      if (associatedLabel && !associatedLabel._customSelectBound) {
        associatedLabel._customSelectBound = true;
        associatedLabel.addEventListener('click', (e) => {
          e.preventDefault();
          trigger.focus();
          if (wrap.classList.contains('is-open')) {
            closeCustomSelect(wrap);
          } else {
            openCustomSelect(wrap);
          }
        });
      }
    }

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      if (wrap.classList.contains('is-open')) {
        closeCustomSelect(wrap);
      } else {
        openCustomSelect(wrap);
      }
    });

    trigger.addEventListener('keydown', (e) => {
      const optBtns = Array.from(menu.querySelectorAll('.custom-select-option:not(:disabled)'));
      if (!optBtns.length) return;
      const currentIdx = optBtns.findIndex(b => b.classList.contains('is-selected'));

      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (!wrap.classList.contains('is-open')) {
          openCustomSelect(wrap);
          return;
        }
        const delta = e.key === 'ArrowDown' ? 1 : -1;
        const nextIdx = (currentIdx + delta + optBtns.length) % optBtns.length;
        optBtns[nextIdx].click();
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (wrap.classList.contains('is-open')) {
          closeCustomSelect(wrap);
        } else {
          openCustomSelect(wrap);
        }
      }
    });

    selectEl.addEventListener('change', () => {
      syncCustomSelect(selectEl);
    });

    const observer = new MutationObserver(() => {
      syncCustomSelect(selectEl);
    });
    observer.observe(selectEl, { childList: true, attributes: true, attributeFilter: ['disabled'] });

    syncCustomSelect(selectEl);
  }

  function enhanceAllSelects(rootEl = document) {
    rootEl.querySelectorAll('select').forEach(sel => initCustomSelect(sel));
  }

  function showToast(message, type = 'info') {
    const toast = document.getElementById('toastBanner');
    if (!toast) return;
    toast.textContent = message;
    toast.className = `toast-banner show ${type}`;
    if (state.toastTimer) clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 3600);
  }

  function renderUserBadge(session) {
    const badge = document.getElementById('userRoleBadge');
    if (!badge || !session) return;
    const roleText = session.isAdmin ? 'Admin' : 'Viewer';
    badge.className = `user-role-badge ${session.isAdmin ? 'is-admin' : 'is-viewer'}`;
    badge.innerHTML = `${ICONS.user}<strong>${escapeHtml(session.username)}</strong> <span>(${roleText})</span>`;
  }

  /* ==========================================================================
     SPA Hash Router & Auth Guard
     ========================================================================== */
  function parseHashRoute() {
    const rawHash = (global.location.hash || '').replace(/^#\/?/, '').trim().toLowerCase();
    if (rawHash === 'kalender' || rawHash === 'calendar') return 'kalender';
    if (rawHash === 'rekap') return 'rekap';
    if (rawHash === 'login') return 'login';
    return '';
  }

  function navigateTo(route, replace = false) {
    const targetHash = `#/${route}`;
    if (global.location.hash !== targetHash) {
      if (replace && global.history && typeof global.history.replaceState === 'function') {
        global.history.replaceState(null, '', targetHash);
      } else {
        global.location.hash = targetHash;
        return;
      }
    }
    syncRoute();
  }

  function syncRoute() {
    const session = MonAuth.getSession();
    const requested = parseHashRoute();

    if (!session) {
      resetTransientState();
      if (requested !== 'login') {
        navigateTo('login', true);
        return;
      }
      if (state.route !== 'login') {
        state.route = 'login';
        mountLoginView();
      }
      return;
    }

    const target = (requested === 'kalender') ? 'kalender' : 'rekap';
    if (requested !== target) {
      navigateTo(target, true);
      return;
    }

    if (state.route !== target) {
      state.route = target;
      if (target === 'kalender') {
        mountCalendarView(session);
      } else {
        mountRekapView(session);
      }
    }
  }

  function resetTransientState() {
    state.rawData = [];
    state.tripsByParticipant = new Map();
    state.parsedTrips = [];
    state.currentModalParticipant = null;
    state.activeEditTrip = null;
    state.activeDeleteTrip = null;
    state.calendarDateInitialized = false;
  }

  /* ==========================================================================
     Shared Data Fetching & Hydration
     ========================================================================== */
  function applyDataset(rows) {
    state.rawData = Array.isArray(rows) ? rows : [];

    // Build Rekap index
    state.tripsByParticipant = new Map();
    state.rawData.forEach(row => {
      if (!state.tripsByParticipant.has(row.nama)) {
        state.tripsByParticipant.set(row.nama, []);
      }
      state.tripsByParticipant.get(row.nama).push(row);
    });

    // Build Calendar parsed trips
    prepareCalendarTrips();

    // Render currently mounted view
    if (state.route === 'rekap') {
      renderPivot();
      if (state.currentModalParticipant) {
        const detailModal = document.getElementById('detailModal');
        if (detailModal && detailModal.classList.contains('open')) {
          if (state.tripsByParticipant.has(state.currentModalParticipant)) {
            openParticipantModal(state.currentModalParticipant);
          } else {
            closeAllModals();
          }
        }
      }
    } else if (state.route === 'kalender') {
      syncCalendarFilterOptions();
      syncPeriodControls();
      renderCalendarView();
    }
  }

  async function fetchSheetData(forceRefresh = false) {
    if (state.isFetching) return;

    const statusEl = document.getElementById('status');
    const kpiStrip = document.getElementById('kpiStrip');
    const refreshBtn = document.getElementById('refreshBtn');
    const tableContainer = document.getElementById('tableContainer');
    const dailyContainer = document.getElementById('dailyContainer');
    const calContainer = document.getElementById('calendarContainer');

    let cachedRows = null;
    if (!forceRefresh) {
      cachedRows = state.rawData.length > 0 ? state.rawData : MonAuth.getCachedData();
      if (cachedRows && cachedRows.length > 0) {
        applyDataset(cachedRows);
        setHidden(statusEl, true);
        setHidden(kpiStrip, false);
        if (state.route === 'rekap') setHidden(tableContainer, false);
      }
    }

    const hasValidCache = Boolean(cachedRows && cachedRows.length > 0);
    if (!hasValidCache) {
      setHidden(statusEl, false);
      if (statusEl) {
        const loadingText = state.route === 'kalender' ? 'Memuat data kalender...' : 'Memuat data spreadsheet...';
        statusEl.innerHTML = `<div class="spinner"></div><span>${loadingText}</span>`;
      }
      setHidden(tableContainer, true);
      setHidden(dailyContainer, true);
      setHidden(calContainer, true);
      setHidden(kpiStrip, true);
    }

    state.isFetching = true;
    if (refreshBtn) {
      refreshBtn.disabled = true;
      refreshBtn.classList.add('is-loading');
    }

    try {
      const result = await MonAuth.apiPost(
        'read',
        { nocache: Boolean(forceRefresh) },
        {
          retries: 3,
          onRetry: (attempt) => {
            if (!hasValidCache && statusEl) {
              statusEl.innerHTML = `<div class="spinner"></div><span>Menghubungkan ulang ke server (${attempt}/3)...</span>`;
            }
          }
        }
      );

      if (!result || result.status !== 'success') {
        throw new Error((result && result.message) || 'Gagal memproses data');
      }

      const freshRows = MonAuth.normalizePayload(result);
      if (freshRows.length > 0) {
        MonAuth.setCachedData(freshRows);
      }

      const prevJson = hasValidCache ? JSON.stringify(cachedRows) : '';
      const freshJson = JSON.stringify(freshRows);
      if (freshJson !== prevJson || !hasValidCache) {
        applyDataset(freshRows);
      }

      setHidden(statusEl, true);
      setHidden(kpiStrip, false);
      if (state.route === 'rekap') setHidden(tableContainer, false);
    } catch (err) {
      if (err && err.code === 'AUTH_EXPIRED') return;
      if (!hasValidCache && statusEl) {
        statusEl.innerHTML = `<span class="status-error-text">Gagal memuat data: ${escapeHtml(err.message)}</span><button type="button" class="refresh-btn status-retry-btn" data-action="retry-fetch">Coba Lagi</button>`;
      } else {
        showToast(`Gagal memperbarui data terbaru (${err.message}). Menampilkan data tersimpan.`, 'warning');
      }
    } finally {
      state.isFetching = false;
      const activeRefreshBtn = document.getElementById('refreshBtn');
      if (activeRefreshBtn) {
        activeRefreshBtn.disabled = false;
        activeRefreshBtn.classList.remove('is-loading');
      }
    }
  }

  /* ==========================================================================
     VIEW 1: LOGIN VIEW
     ========================================================================== */
  function mountLoginView() {
    document.title = 'Masuk — Monitoring Perjalanan Dinas';
    const root = document.getElementById('appRoot');
    root.innerHTML = `
      <div class="login-gate" id="loginGate">
        <div class="login-card">
          <div class="login-brand">
            <img src="./favicon.png" alt="Logo Kemenkes" class="login-logo">
            <div>
              <h1>Monitoring Perjalanan Dinas</h1>
              <span class="unit-tag">Dit Prodis Alkes</span>
            </div>
          </div>
          <p class="login-subtitle">Silakan masuk menggunakan akun Anda untuk mengakses data rekapitulasi dan kalender perjalanan dinas.</p>

          <form id="loginForm" autocomplete="on">
            <div class="form-group">
              <label for="loginUsername">Username</label>
              <input type="text" id="loginUsername" name="username" placeholder="Masukkan username" maxlength="80" required autocomplete="username">
            </div>

            <div class="form-group">
              <label for="loginPassword">Password</label>
              <div class="password-input-wrap">
                <input type="password" id="loginPassword" name="password" placeholder="Masukkan password" maxlength="128" required autocomplete="current-password">
                <button type="button" class="toggle-pwd-btn" id="togglePwdBtn" title="Tampilkan/Sembunyikan Password" aria-label="Tampilkan Password">
                  ${ICONS.eyeOpen}
                </button>
              </div>
            </div>

            <div class="login-error" id="loginError" role="alert"></div>

            <button type="submit" class="login-submit-btn" id="loginSubmitBtn">
              <span>Masuk</span>
            </button>
          </form>
        </div>
      </div>
    `;

    const usernameInput = document.getElementById('loginUsername');
    if (usernameInput) usernameInput.focus();

    const toggleBtn = document.getElementById('togglePwdBtn');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        const pwdInput = document.getElementById('loginPassword');
        if (!pwdInput) return;
        if (pwdInput.type === 'password') {
          pwdInput.type = 'text';
          toggleBtn.innerHTML = ICONS.eyeClosed;
          toggleBtn.setAttribute('aria-label', 'Sembunyikan Password');
        } else {
          pwdInput.type = 'password';
          toggleBtn.innerHTML = ICONS.eyeOpen;
          toggleBtn.setAttribute('aria-label', 'Tampilkan Password');
        }
      });
    }

    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
      loginForm.addEventListener('submit', handleLoginSubmit);
    }

    MonAuth.pingBackend();
  }

  async function handleLoginSubmit(e) {
    e.preventDefault();
    if (state.isLoggingIn) return;

    const usernameEl = document.getElementById('loginUsername');
    const passwordEl = document.getElementById('loginPassword');
    const errorEl = document.getElementById('loginError');
    const submitBtn = document.getElementById('loginSubmitBtn');

    const username = (usernameEl ? usernameEl.value : '').trim();
    const password = passwordEl ? passwordEl.value : '';

    if (!username || !password) {
      if (errorEl) {
        errorEl.textContent = 'Username dan password wajib diisi.';
        errorEl.classList.add('is-visible');
      }
      return;
    }

    state.isLoggingIn = true;
    if (errorEl) {
      errorEl.classList.remove('is-visible');
      errorEl.textContent = '';
    }
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<div class="spinner btn-spinner"></div><span>Memverifikasi...</span>';
    }

    const slowNoticeTimer = setTimeout(() => {
      if (state.isLoggingIn && submitBtn) {
        submitBtn.innerHTML = '<div class="spinner btn-spinner"></div><span>Menghubungkan ke server...</span>';
      }
    }, 4500);

    try {
      const result = await MonAuth.apiPost(
        'login',
        { username, password },
        {
          skipAuth: true,
          retries: 3,
          onRetry: (attempt) => {
            if (submitBtn) {
              submitBtn.innerHTML = `<div class="spinner btn-spinner"></div><span>Menghubungkan ulang (${attempt}/3)...</span>`;
            }
          }
        }
      );

      if (!result || result.status !== 'success' || !result.user || !result.token) {
        throw new Error((result && result.message) || 'Username atau password salah.');
      }

      if (passwordEl) passwordEl.value = '';

      MonAuth.setSession({
        username: result.user.username,
        token: result.token,
        isAdmin: Boolean(result.user.isAdmin),
        exp: result.user.exp
      });

      if (result.payload && result.payload.status === 'success' && Array.isArray(result.payload.data)) {
        const normalized = MonAuth.normalizePayload(result.payload);
        if (normalized.length > 0) {
          state.rawData = normalized;
          MonAuth.setCachedData(normalized);
        }
      }

      navigateTo('rekap', true);
    } catch (err) {
      if (errorEl) {
        errorEl.textContent = err.message || 'Gagal masuk ke sistem.';
        errorEl.classList.add('is-visible');
      }
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<span>Masuk</span>';
      }
    } finally {
      clearTimeout(slowNoticeTimer);
      state.isLoggingIn = false;
    }
  }

  /* ==========================================================================
     VIEW 2: REKAP PERJALANAN DINAS (#/rekap)
     ========================================================================== */
  function buildAppHeaderHtml(activeRoute) {
    const isRekap = activeRoute === 'rekap';
    const isKalender = activeRoute === 'kalender';
    return `
      <header class="header-bar">
        <div class="title-group">
          <div class="header-brand">
            <img src="./favicon.png" alt="Logo Kemenkes" class="header-brand-logo">
            <div class="header-brand-text">
              <h2>MonPerjadin</h2>
              <span class="unit-subtitle">Dit. Prodis Alkes</span>
            </div>
          </div>
        </div>

        <div class="header-menu-wrap" id="headerMenuWrap">
          <button
            type="button"
            class="hamburger-btn"
            id="mobileMenuBtn"
            aria-label="Menu Navigasi"
            aria-expanded="false"
            aria-controls="headerMenuPanel"
          >
            <span class="hamburger-icon-open">${ICONS.menu}</span>
            <span class="hamburger-icon-close">${ICONS.closeMd}</span>
          </button>

          <div class="header-menu-panel" id="headerMenuPanel">
            <nav class="view-tabs" role="tablist" aria-label="Navigasi Halaman">
              <a class="view-tab-btn ${isRekap ? 'is-active' : ''}" href="#/rekap" data-nav="rekap" role="tab" aria-selected="${isRekap ? 'true' : 'false'}">
                ${ICONS.table}<span>Rekap</span>
              </a>
              <a class="view-tab-btn ${isKalender ? 'is-active' : ''}" href="#/kalender" data-nav="kalender" role="tab" aria-selected="${isKalender ? 'true' : 'false'}">
                ${ICONS.calendar}<span>Kalender</span>
              </a>
            </nav>

            <div class="header-actions">
              <button type="button" class="refresh-btn" id="refreshBtn">
                ${ICONS.refresh}<span>Refresh Data</span>
              </button>
              ${buildThemeToggleHtml('themeToggleBtn')}
              <span class="user-role-badge" id="userRoleBadge" title="Status Akun"></span>
              <button type="button" class="logout-btn" id="logoutBtn" title="Keluar dari sesi">
                ${ICONS.power}<span>Keluar</span>
              </button>
            </div>
          </div>
        </div>
      </header>
    `;
  }

  function buildAdminModalsHtml() {
    return `
      <!-- Secondary Modal: Edit Perjalanan Dinas (Admin Only) -->
      <div class="modal-backdrop sub-modal-backdrop" id="editTripModal" data-backdrop-modal="editTripModal">
        <div class="modal-card sub-modal-card" role="dialog" aria-modal="true" aria-labelledby="editModalTitle">
          <div class="modal-header">
            <div class="modal-title">
              <h3 id="editModalTitle">Edit Perjalanan Dinas</h3>
              <span id="editModalSubtitle">-</span>
            </div>
            <button type="button" class="modal-close" data-close-modal="editTripModal" title="Tutup" aria-label="Tutup">${ICONS.closeMd}</button>
          </div>
          <form id="editTripForm">
            <div class="modal-body form-modal-body">
              <div class="form-grid-2">
                <div class="form-group full-span">
                  <label for="editLokus">Tujuan (Lokus)</label>
                  <input type="text" id="editLokus" maxlength="160" required placeholder="Contoh: Denpasar">
                </div>

                <div class="form-group">
                  <label for="editBerangkat">Tanggal Berangkat</label>
                  <input type="date" id="editBerangkat" required>
                </div>

                <div class="form-group">
                  <label for="editPulang">Tanggal Pulang</label>
                  <input type="date" id="editPulang" required>
                </div>

                <div class="form-group">
                  <label for="editDurasi">Durasi (Hari)</label>
                  <input type="number" id="editDurasi" min="1" max="365" step="1" required>
                </div>

                <div class="form-group">
                  <label for="editUh">Uang Harian (Rp)</label>
                  <input type="number" id="editUh" min="0" step="1" required>
                </div>

                <div class="form-group">
                  <label for="editTransport">Transport (Rp)</label>
                  <input type="number" id="editTransport" min="0" step="1" required>
                </div>

                <div class="form-group">
                  <label for="editPenginapan">Penginapan 30% (Rp)</label>
                  <input type="number" id="editPenginapan" min="0" step="1" required>
                </div>

                <div class="form-group">
                  <label for="editRepresentatif">Representatif (Rp)</label>
                  <input type="number" id="editRepresentatif" min="0" step="1" required>
                </div>

                <div class="form-group full-span">
                  <div class="edit-total-banner">
                    <span>Total Biaya Perjalanan Dinas:</span>
                    <strong id="editTotalPreview">Rp 0</strong>
                  </div>
                </div>
              </div>
              <div class="modal-form-error" id="editFormError" role="alert"></div>
            </div>
            <div class="modal-footer">
              <button type="button" class="btn-secondary" id="editCancelBtn" data-close-modal="editTripModal">Batal</button>
              <button type="submit" class="btn-primary" id="editSaveBtn">Simpan Perubahan</button>
            </div>
          </form>
        </div>
      </div>

      <!-- Secondary Modal: Konfirmasi Hapus Data (Admin Only) -->
      <div class="modal-backdrop sub-modal-backdrop" id="deleteConfirmModal" data-backdrop-modal="deleteConfirmModal">
        <div class="modal-card sub-modal-card confirm-modal-card" role="dialog" aria-modal="true" aria-labelledby="deleteModalTitle">
          <div class="modal-header">
            <div class="modal-title">
              <h3 id="deleteModalTitle">Konfirmasi Hapus Data</h3>
              <span>Tindakan ini akan menghapus baris secara permanen dari spreadsheet</span>
            </div>
            <button type="button" class="modal-close" data-close-modal="deleteConfirmModal" title="Tutup" aria-label="Tutup">${ICONS.closeMd}</button>
          </div>
          <div class="modal-body">
            <div class="delete-summary-box" id="deleteSummaryBox"></div>
            <div class="modal-form-error" id="deleteFormError" role="alert"></div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn-secondary" id="deleteCancelBtn" data-close-modal="deleteConfirmModal">Batal</button>
            <button type="button" class="btn-danger" id="deleteConfirmBtn">Ya, Hapus Data</button>
          </div>
        </div>
      </div>
    `;
  }

  function mountRekapView(session) {
    document.title = 'MonPerjadin — Rekap | Dit Prodis Alkes';
    const root = document.getElementById('appRoot');
    const isAdmin = Boolean(session && session.isAdmin);

    const metricSpecs = [
      { id: 'chkUh', val: 'uh', label: 'Uang Harian' },
      { id: 'chkTransport', val: 'transport', label: 'Transport' },
      { id: 'chkPenginapan', val: 'penginapan', label: 'Penginapan 30%' },
      { id: 'chkRepresentatif', val: 'representatif', label: 'Representatif' },
      { id: 'chkDurasi', val: 'durasi', label: 'Durasi (Hari)' },
      { id: 'chkCount', val: 'count', label: 'Jumlah Perjadin' }
    ];

    const metricChipsHtml = metricSpecs.map(m => `
      <div class="checkbox-wrapper-15">
        <input class="inp-cbx metric-chk" id="${m.id}" type="checkbox" value="${m.val}" ${state.rekapMetrics.has(m.val) ? 'checked' : ''}>
        <label class="cbx" for="${m.id}">
          <span><svg viewBox="0 0 12 9"><polyline points="1 5 4 8 11 1"></polyline></svg></span>
          <span>${m.label}</span>
        </label>
      </div>
    `).join('');

    root.innerHTML = `
      <div class="container" id="appContainer">
        ${buildAppHeaderHtml('rekap')}

        <div class="kpi-strip is-hidden" id="kpiStrip">
          <div class="kpi-card">
            <div class="kpi-icon">${ICONS.users}</div>
            <div class="kpi-meta">
              <span class="kpi-label">Pegawai</span>
              <span class="kpi-value" id="kpiParticipants">0</span>
            </div>
          </div>
          <div class="kpi-card lime">
            <div class="kpi-icon">${ICONS.plane}</div>
            <div class="kpi-meta">
              <span class="kpi-label">Jumlah Perjadin</span>
              <span class="kpi-value" id="kpiTrips">0</span>
            </div>
          </div>
          <div class="kpi-card highlight">
            <div class="kpi-icon">${ICONS.wallet}</div>
            <div class="kpi-meta">
              <span class="kpi-label">Total Realisasi</span>
              <span class="kpi-value" id="kpiTotal">Rp 0</span>
            </div>
          </div>
        </div>

        <div class="controls controls-rekap">
          <div class="controls-search-col">
            <label class="control-label" for="searchInput">Cari Pegawai</label>
            <div class="search-box">
              <span class="search-icon">${ICONS.search}</span>
              <input type="search" id="searchInput" placeholder="Cari Nama / NIP..." value="${escapeHtml(state.rekapSearch)}">
              <button type="button" class="clear-search ${state.rekapSearch ? 'is-visible' : ''}" id="clearSearchBtn" title="Hapus pencarian" aria-label="Hapus pencarian">${ICONS.closeSm}</button>
            </div>
          </div>

          <div class="controls-left">
            <div class="control-group">
              <label class="control-label" for="colDimension">Kelompokkan</label>
              <select id="colDimension">
                <option value="helperMonth" ${state.rekapColDim === 'helperMonth' ? 'selected' : ''}>Bulan</option>
                <option value="lokus" ${state.rekapColDim === 'lokus' ? 'selected' : ''}>Tujuan</option>
                <option value="none" ${state.rekapColDim === 'none' ? 'selected' : ''}>Total Saja</option>
              </select>
            </div>

            <div class="control-group column-chips-group ${state.rekapMobileColumnsOpen ? 'is-mobile-open' : ''}" id="columnChipsGroup">
              <div class="column-group-header" id="columnGroupHeader">
                <div class="column-group-title-wrap">
                  <span class="column-group-title">Tampilkan Kolom</span>
                  <span class="column-count-badge" id="columnCountBadge">${(state.rekapShowNip ? 1 : 0) + state.rekapMetrics.size}/${metricSpecs.length + 1}</span>
                </div>
                <button type="button" class="column-mobile-toggle" id="toggleMobileColumnsBtn" aria-expanded="${state.rekapMobileColumnsOpen ? 'true' : 'false'}" aria-controls="columnChipGrid">
                  <span class="column-mobile-toggle-label">${state.rekapMobileColumnsOpen ? 'Sembunyikan' : 'Tampilkan'}</span>
                  <span class="column-mobile-toggle-arrow" aria-hidden="true"><svg class="ui-icon" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg></span>
                </button>
              </div>
              <div class="column-chip-grid" id="columnChipGrid">
                <div class="checkbox-wrapper-15">
                  <input class="inp-cbx" id="chkNip" type="checkbox" ${state.rekapShowNip ? 'checked' : ''}>
                  <label class="cbx" for="chkNip">
                    <span><svg viewBox="0 0 12 9"><polyline points="1 5 4 8 11 1"></polyline></svg></span>
                    <span>NIP</span>
                  </label>
                </div>
                ${metricChipsHtml}
              </div>
            </div>
          </div>
          <p class="search-helper-text">Klik nama pegawai untuk melihat rincian perjalanan • Klik judul kolom untuk mengurutkan</p>
        </div>

        <div id="status"><div class="spinner"></div><span>Memuat data...</span></div>
        <div class="table-wrapper is-hidden" id="tableContainer">
          <table id="pivotTable"></table>
        </div>
      </div>

      <!-- Modal Rincian Perjalanan Peserta -->
      <div class="modal-backdrop" id="detailModal" data-backdrop-modal="detailModal">
        <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="modalParticipantName">
          <div class="modal-header">
            <div class="modal-title">
              <h3 id="modalParticipantName">Nama</h3>
              <span id="modalParticipantNip">NIP: -</span>
            </div>
            <button type="button" class="modal-close" data-close-modal="detailModal" title="Tutup" aria-label="Tutup">${ICONS.closeMd}</button>
          </div>
          <div class="modal-summary" id="modalSummaryStrip"></div>
          <div class="modal-body">
            <div class="modal-table-wrapper">
              <table class="detail-table" id="modalDetailTable"></table>
            </div>
          </div>
        </div>
      </div>

      ${isAdmin ? buildAdminModalsHtml() : ''}
    `;

    renderUserBadge(session);
    bindRekapEvents(isAdmin);
    fetchSheetData(false);
  }

  function bindRekapEvents(isAdmin) {
    const searchInput = document.getElementById('searchInput');
    const clearBtn = document.getElementById('clearSearchBtn');
    const colDimSelect = document.getElementById('colDimension');
    const columnChipsGroup = document.getElementById('columnChipsGroup');
    const columnGroupHeader = document.getElementById('columnGroupHeader');
    const toggleMobileColumnsBtn = document.getElementById('toggleMobileColumnsBtn');
    const columnCountBadge = document.getElementById('columnCountBadge');
    const chipGrid = document.getElementById('columnChipGrid');
    const pivotTable = document.getElementById('pivotTable');
    const modalDetailTable = document.getElementById('modalDetailTable');

    enhanceAllSelects(document);

    const updateColumnCountBadge = () => {
      if (!columnCountBadge || !chipGrid) return;
      const total = chipGrid.querySelectorAll('input[type="checkbox"]').length;
      const checked = chipGrid.querySelectorAll('input[type="checkbox"]:checked').length;
      columnCountBadge.textContent = `${checked}/${total}`;
    };
    updateColumnCountBadge();

    if (columnChipsGroup && toggleMobileColumnsBtn) {
      const toggleMobileColumns = () => {
        state.rekapMobileColumnsOpen = !state.rekapMobileColumnsOpen;
        columnChipsGroup.classList.toggle('is-mobile-open', state.rekapMobileColumnsOpen);
        toggleMobileColumnsBtn.setAttribute('aria-expanded', state.rekapMobileColumnsOpen ? 'true' : 'false');
        const labelEl = toggleMobileColumnsBtn.querySelector('.column-mobile-toggle-label');
        if (labelEl) {
          labelEl.textContent = state.rekapMobileColumnsOpen ? 'Sembunyikan' : 'Tampilkan';
        }
      };

      toggleMobileColumnsBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleMobileColumns();
      });

      if (columnGroupHeader) {
        columnGroupHeader.addEventListener('click', () => {
          if (global.innerWidth <= 768) {
            toggleMobileColumns();
          }
        });
      }
    }

    if (searchInput) {
      searchInput.addEventListener('input', () => {
        state.rekapSearch = searchInput.value;
        if (clearBtn) clearBtn.classList.toggle('is-visible', Boolean(state.rekapSearch));
        renderPivot();
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        state.rekapSearch = '';
        if (searchInput) searchInput.value = '';
        clearBtn.classList.remove('is-visible');
        renderPivot();
      });
    }

    if (colDimSelect) {
      colDimSelect.addEventListener('change', () => {
        state.rekapColDim = colDimSelect.value;
        state.sortState = { type: 'nama', colKey: null, metric: null, dir: 'asc' };
        renderPivot();
      });
    }

    if (chipGrid) {
      chipGrid.addEventListener('change', (e) => {
        const target = e.target;
        if (!target || target.tagName !== 'INPUT') return;
        if (target.id === 'chkNip') {
          state.rekapShowNip = target.checked;
        } else if (target.classList.contains('metric-chk')) {
          if (target.checked) {
            state.rekapMetrics.add(target.value);
          } else {
            state.rekapMetrics.delete(target.value);
          }
        }
        updateColumnCountBadge();
        renderPivot();
      });
    }

    if (pivotTable) {
      pivotTable.addEventListener('click', (e) => {
        const sortTh = e.target.closest('th.sortable');
        if (sortTh) {
          const type = sortTh.dataset.sortType || 'nama';
          const colKey = sortTh.dataset.colKey !== undefined ? sortTh.dataset.colKey : null;
          const metric = sortTh.dataset.metric !== undefined ? sortTh.dataset.metric : null;
          toggleSort(type, colKey === '' ? null : colKey, metric === '' ? null : metric);
          return;
        }

        const participantEl = e.target.closest('.participant-link');
        if (participantEl && participantEl.dataset.participant) {
          openParticipantModal(participantEl.dataset.participant);
        }
      });
    }

    if (modalDetailTable) {
      modalDetailTable.addEventListener('click', (e) => {
        const editBtn = e.target.closest('.btn-edit-row');
        if (editBtn && editBtn.dataset.rowIndex) {
          handleRowEditClick(Number(editBtn.dataset.rowIndex));
          return;
        }
        const delBtn = e.target.closest('.btn-delete-row');
        if (delBtn && delBtn.dataset.rowIndex) {
          handleRowDeleteClick(Number(delBtn.dataset.rowIndex));
        }
      });
    }

    if (isAdmin) {
      const editForm = document.getElementById('editTripForm');
      const editBerangkat = document.getElementById('editBerangkat');
      const editPulang = document.getElementById('editPulang');
      const deleteConfirmBtn = document.getElementById('deleteConfirmBtn');

      if (editBerangkat) editBerangkat.addEventListener('change', recalcEditDuration);
      if (editPulang) editPulang.addEventListener('change', recalcEditDuration);

      ['editUh', 'editTransport', 'editPenginapan', 'editRepresentatif'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('input', recalcEditTotal);
      });

      if (editForm) editForm.addEventListener('submit', submitEditTrip);
      if (deleteConfirmBtn) deleteConfirmBtn.addEventListener('click', confirmDeleteTrip);
    }
  }

  function toggleSort(type, colKey = null, metric = null) {
    const s = state.sortState;
    if (s.type === type && s.colKey === colKey && s.metric === metric) {
      s.dir = s.dir === 'asc' ? 'desc' : 'asc';
    } else {
      state.sortState = {
        type,
        colKey,
        metric,
        dir: (type === 'nama' || type === 'nip') ? 'asc' : 'desc'
      };
    }
    renderPivot();
  }

  function getSortIndicator(type, colKey = null, metric = null) {
    const s = state.sortState;
    const isMatch = s.type === type && s.colKey === colKey && s.metric === metric;
    if (!isMatch) return `<span class="sort-icon">${ICONS.sortBoth}</span>`;
    return `<span class="sort-icon">${s.dir === 'asc' ? ICONS.sortAsc : ICONS.sortDesc}</span>`;
  }

  function isSortActive(type, colKey = null, metric = null) {
    const s = state.sortState;
    return (s.type === type && s.colKey === colKey && s.metric === metric) ? 'active-sort' : '';
  }

  function openParticipantModal(nama) {
    const rawTrips = state.tripsByParticipant.get(nama) || [];
    if (rawTrips.length === 0) return;

    const session = MonAuth.getSession();
    const isAdmin = Boolean(session && session.isAdmin);
    state.currentModalParticipant = nama;

    const trips = [...rawTrips].sort((a, b) => {
      const diffStart = parseDateTimestamp(a.berangkat) - parseDateTimestamp(b.berangkat);
      if (diffStart !== 0) return diffStart;
      return parseDateTimestamp(a.pulang) - parseDateTimestamp(b.pulang);
    });

    const nip = (trips.find(t => t.nip) || {}).nip || '-';
    const nameEl = document.getElementById('modalParticipantName');
    const nipEl = document.getElementById('modalParticipantNip');
    if (nameEl) nameEl.textContent = nama;
    if (nipEl) nipEl.textContent = `NIP: ${nip}`;

    const totals = trips.reduce((acc, t) => {
      acc.durasi += Number(t.durasi) || 0;
      acc.uh += Number(t.uh) || 0;
      acc.transport += Number(t.transport) || 0;
      acc.penginapan += Number(t.penginapan) || 0;
      acc.representatif += Number(t.representatif) || 0;
      acc.total += Number(t.total) || 0;
      return acc;
    }, { durasi: 0, uh: 0, transport: 0, penginapan: 0, representatif: 0, total: 0 });

    const repPill = totals.representatif > 0
      ? `<div class="modal-kpi-pill">Representatif: <strong>Rp ${NUM_FMT.format(totals.representatif)}</strong></div>`
      : '';

    const summaryEl = document.getElementById('modalSummaryStrip');
    if (summaryEl) {
      summaryEl.innerHTML = `
        <div class="modal-kpi-pill">Perjalanan: <strong>${trips.length}x</strong></div>
        <div class="modal-kpi-pill">Durasi: <strong>${NUM_FMT.format(totals.durasi)} Hari</strong></div>
        <div class="modal-kpi-pill">UH: <strong>Rp ${NUM_FMT.format(totals.uh)}</strong></div>
        <div class="modal-kpi-pill">Transport: <strong>Rp ${NUM_FMT.format(totals.transport)}</strong></div>
        ${repPill}
        <div class="modal-kpi-pill">Total: <strong>Rp ${NUM_FMT.format(totals.total)}</strong></div>
      `;
    }

    const actionTitleEdit = isAdmin ? 'Edit perjalanan ini' : 'Mode lihat saja (hanya Admin yang dapat mengubah data)';
    const actionTitleDel = isAdmin ? 'Hapus perjalanan ini' : 'Mode lihat saja (hanya Admin yang dapat menghapus data)';
    const readonlyCls = isAdmin ? '' : 'is-readonly';

    const rowsHtml = trips.map((t, idx) => {
      const bulanId = MONTH_ID_MAP[t.helperMonth] || t.helperMonth;
      return `
        <tr>
          <td>${idx + 1}</td>
          <td>${escapeHtml(bulanId)}</td>
          <td><span class="lokus-badge">${escapeHtml(t.lokus)}</span></td>
          <td>${escapeHtml(t.berangkat)}</td>
          <td>${escapeHtml(t.pulang)}</td>
          <td class="num">${formatNumber(t.durasi)}</td>
          <td class="num">${formatNumber(t.uh)}</td>
          <td class="num">${formatNumber(t.transport)}</td>
          <td class="num">${formatNumber(t.penginapan)}</td>
          <td class="num">${formatNumber(t.representatif)}</td>
          <td class="num total-cell">${formatNumber(t.total)}</td>
          <td class="action-cell">
            <div class="row-action-group">
              <button type="button" class="btn-row-action btn-edit-row ${readonlyCls}" data-row-index="${Number(t.rowIndex)}" title="${actionTitleEdit}" aria-label="Edit">
                ${ICONS.edit}
              </button>
              <button type="button" class="btn-row-action btn-delete-row ${readonlyCls}" data-row-index="${Number(t.rowIndex)}" title="${actionTitleDel}" aria-label="Hapus">
                ${ICONS.trash}
              </button>
            </div>
          </td>
        </tr>`;
    }).join('');

    const detailTable = document.getElementById('modalDetailTable');
    if (detailTable) {
      detailTable.innerHTML = `
        <thead>
          <tr>
            <th>No</th>
            <th>Bulan</th>
            <th>Tujuan</th>
            <th>Berangkat</th>
            <th>Pulang</th>
            <th class="num">Durasi</th>
            <th class="num">UH (Rp)</th>
            <th class="num">Transport (Rp)</th>
            <th class="num">Penginapan 30%</th>
            <th class="num">Representatif</th>
            <th class="num">Total (Rp)</th>
            <th class="action-col-header">Aksi</th>
          </tr>
        </thead>
        <tbody>
          ${rowsHtml}
          <tr class="modal-total-row">
            <td colspan="5">Total (${trips.length} Perjalanan Dinas)</td>
            <td class="num">${formatNumber(totals.durasi)}</td>
            <td class="num">${formatNumber(totals.uh)}</td>
            <td class="num">${formatNumber(totals.transport)}</td>
            <td class="num">${formatNumber(totals.penginapan)}</td>
            <td class="num">${formatNumber(totals.representatif)}</td>
            <td class="num">${formatNumber(totals.total)}</td>
            <td></td>
          </tr>
        </tbody>`;
    }

    const modal = document.getElementById('detailModal');
    if (modal) modal.classList.add('open');
  }

  function findTripByRowIndex(rowIndex) {
    return state.rawData.find(r => Number(r.rowIndex) === Number(rowIndex)) || null;
  }

  function handleRowEditClick(rowIndex) {
    const session = MonAuth.getSession();
    if (!session || !session.isAdmin) {
      showToast('Akses terbatas: Akun Anda hanya memiliki izin melihat data (View Only).', 'warning');
      return;
    }

    const trip = findTripByRowIndex(rowIndex);
    if (!trip) return;

    state.activeEditTrip = trip;
    document.getElementById('editModalSubtitle').textContent = `${trip.nama} • Baris #${trip.rowIndex}`;
    document.getElementById('editLokus').value = trip.lokus || '';
    document.getElementById('editBerangkat').value = toIsoInputDate(trip.berangkat);
    document.getElementById('editPulang').value = toIsoInputDate(trip.pulang);
    document.getElementById('editDurasi').value = Number(trip.durasi) || 1;
    document.getElementById('editUh').value = Number(trip.uh) || 0;
    document.getElementById('editTransport').value = Number(trip.transport) || 0;
    document.getElementById('editPenginapan').value = Number(trip.penginapan) || 0;
    document.getElementById('editRepresentatif').value = Number(trip.representatif) || 0;

    const errEl = document.getElementById('editFormError');
    if (errEl) {
      errEl.classList.remove('is-visible');
      errEl.textContent = '';
    }

    recalcEditTotal();
    const modal = document.getElementById('editTripModal');
    if (modal) modal.classList.add('open');
  }

  function recalcEditDuration() {
    const startVal = document.getElementById('editBerangkat').value;
    const endVal = document.getElementById('editPulang').value;
    if (!startVal || !endVal) return;

    const start = new Date(startVal + 'T00:00:00');
    const end = new Date(endVal + 'T00:00:00');
    if (!isNaN(start.getTime()) && !isNaN(end.getTime()) && end >= start) {
      const diffDays = Math.round((end - start) / 86400000) + 1;
      document.getElementById('editDurasi').value = diffDays;
    }
  }

  function recalcEditTotal() {
    const uh = Math.max(0, Number(document.getElementById('editUh').value) || 0);
    const transport = Math.max(0, Number(document.getElementById('editTransport').value) || 0);
    const penginapan = Math.max(0, Number(document.getElementById('editPenginapan').value) || 0);
    const representatif = Math.max(0, Number(document.getElementById('editRepresentatif').value) || 0);
    const total = uh + transport + penginapan + representatif;
    document.getElementById('editTotalPreview').textContent = 'Rp ' + NUM_FMT.format(total);
  }

  async function submitEditTrip(e) {
    e.preventDefault();
    const session = MonAuth.getSession();
    if (!state.activeEditTrip || !session || !session.isAdmin) return;

    const saveBtn = document.getElementById('editSaveBtn');
    const cancelBtn = document.getElementById('editCancelBtn');
    const errEl = document.getElementById('editFormError');

    const lokus = document.getElementById('editLokus').value.trim();
    const berangkat = document.getElementById('editBerangkat').value;
    const pulang = document.getElementById('editPulang').value;
    const durasi = Math.max(1, Math.floor(Number(document.getElementById('editDurasi').value) || 1));
    const uh = Math.max(0, Number(document.getElementById('editUh').value) || 0);
    const transport = Math.max(0, Number(document.getElementById('editTransport').value) || 0);
    const penginapan = Math.max(0, Number(document.getElementById('editPenginapan').value) || 0);
    const representatif = Math.max(0, Number(document.getElementById('editRepresentatif').value) || 0);

    if (!lokus) {
      errEl.textContent = 'Tujuan (Lokus) tidak boleh kosong.';
      errEl.classList.add('is-visible');
      return;
    }

    if (berangkat && pulang && pulang < berangkat) {
      errEl.textContent = 'Tanggal pulang tidak boleh lebih awal dari tanggal berangkat.';
      errEl.classList.add('is-visible');
      return;
    }

    errEl.classList.remove('is-visible');
    errEl.textContent = '';
    saveBtn.disabled = true;
    cancelBtn.disabled = true;
    saveBtn.textContent = 'Menyimpan...';

    try {
      const result = await MonAuth.apiPost(
        'update',
        {
          trip: {
            rowIndex: state.activeEditTrip.rowIndex,
            originalNama: state.activeEditTrip.nama,
            lokus,
            berangkat,
            pulang,
            durasi,
            uh,
            transport,
            penginapan,
            representatif
          }
        },
        { retries: 0 }
      );

      if (!result || result.status !== 'success') {
        throw new Error((result && result.message) || 'Gagal memperbarui data.');
      }

      if (result.payload) {
        const freshRows = MonAuth.normalizePayload(result.payload);
        MonAuth.setCachedData(freshRows);
        applyDataset(freshRows);
      } else {
        await fetchSheetData(true);
      }

      closeModalById('editTripModal');
      showToast('Perubahan perjalanan dinas berhasil disimpan.', 'success');
    } catch (err) {
      if (err && err.code === 'AUTH_EXPIRED') return;
      errEl.textContent = err.message || 'Gagal menyimpan perubahan.';
      errEl.classList.add('is-visible');
    } finally {
      saveBtn.disabled = false;
      cancelBtn.disabled = false;
      saveBtn.textContent = 'Simpan Perubahan';
    }
  }

  function handleRowDeleteClick(rowIndex) {
    const session = MonAuth.getSession();
    if (!session || !session.isAdmin) {
      showToast('Akses terbatas: Akun Anda tidak memiliki izin menghapus data (Admin Only).', 'warning');
      return;
    }

    const trip = findTripByRowIndex(rowIndex);
    if (!trip) return;

    state.activeDeleteTrip = trip;
    document.getElementById('deleteSummaryBox').innerHTML = `
      <div class="del-row"><span>Pegawai</span><strong>${escapeHtml(trip.nama)}</strong></div>
      <div class="del-row"><span>Tujuan</span><strong>${escapeHtml(trip.lokus)}</strong></div>
      <div class="del-row"><span>Tanggal</span><strong>${escapeHtml(trip.berangkat)} s.d. ${escapeHtml(trip.pulang)} (${escapeHtml(trip.durasi)} hari)</strong></div>
      <div class="del-row"><span>Total Biaya</span><strong>Rp ${NUM_FMT.format(Number(trip.total) || 0)}</strong></div>
    `;

    const errEl = document.getElementById('deleteFormError');
    if (errEl) {
      errEl.classList.remove('is-visible');
      errEl.textContent = '';
    }

    const modal = document.getElementById('deleteConfirmModal');
    if (modal) modal.classList.add('open');
  }

  async function confirmDeleteTrip() {
    const session = MonAuth.getSession();
    if (!state.activeDeleteTrip || !session || !session.isAdmin) return;

    const confirmBtn = document.getElementById('deleteConfirmBtn');
    const cancelBtn = document.getElementById('deleteCancelBtn');
    const errEl = document.getElementById('deleteFormError');

    errEl.classList.remove('is-visible');
    errEl.textContent = '';
    confirmBtn.disabled = true;
    cancelBtn.disabled = true;
    confirmBtn.textContent = 'Menghapus...';

    try {
      const result = await MonAuth.apiPost(
        'delete',
        {
          trip: {
            rowIndex: state.activeDeleteTrip.rowIndex,
            originalNama: state.activeDeleteTrip.nama
          }
        },
        { retries: 0 }
      );

      if (!result || result.status !== 'success') {
        throw new Error((result && result.message) || 'Gagal menghapus data.');
      }

      if (result.payload) {
        const freshRows = MonAuth.normalizePayload(result.payload);
        MonAuth.setCachedData(freshRows);
        applyDataset(freshRows);
      } else {
        await fetchSheetData(true);
      }

      closeModalById('deleteConfirmModal');
      showToast('Data perjalanan dinas berhasil dihapus.', 'success');
    } catch (err) {
      if (err && err.code === 'AUTH_EXPIRED') return;
      errEl.textContent = err.message || 'Gagal menghapus data.';
      errEl.classList.add('is-visible');
    } finally {
      confirmBtn.disabled = false;
      cancelBtn.disabled = false;
      confirmBtn.textContent = 'Ya, Hapus Data';
    }
  }

  function renderPivot() {
    const pivotTable = document.getElementById('pivotTable');
    if (!pivotTable) return;

    const colDim = state.rekapColDim;
    const showNip = state.rekapShowNip;
    const search = state.rekapSearch.toLowerCase().trim();

    const orderedMetricKeys = ['uh', 'transport', 'penginapan', 'representatif', 'durasi', 'count'];
    const extraMetrics = orderedMetricKeys.filter(m => state.rekapMetrics.has(m));
    const selectedMetrics = [...extraMetrics, 'total'];

    const filtered = search
      ? state.rawData.filter(r =>
          (r.nama || '').toLowerCase().includes(search) ||
          (r.nip || '').toLowerCase().includes(search)
        )
      : state.rawData;

    let colKeys = [];
    if (colDim !== 'none') {
      colKeys = Array.from(new Set(filtered.map(r => r[colDim]).filter(Boolean)));
      if (colDim === 'helperMonth') {
        colKeys.sort((a, b) => {
          const idxA = MONTH_ORDER.indexOf(a);
          const idxB = MONTH_ORDER.indexOf(b);
          if (idxA === -1 && idxB === -1) return a.localeCompare(b);
          if (idxA === -1) return 1;
          if (idxB === -1) return -1;
          return idxA - idxB;
        });
      } else {
        colKeys.sort();
      }
    }

    const createEmptyStats = () => ({
      total: 0,
      uh: 0,
      transport: 0,
      penginapan: 0,
      representatif: 0,
      durasi: 0,
      count: 0
    });

    const participantsMap = new Map();
    filtered.forEach(row => {
      let p = participantsMap.get(row.nama);
      if (!p) {
        p = {
          nama: row.nama,
          nip: row.nip,
          byCol: {},
          rowTotals: createEmptyStats()
        };
        participantsMap.set(row.nama, p);
      }
      if (!p.nip && row.nip) p.nip = row.nip;

      const cKey = colDim === 'none' ? 'ALL' : row[colDim];
      if (!p.byCol[cKey]) {
        p.byCol[cKey] = createEmptyStats();
      }

      ['total', 'uh', 'transport', 'penginapan', 'representatif', 'durasi'].forEach(m => {
        const v = Number(row[m]) || 0;
        p.byCol[cKey][m] += v;
        p.rowTotals[m] += v;
      });
      p.byCol[cKey].count += 1;
      p.rowTotals.count += 1;
    });

    const s = state.sortState;
    const participants = Array.from(participantsMap.values()).sort((a, b) => {
      let cmp = 0;
      if (s.type === 'nama') {
        cmp = a.nama.localeCompare(b.nama);
      } else if (s.type === 'nip') {
        cmp = (a.nip || '').localeCompare(b.nip || '');
      } else if (s.type === 'colMetric') {
        const valA = (a.byCol[s.colKey] && a.byCol[s.colKey][s.metric]) || 0;
        const valB = (b.byCol[s.colKey] && b.byCol[s.colKey][s.metric]) || 0;
        cmp = valA - valB;
      } else if (s.type === 'totalMetric') {
        cmp = (a.rowTotals[s.metric] || 0) - (b.rowTotals[s.metric] || 0);
      }
      if (cmp === 0) cmp = a.nama.localeCompare(b.nama);
      return s.dir === 'asc' ? cmp : -cmp;
    });

    const rowSpan = colDim === 'none' ? 1 : 2;
    let thead = `<thead><tr>
      <th class="sticky-col-1 sortable ${isSortActive('nama')}" rowspan="${rowSpan}" data-sort-type="nama">
        Nama ${getSortIndicator('nama')}
      </th>`;

    if (showNip) {
      thead += `<th class="nip-col sortable ${isSortActive('nip')}" rowspan="${rowSpan}" data-sort-type="nip">
                  NIP ${getSortIndicator('nip')}
                </th>`;
    }

    if (colDim === 'none') {
      selectedMetrics.forEach(m => {
        thead += `<th class="sortable ${isSortActive('totalMetric', null, m)}" data-sort-type="totalMetric" data-metric="${m}">
                    ${METRIC_LABELS[m]} ${getSortIndicator('totalMetric', null, m)}
                  </th>`;
      });
    } else {
      colKeys.forEach(ck => {
        thead += `<th class="group-header" colspan="${selectedMetrics.length}">${escapeHtml(formatGroupLabel(colDim, ck))}</th>`;
      });
      thead += `<th class="group-header total-group" colspan="${selectedMetrics.length}">Total Keseluruhan</th></tr><tr>`;

      colKeys.forEach(ck => {
        selectedMetrics.forEach(m => {
          thead += `<th class="sortable ${isSortActive('colMetric', ck, m)}" data-sort-type="colMetric" data-col-key="${escapeHtml(ck)}" data-metric="${m}">
                      ${METRIC_LABELS[m]} ${getSortIndicator('colMetric', ck, m)}
                    </th>`;
        });
      });

      selectedMetrics.forEach(m => {
        thead += `<th class="sortable ${isSortActive('totalMetric', null, m)}" data-sort-type="totalMetric" data-metric="${m}">
                    ${METRIC_LABELS[m]} ${getSortIndicator('totalMetric', null, m)}
                  </th>`;
      });
    }
    thead += '</tr></thead>';

    const grandTotalsByCol = {};
    colKeys.forEach(ck => {
      grandTotalsByCol[ck] = createEmptyStats();
    });
    const overallGrandTotal = createEmptyStats();

    const rowsHtml = participants.map(p => {
      let rowCells = `<td class="sticky-col-1">
        <span class="participant-link" data-participant="${escapeHtml(p.nama)}" title="${escapeHtml(p.nama)} — Klik untuk melihat rincian">
          <span class="participant-name-text">${escapeHtml(p.nama)}</span>
          <span class="trip-pill">${p.rowTotals.count}x</span>
        </span>
      </td>`;

      if (showNip) {
        rowCells += `<td class="nip-col">${escapeHtml(p.nip || '-')}</td>`;
      }

      if (colDim === 'none') {
        selectedMetrics.forEach(m => {
          const val = p.rowTotals[m];
          overallGrandTotal[m] += val;
          rowCells += `<td class="num ${m === 'total' ? 'total-col' : ''} ${val === 0 ? 'zero' : ''}">${formatNumber(val)}</td>`;
        });
      } else {
        colKeys.forEach(ck => {
          const cellGroup = p.byCol[ck] || createEmptyStats();
          selectedMetrics.forEach(m => {
            const val = cellGroup[m];
            grandTotalsByCol[ck][m] += val;
            rowCells += `<td class="num ${val === 0 ? 'zero' : ''}">${formatNumber(val)}</td>`;
          });
        });
        selectedMetrics.forEach(m => {
          const val = p.rowTotals[m];
          overallGrandTotal[m] += val;
          rowCells += `<td class="num total-col ${val === 0 ? 'zero' : ''}">${formatNumber(val)}</td>`;
        });
      }
      return `<tr>${rowCells}</tr>`;
    }).join('');

    const totalTripsCount = participants.reduce((sum, p) => sum + p.rowTotals.count, 0);
    const kpiParticipants = document.getElementById('kpiParticipants');
    const kpiTrips = document.getElementById('kpiTrips');
    const kpiTotal = document.getElementById('kpiTotal');
    if (kpiParticipants) kpiParticipants.textContent = NUM_FMT.format(participants.length);
    if (kpiTrips) kpiTrips.textContent = NUM_FMT.format(totalTripsCount);
    if (kpiTotal) kpiTotal.textContent = 'Rp ' + NUM_FMT.format(overallGrandTotal.total);

    let footerCells = `<td class="sticky-col-1" title="Total Keseluruhan (${participants.length} Peserta)">Total (${participants.length} Peserta)</td>`;
    if (showNip) footerCells += '<td class="nip-col"></td>';

    if (colDim === 'none') {
      selectedMetrics.forEach(m => {
        footerCells += `<td class="num">${formatNumber(overallGrandTotal[m])}</td>`;
      });
    } else {
      colKeys.forEach(ck => {
        selectedMetrics.forEach(m => {
          footerCells += `<td class="num">${formatNumber(grandTotalsByCol[ck][m])}</td>`;
        });
      });
      selectedMetrics.forEach(m => {
        footerCells += `<td class="num">${formatNumber(overallGrandTotal[m])}</td>`;
      });
    }

    pivotTable.innerHTML = `${thead}<tbody>${rowsHtml}</tbody><tfoot><tr class="grand-total-row">${footerCells}</tr></tfoot>`;
  }

  /* ==========================================================================
     VIEW 3: KALENDER PERJALANAN DINAS (#/kalender)
     ========================================================================== */
  function mountCalendarView(session) {
    document.title = 'MonPerjadin — Kalender | Dit Prodis Alkes';
    const root = document.getElementById('appRoot');

    root.innerHTML = `
      <div class="container" id="appContainer">
        ${buildAppHeaderHtml('kalender')}

        <div class="kpi-strip is-hidden" id="kpiStrip">
          <div class="kpi-card">
            <div class="kpi-icon">${ICONS.users}</div>
            <div class="kpi-meta">
              <span class="kpi-label" id="kpiParticipantsLabel">Pegawai Bertugas</span>
              <span class="kpi-value" id="kpiParticipants">0</span>
            </div>
          </div>
          <div class="kpi-card lime">
            <div class="kpi-icon">${ICONS.plane}</div>
            <div class="kpi-meta">
              <span class="kpi-label" id="kpiTripsLabel">Jumlah Perjadin</span>
              <span class="kpi-value" id="kpiTrips">0</span>
            </div>
          </div>
          <div class="kpi-card highlight">
            <div class="kpi-icon">${ICONS.wallet}</div>
            <div class="kpi-meta">
              <span class="kpi-label" id="kpiTotalLabel">Total Realisasi</span>
              <span class="kpi-value" id="kpiTotal">Rp 0</span>
            </div>
          </div>
        </div>

        <div class="controls controls-calendar">
          <div class="controls-search-col">
            <label class="control-label" for="searchInput">Pencarian</label>
            <div class="search-box">
              <span class="search-icon">${ICONS.search}</span>
              <input type="search" id="searchInput" placeholder="Nama, NIP, Tujuan..." value="${escapeHtml(state.calendarSearch)}">
              <button type="button" class="clear-search ${state.calendarSearch ? 'is-visible' : ''}" id="clearSearchBtn" title="Hapus pencarian" aria-label="Hapus pencarian">${ICONS.closeSm}</button>
            </div>
          </div>

          <div class="controls-right">
            <div class="control-group">
              <label class="control-label" for="viewModeSelect">Tampilan</label>
              <select id="viewModeSelect">
                <option value="daily" ${state.calendarViewMode === 'daily' ? 'selected' : ''}>Harian (Daily)</option>
                <option value="weekly" ${state.calendarViewMode === 'weekly' ? 'selected' : ''}>Mingguan (Weekly)</option>
                <option value="monthly" ${state.calendarViewMode === 'monthly' ? 'selected' : ''}>Bulanan (Monthly)</option>
              </select>
            </div>

            <div class="control-group">
              <label class="control-label" for="lokusFilter">Tujuan</label>
              <select id="lokusFilter">
                <option value="">Semua Tujuan</option>
              </select>
            </div>

            <div class="control-group period-group">
              <span class="control-label">Periode</span>
              <div class="period-controls">
                <button type="button" class="nav-btn" data-step-delta="-1" title="Sebelumnya" aria-label="Sebelumnya">${ICONS.chevLeft}</button>

                <input type="date" id="datePicker" aria-label="Pilih Tanggal">

                <select id="monthSelect" class="is-hidden" aria-label="Pilih Bulan"></select>
                <select id="yearSelect" class="is-hidden" aria-label="Pilih Tahun"></select>

                <button type="button" class="nav-btn" data-step-delta="1" title="Berikutnya" aria-label="Berikutnya">${ICONS.chevRight}</button>
              </div>
              <span class="period-badge is-hidden" id="weekRangeBadge">-</span>
            </div>
          </div>
          <p class="search-helper-text">Pilih tampilan harian, mingguan, atau bulanan untuk memantau jadwal perjalanan dinas pegawai</p>
        </div>

        <div id="status"><div class="spinner"></div><span>Memuat data kalender...</span></div>

        <div class="daily-wrapper is-hidden" id="dailyContainer"></div>

        <div class="calendar-wrapper is-hidden" id="calendarContainer">
          <div class="calendar-weekdays">
            <div class="weekday-header">Senin</div>
            <div class="weekday-header">Selasa</div>
            <div class="weekday-header">Rabu</div>
            <div class="weekday-header">Kamis</div>
            <div class="weekday-header">Jumat</div>
            <div class="weekday-header weekend">Sabtu</div>
            <div class="weekday-header weekend">Minggu</div>
          </div>
          <div class="calendar-grid" id="calendarGrid"></div>
        </div>
      </div>

      <!-- Modal Rincian Tanggal -->
      <div class="modal-backdrop" id="detailModal" data-backdrop-modal="detailModal">
        <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="modalTitleText">
          <div class="modal-header">
            <div class="modal-title">
              <h3 id="modalTitleText">Rincian Perjalanan Dinas</h3>
              <span id="modalSubtitleText">-</span>
            </div>
            <button type="button" class="modal-close" data-close-modal="detailModal" title="Tutup" aria-label="Tutup">${ICONS.closeMd}</button>
          </div>
          <div class="modal-summary" id="modalSummaryStrip"></div>
          <div class="modal-body">
            <div class="modal-table-wrapper">
              <table class="detail-table" id="modalDetailTable"></table>
            </div>
          </div>
        </div>
      </div>
    `;

    renderUserBadge(session);
    bindCalendarEvents();
    fetchSheetData(false);
  }

  function bindCalendarEvents() {
    const searchInput = document.getElementById('searchInput');
    const clearBtn = document.getElementById('clearSearchBtn');
    const viewModeSelect = document.getElementById('viewModeSelect');
    const lokusFilter = document.getElementById('lokusFilter');
    const datePicker = document.getElementById('datePicker');
    const monthSelect = document.getElementById('monthSelect');
    const yearSelect = document.getElementById('yearSelect');
    const calendarGrid = document.getElementById('calendarGrid');

    enhanceAllSelects(document);

    if (searchInput) {
      searchInput.addEventListener('input', () => {
        state.calendarSearch = searchInput.value;
        if (clearBtn) clearBtn.classList.toggle('is-visible', Boolean(state.calendarSearch));
        renderCalendarView();
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        state.calendarSearch = '';
        if (searchInput) searchInput.value = '';
        clearBtn.classList.remove('is-visible');
        renderCalendarView();
      });
    }

    if (viewModeSelect) {
      viewModeSelect.addEventListener('change', () => {
        state.calendarViewMode = viewModeSelect.value;
        syncPeriodControls();
        renderCalendarView();
      });
    }

    if (lokusFilter) {
      lokusFilter.addEventListener('change', () => {
        state.calendarLokus = lokusFilter.value;
        renderCalendarView();
      });
    }

    document.querySelectorAll('[data-step-delta]').forEach(btn => {
      btn.addEventListener('click', () => {
        const delta = Number(btn.dataset.stepDelta) || 0;
        stepCalendarPeriod(delta);
      });
    });

    if (datePicker) {
      datePicker.addEventListener('change', () => {
        if (!datePicker.value) return;
        const [y, m, d] = datePicker.value.split('-').map(Number);
        state.calendarActiveDate = new Date(y, m - 1, d);
        syncPeriodControls();
        renderCalendarView();
      });
    }

    if (monthSelect && yearSelect) {
      const onMonthYearChange = () => {
        const m = Number(monthSelect.value);
        const y = Number(yearSelect.value);
        state.calendarActiveDate = new Date(y, m, 1);
        syncPeriodControls();
        renderCalendarView();
      };
      monthSelect.addEventListener('change', onMonthYearChange);
      yearSelect.addEventListener('change', onMonthYearChange);
    }

    if (calendarGrid) {
      calendarGrid.addEventListener('click', (e) => {
        const dayCell = e.target.closest('.cal-day');
        if (dayCell && dayCell.dataset.dateKey) {
          openDayModal(dayCell.dataset.dateKey);
        }
      });
    }
  }

  function prepareCalendarTrips() {
    state.parsedTrips = state.rawData.map((row, idx) => {
      let start = parseDateFlexible(row.berangkat);
      let end = parseDateFlexible(row.pulang);

      if (start && !end) {
        const dur = Math.max(1, Number(row.durasi) || 1);
        end = new Date(start.getFullYear(), start.getMonth(), start.getDate() + dur - 1);
      } else if (!start && end) {
        start = end;
      }

      if (start) {
        start = normalizeDate(start);
        end = normalizeDate(end);
        if (end < start) end = start;
      }

      return { ...row, _id: idx, startDate: start, endDate: end };
    });

    if (!state.calendarDateInitialized && state.parsedTrips.length > 0) {
      const today = normalizeDate(new Date());
      const hasTodayTrips = state.parsedTrips.some(t => t.startDate && t.startDate <= today && t.endDate >= today);
      if (!hasTodayTrips) {
        const validStarts = state.parsedTrips.filter(t => t.startDate).map(t => t.startDate.getTime());
        if (validStarts.length > 0) {
          state.calendarActiveDate = new Date(Math.max(...validStarts));
        }
      } else {
        state.calendarActiveDate = today;
      }
      state.calendarDateInitialized = true;
    }
  }

  function syncCalendarFilterOptions() {
    const monthSelect = document.getElementById('monthSelect');
    const yearSelect = document.getElementById('yearSelect');
    const lokusSelect = document.getElementById('lokusFilter');
    if (!monthSelect || !yearSelect || !lokusSelect) return;

    const yearsSet = new Set([new Date().getFullYear()]);
    const lokusSet = new Set();

    state.parsedTrips.forEach(t => {
      if (t.lokus) lokusSet.add(t.lokus);
      if (t.startDate) yearsSet.add(t.startDate.getFullYear());
      if (t.endDate) yearsSet.add(t.endDate.getFullYear());
    });

    monthSelect.innerHTML = MONTHS_ID.map((name, i) =>
      `<option value="${i}" ${i === state.calendarActiveDate.getMonth() ? 'selected' : ''}>${name}</option>`
    ).join('');

    const sortedYears = Array.from(yearsSet).sort((a, b) => a - b);
    yearSelect.innerHTML = sortedYears.map(y =>
      `<option value="${y}" ${y === state.calendarActiveDate.getFullYear() ? 'selected' : ''}>${y}</option>`
    ).join('');

    const sortedLokus = Array.from(lokusSet).sort();
    lokusSelect.innerHTML = '<option value="">Semua Tujuan</option>' +
      sortedLokus.map(l => `<option value="${escapeHtml(l)}" ${l === state.calendarLokus ? 'selected' : ''}>${escapeHtml(l)}</option>`).join('');
  }

  function syncPeriodControls() {
    const datePicker = document.getElementById('datePicker');
    const weekRangeBadge = document.getElementById('weekRangeBadge');
    const monthSelect = document.getElementById('monthSelect');
    const yearSelect = document.getElementById('yearSelect');
    if (!datePicker || !weekRangeBadge || !monthSelect || !yearSelect) return;

    const activeDate = state.calendarActiveDate;
    const mode = state.calendarViewMode;

    datePicker.value = dateToKey(activeDate);

    if (!Array.from(yearSelect.options).some(o => Number(o.value) === activeDate.getFullYear())) {
      const opt = document.createElement('option');
      opt.value = String(activeDate.getFullYear());
      opt.textContent = String(activeDate.getFullYear());
      yearSelect.appendChild(opt);
    }
    monthSelect.value = String(activeDate.getMonth());
    yearSelect.value = String(activeDate.getFullYear());

    const isDaily = mode === 'daily';
    const isWeekly = mode === 'weekly';
    const isMonthly = mode === 'monthly';

    setHidden(datePicker, !(isDaily || isWeekly));
    setHidden(weekRangeBadge, !isWeekly);
    setHidden(monthSelect, !isMonthly);
    setHidden(yearSelect, !isMonthly);
    syncCustomSelect(monthSelect);
    syncCustomSelect(yearSelect);

    if (isWeekly) {
      const mon = getMondayOfWeek(activeDate);
      const sun = new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() + 6);
      weekRangeBadge.textContent = `${mon.getDate()} ${MONTHS_ID[mon.getMonth()].slice(0, 3)} – ${sun.getDate()} ${MONTHS_ID[sun.getMonth()].slice(0, 3)} ${sun.getFullYear()}`;
    }
  }

  function stepCalendarPeriod(delta) {
    const d = state.calendarActiveDate;
    if (state.calendarViewMode === 'daily') {
      state.calendarActiveDate = new Date(d.getFullYear(), d.getMonth(), d.getDate() + delta);
    } else if (state.calendarViewMode === 'weekly') {
      state.calendarActiveDate = new Date(d.getFullYear(), d.getMonth(), d.getDate() + (delta * 7));
    } else {
      state.calendarActiveDate = new Date(d.getFullYear(), d.getMonth() + delta, 1);
    }
    syncPeriodControls();
    renderCalendarView();
  }

  function getFilteredTrips() {
    const search = state.calendarSearch.toLowerCase().trim();
    const lokus = state.calendarLokus;

    return state.parsedTrips.filter(t => {
      if (!t.startDate || !t.endDate) return false;
      if (lokus && t.lokus !== lokus) return false;
      if (search) {
        return (t.nama || '').toLowerCase().includes(search) ||
               (t.nip || '').toLowerCase().includes(search) ||
               (t.lokus || '').toLowerCase().includes(search);
      }
      return true;
    });
  }

  function updateCalendarKpiStrip(trips, periodText) {
    const uniqueParticipants = new Set(trips.map(t => t.nama));
    const totalBiaya = trips.reduce((sum, t) => sum + (Number(t.total) || 0), 0);

    document.getElementById('kpiParticipantsLabel').textContent = `Pegawai (${periodText})`;
    document.getElementById('kpiTripsLabel').textContent = `Perjadin (${periodText})`;
    document.getElementById('kpiTotalLabel').textContent = `Realisasi (${periodText})`;

    document.getElementById('kpiParticipants').textContent = NUM_FMT.format(uniqueParticipants.size);
    document.getElementById('kpiTrips').textContent = NUM_FMT.format(trips.length);
    document.getElementById('kpiTotal').textContent = 'Rp ' + NUM_FMT.format(totalBiaya);
  }

  function renderCalendarView() {
    const dailyContainer = document.getElementById('dailyContainer');
    const calContainer = document.getElementById('calendarContainer');
    if (!dailyContainer || !calContainer) return;

    const filtered = getFilteredTrips();

    if (state.calendarViewMode === 'daily') {
      setHidden(calContainer, true);
      setHidden(dailyContainer, false);
      renderDailyView(filtered);
    } else {
      setHidden(dailyContainer, true);
      setHidden(calContainer, false);
      renderGridCalendar(filtered);
    }
  }

  function renderDailyView(filtered) {
    const activeDate = state.calendarActiveDate;
    const dayTrips = filtered
      .filter(t => t.startDate <= activeDate && t.endDate >= activeDate)
      .sort((a, b) => a.nama.localeCompare(b.nama));

    updateCalendarKpiStrip(dayTrips, 'Harian');

    const container = document.getElementById('dailyContainer');
    const dateTitle = formatIndoDate(activeDate, true);
    const isWeekend = activeDate.getDay() === 0 || activeDate.getDay() === 6;

    const html = `
      <div class="daily-header-banner ${isWeekend ? 'weekend-banner' : ''}">
        <h3 class="daily-banner-title">${ICONS.calendarDays}<span>${escapeHtml(dateTitle)}</span></h3>
        <span>${dayTrips.length} Pegawai Sedang Perjalanan Dinas</span>
      </div>`;

    if (dayTrips.length === 0) {
      container.innerHTML = `${html}<div class="empty-state">Tidak ada jadwal perjalanan dinas pada tanggal <strong>${escapeHtml(dateTitle)}</strong>.</div>`;
      return;
    }

    const rowsHtml = dayTrips.map((t, idx) => `
      <tr>
        <td>${idx + 1}</td>
        <td class="name-cell">${escapeHtml(t.nama)}</td>
        <td class="mono-cell">${escapeHtml(t.nip || '-')}</td>
        <td><span class="lokus-badge">${escapeHtml(t.lokus)}</span></td>
        <td>${escapeHtml(t.berangkat)}</td>
        <td>${escapeHtml(t.pulang)}</td>
        <td class="num">${formatNumber(t.durasi)} hr</td>
        <td class="num">${formatNumber(t.uh)}</td>
        <td class="num">${formatNumber(t.transport)}</td>
        <td class="num">${formatNumber(t.penginapan)}</td>
        <td class="num">${formatNumber(t.representatif)}</td>
        <td class="num total-cell">${formatNumber(t.total)}</td>
      </tr>`).join('');

    container.innerHTML = `
      ${html}
      <div class="daily-table-scroll">
        <table class="daily-table">
          <thead>
            <tr>
              <th>No</th>
              <th>Nama Pegawai</th>
              <th>NIP</th>
              <th>Tujuan</th>
              <th>Berangkat</th>
              <th>Pulang</th>
              <th class="num">Durasi</th>
              <th class="num">UH (Rp)</th>
              <th class="num">Transport (Rp)</th>
              <th class="num">Penginapan 30%</th>
              <th class="num">Representatif</th>
              <th class="num">Total (Rp)</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>`;
  }

  function renderGridCalendar(filtered) {
    const gridEl = document.getElementById('calendarGrid');
    if (!gridEl) return;

    const activeDate = state.calendarActiveDate;
    const todayKey = dateToKey(new Date());

    let gridStart, totalCells, rangeStart, rangeEnd, maxVisibleChips;

    if (state.calendarViewMode === 'weekly') {
      gridEl.classList.add('weekly-mode');
      gridStart = getMondayOfWeek(activeDate);
      totalCells = 7;
      rangeStart = gridStart;
      rangeEnd = new Date(gridStart.getFullYear(), gridStart.getMonth(), gridStart.getDate() + 6);
      maxVisibleChips = 12;

      updateCalendarKpiStrip(filtered.filter(t => t.startDate <= rangeEnd && t.endDate >= rangeStart), 'Mingguan');
    } else {
      gridEl.classList.remove('weekly-mode');
      const year = activeDate.getFullYear();
      const month = activeDate.getMonth();
      rangeStart = new Date(year, month, 1);
      rangeEnd = new Date(year, month + 1, 0);

      const firstWeekday = (rangeStart.getDay() + 6) % 7;
      gridStart = new Date(year, month, 1 - firstWeekday);
      totalCells = Math.ceil((firstWeekday + rangeEnd.getDate()) / 7) * 7;
      maxVisibleChips = 3;

      updateCalendarKpiStrip(filtered.filter(t => t.startDate <= rangeEnd && t.endDate >= rangeStart), 'Bulanan');
    }

    const cellsHtml = [];
    for (let i = 0; i < totalCells; i++) {
      const cellDate = new Date(gridStart.getFullYear(), gridStart.getMonth(), gridStart.getDate() + i);
      const cellKey = dateToKey(cellDate);
      const isOtherMonth = state.calendarViewMode === 'monthly' && cellDate.getMonth() !== activeDate.getMonth();
      const dayOfWeek = cellDate.getDay();
      const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
      const isToday = cellKey === todayKey;

      const dayTrips = filtered
        .filter(t => t.startDate <= cellDate && t.endDate >= cellDate)
        .sort((a, b) => a.nama.localeCompare(b.nama));

      const classes = ['cal-day'];
      if (isOtherMonth) classes.push('other-month');
      if (isWeekend) classes.push('weekend');
      if (isToday) classes.push('today');

      const visibleTrips = dayTrips.slice(0, maxVisibleChips);
      const hiddenCount = dayTrips.length - visibleTrips.length;

      const dayLabel = state.calendarViewMode === 'weekly'
        ? `${cellDate.getDate()} ${MONTHS_ID[cellDate.getMonth()].slice(0, 3)}`
        : `${cellDate.getDate()}`;

      const chipsHtml = visibleTrips.map(t => `
        <div class="event-chip" title="${escapeHtml(t.nama)} — ${escapeHtml(t.lokus)} (${escapeHtml(t.berangkat)} s.d. ${escapeHtml(t.pulang)})">
          <span class="event-name">${escapeHtml(t.nama)}</span>
          <span class="event-lokus">${escapeHtml(t.lokus)}</span>
        </div>`).join('');

      cellsHtml.push(`
        <div class="${classes.join(' ')}" data-date-key="${cellKey}">
          <div class="cal-day-top">
            <span class="day-num">${dayLabel}</span>
            ${dayTrips.length > 0 ? `<span class="day-count-badge">${dayTrips.length}</span>` : ''}
          </div>
          <div class="day-events">
            ${chipsHtml}
            ${hiddenCount > 0 ? `<button type="button" class="more-events-btn">+${hiddenCount} pegawai lainnya</button>` : ''}
          </div>
        </div>`);
    }

    gridEl.innerHTML = cellsHtml.join('');
  }

  function openDayModal(dateKey) {
    const [y, m, d] = dateKey.split('-').map(Number);
    const targetDate = new Date(y, m - 1, d);
    const dayTrips = getFilteredTrips()
      .filter(t => t.startDate <= targetDate && t.endDate >= targetDate)
      .sort((a, b) => a.nama.localeCompare(b.nama));

    if (dayTrips.length === 0) return;

    const formattedDate = formatIndoDate(targetDate, true);
    document.getElementById('modalTitleText').textContent = `Jadwal Perjalanan Dinas — ${formattedDate}`;
    document.getElementById('modalSubtitleText').textContent = `${dayTrips.length} pegawai sedang melaksanakan perjalanan dinas`;

    const uniqueLokus = new Set(dayTrips.map(t => t.lokus));
    const totalBiaya = dayTrips.reduce((sum, t) => sum + (Number(t.total) || 0), 0);

    document.getElementById('modalSummaryStrip').innerHTML = `
      <div class="modal-kpi-pill">Jumlah Pegawai: <strong>${dayTrips.length}</strong></div>
      <div class="modal-kpi-pill">Jumlah Tujuan: <strong>${uniqueLokus.size}</strong></div>
      <div class="modal-kpi-pill">Akumulasi Biaya: <strong>Rp ${NUM_FMT.format(totalBiaya)}</strong></div>
    `;

    const rowsHtml = dayTrips.map((t, idx) => `
      <tr>
        <td>${idx + 1}</td>
        <td class="name-cell">${escapeHtml(t.nama)}</td>
        <td class="mono-cell">${escapeHtml(t.nip || '-')}</td>
        <td><span class="lokus-badge">${escapeHtml(t.lokus)}</span></td>
        <td>${escapeHtml(t.berangkat)}</td>
        <td>${escapeHtml(t.pulang)}</td>
        <td class="num">${formatNumber(t.durasi)} hr</td>
        <td class="num">${formatNumber(t.representatif)}</td>
        <td class="num total-cell">${formatNumber(t.total)}</td>
      </tr>`).join('');

    document.getElementById('modalDetailTable').innerHTML = `
      <thead>
        <tr>
          <th>No</th>
          <th>Nama Pegawai</th>
          <th>NIP</th>
          <th>Tujuan</th>
          <th>Berangkat</th>
          <th>Pulang</th>
          <th class="num">Durasi</th>
          <th class="num">Representatif</th>
          <th class="num">Total (Rp)</th>
        </tr>
      </thead>
      <tbody>${rowsHtml}</tbody>`;

    const modal = document.getElementById('detailModal');
    if (modal) modal.classList.add('open');
  }

  /* ==========================================================================
     Global Delegated Event Listeners (Modals, Navigation, Escape)
     ========================================================================== */
  function closeModalById(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.classList.remove('open');
    if (modalId === 'detailModal') state.currentModalParticipant = null;
    if (modalId === 'editTripModal') state.activeEditTrip = null;
    if (modalId === 'deleteConfirmModal') state.activeDeleteTrip = null;
  }

  function closeMobileHeaderMenu() {
    const panel = document.getElementById('headerMenuPanel');
    const btn = document.getElementById('mobileMenuBtn');
    if (panel) panel.classList.remove('is-open');
    if (btn) {
      btn.classList.remove('is-open');
      btn.setAttribute('aria-expanded', 'false');
    }
  }

  function closeAllModals() {
    closeModalById('deleteConfirmModal');
    closeModalById('editTripModal');
    closeModalById('detailModal');
  }

  document.addEventListener('click', (e) => {
    const mobileMenuBtn = e.target.closest('#mobileMenuBtn');
    if (mobileMenuBtn) {
      e.stopPropagation();
      const panel = document.getElementById('headerMenuPanel');
      if (panel) {
        const nextOpen = !panel.classList.contains('is-open');
        panel.classList.toggle('is-open', nextOpen);
        mobileMenuBtn.classList.toggle('is-open', nextOpen);
        mobileMenuBtn.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
      }
      return;
    }

    const navTrigger = e.target.closest('[data-nav]');
    if (navTrigger) {
      e.preventDefault();
      closeMobileHeaderMenu();
      closeAllModals();
      navigateTo(navTrigger.dataset.nav);
      return;
    }

    if (e.target.closest('[data-action="toggle-theme"]')) {
      e.stopPropagation();
      toggleTheme();
      return;
    }

    if (e.target.closest('#refreshBtn') || e.target.closest('[data-action="retry-fetch"]')) {
      closeMobileHeaderMenu();
      fetchSheetData(true);
      return;
    }

    if (e.target.closest('#logoutBtn')) {
      closeMobileHeaderMenu();
      closeAllModals();
      MonAuth.logout('');
      return;
    }

    if (!e.target.closest('#headerMenuWrap')) {
      closeMobileHeaderMenu();
    }

    const closeBtn = e.target.closest('[data-close-modal]');
    if (closeBtn) {
      closeModalById(closeBtn.dataset.closeModal);
      return;
    }

    if (e.target.classList && e.target.classList.contains('modal-backdrop') && e.target.dataset.backdropModal) {
      closeModalById(e.target.dataset.backdropModal);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const headerMenuPanel = document.getElementById('headerMenuPanel');
    if (headerMenuPanel && headerMenuPanel.classList.contains('is-open')) {
      closeMobileHeaderMenu();
      return;
    }
    const delModal = document.getElementById('deleteConfirmModal');
    if (delModal && delModal.classList.contains('open')) {
      closeModalById('deleteConfirmModal');
      return;
    }
    const editModal = document.getElementById('editTripModal');
    if (editModal && editModal.classList.contains('open')) {
      closeModalById('editTripModal');
      return;
    }
    closeModalById('detailModal');
  });

  MonAuth.onAuthStateChange((_session, reason) => {
    closeAllModals();
    resetTransientState();
    state.route = '';
    syncRoute();
    if (reason) {
      showToast(reason, 'warning');
    }
  });

  global.addEventListener('hashchange', syncRoute);
  global.addEventListener('resize', () => {
    if (global.innerWidth > 768) {
      closeMobileHeaderMenu();
    }
  });
  global.addEventListener('pageshow', () => {
    syncRoute();
    const refreshBtn = document.getElementById('refreshBtn');
    if (refreshBtn && !state.isFetching) refreshBtn.disabled = false;
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', syncRoute);
  } else {
    syncRoute();
  }
})(window);
