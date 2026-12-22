/* ==========================================================================
   Penyimpanan Progres Lokal (localStorage) & Manajemen Sesi Try Out
   ========================================================================== */

(function () {
  const STORAGE_KEY = 'cpns_tryout_pro_v1';

  const DEFAULT_STATE = {
    profile: {
      name: 'Pejuang ASN',
      targetInstansi: 'Kementerian / Pemerintah Daerah',
      jalur: 'umum',
      fontSize: 'md'
    },
    bookmarks: [],
    wrongIds: [],
    history: [],
    activeSession: null
  };

  function safeClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadState() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return safeClone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return {
        profile: { ...DEFAULT_STATE.profile, ...(parsed.profile || {}) },
        bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
        wrongIds: Array.isArray(parsed.wrongIds) ? parsed.wrongIds : [],
        history: Array.isArray(parsed.history) ? parsed.history : [],
        activeSession: parsed.activeSession || null
      };
    } catch (err) {
      return safeClone(DEFAULT_STATE);
    }
  }

  function saveState(state) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch (err) {
      return false;
    }
  }

  window.CPNS_STORAGE = {
    loadState,
    saveState,
    resetAll() {
      const fresh = safeClone(DEFAULT_STATE);
      saveState(fresh);
      return fresh;
    },
    exportJson(state) {
      return JSON.stringify(state, null, 2);
    },
    importJson(jsonText) {
      const parsed = JSON.parse(jsonText);
      if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.history)) {
        throw new Error('Format berkas cadangan tidak valid.');
      }
      const normalized = {
        profile: { ...DEFAULT_STATE.profile, ...(parsed.profile || {}) },
        bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
        wrongIds: Array.isArray(parsed.wrongIds) ? parsed.wrongIds : [],
        history: parsed.history,
        activeSession: parsed.activeSession || null
      };
      saveState(normalized);
      return normalized;
    }
  };
})();
