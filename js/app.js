/* ==========================================================================
   Kontroler Utama Aplikasi Try Out CPNS Indonesia (CAT BKN Studio)
   ========================================================================== */

(function () {
  const { loadState, saveState, resetAll, exportJson, importJson } = window.CPNS_STORAGE;
  const V = window.CPNS_VIEWS;
  const E = window.CPNS_ENGINE;

  let appState = loadState();
  let timerHandle = null;
  let lastTickMs = null;

  const ui = {
    view: 'dashboard', // 'dashboard' | 'lobby' | 'exam' | 'result' | 'review' | 'history'
    lobbyPackageId: 'to-153',
    resultAttemptId: null,
    reviewAttemptId: null,
    reviewIndex: 0,
    reviewFilter: 'ALL',
    examNavFilter: 'ALL',
    navDrawerOpen: false,
    pkgCategory: 'ALL',
    pkgSearch: '',
    openFaqIndex: 0,
    sampler: {
      index: 0,
      answers: {},
      submitted: false,
      questionIds: [...(window.CPNS_SAMPLER_IDS || [])]
    },
    practiceConfig: {
      subtest: 'ALL',
      topic: 'ALL',
      count: '10',
      mode: 'belajar',
      prioritizeUnseen: true,
      shuffle: true
    }
  };

  const els = {
    appHeader: document.getElementById('app-header'),
    mainContainer: document.getElementById('app-main'),
    headerProfileText: document.getElementById('header-profile-text'),
    navButtons: document.querySelectorAll('[data-nav-view]'),
    modalRoot: document.getElementById('modal-root'),
    toastRoot: document.getElementById('toast-root')
  };

  function persist() {
    saveState(appState);
  }

  function showToast(message, type = 'info') {
    if (!els.toastRoot) return;
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    els.toastRoot.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('show'));
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 260);
    }, 3200);
  }

  function closeModal() {
    if (els.modalRoot) els.modalRoot.innerHTML = '';
  }

  function openModal(html) {
    if (!els.modalRoot) return;
    els.modalRoot.innerHTML = `<div class="modal-backdrop" data-action="close-modal-backdrop">${html}</div>`;
  }

  function openProfileModal() {
    const p = appState.profile;
    const jalurOptions = Object.values(window.CPNS_JALUR_PROFILES)
      .map(
        (j) =>
          `<option value="${V.esc(j.id)}"${p.jalur === j.id ? ' selected' : ''}>${V.esc(j.label)}</option>`
      )
      .join('');

    openModal(`
      <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="modal-profile-title">
        <div class="modal-header">
          <h3 id="modal-profile-title">Profil &amp; Target Seleksi CPNS</h3>
          <button type="button" class="btn-close-modal" data-action="close-modal" aria-label="Tutup">✕</button>
        </div>
        <form id="profile-form" class="modal-body">
          <div class="field">
            <label for="prof-name">Nama Peserta</label>
            <input type="text" id="prof-name" required maxlength="60" value="${V.esc(p.name)}" placeholder="Contoh: Budi Santoso">
          </div>
          <div class="field">
            <label for="prof-instansi">Target Instansi / Formasi</label>
            <input type="text" id="prof-instansi" maxlength="80" value="${V.esc(p.targetInstansi)}" placeholder="Contoh: Kementerian Keuangan / Analis Anggaran">
          </div>
          <div class="field">
            <label for="prof-jalur">Jalur Penetapan Passing Grade</label>
            <select id="prof-jalur">${jalurOptions}</select>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-outline" data-action="close-modal">Batal</button>
            <button type="submit" class="btn btn-primary">Simpan Profil</button>
          </div>
        </form>
      </div>
    `);
  }

  function openSubmitConfirmModal() {
    const session = appState.activeSession;
    if (!session) return;
    const total = session.questionIds.length;
    const answered = session.questionIds.filter((id) => typeof session.answers[id] === 'number').length;
    const flagged = session.questionIds.filter((id) => Boolean(session.flagged[id])).length;
    const empty = total - answered;

    openModal(`
      <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="modal-submit-title">
        <div class="modal-header">
          <h3 id="modal-submit-title">Konfirmasi Selesai ${session.mode === 'belajar' ? 'Latihan' : 'Ujian CAT'}</h3>
          <button type="button" class="btn-close-modal" data-action="close-modal" aria-label="Tutup">✕</button>
        </div>
        <div class="modal-body">
          <p>Periksa ringkasan pengerjaan Anda sebelum mengumpulkan jawaban:</p>
          <div class="confirm-stats-grid">
            <div class="cs-box cs-ok"><strong>${answered}</strong><span>Dijawab</span></div>
            <div class="cs-box cs-flag"><strong>${flagged}</strong><span>Ragu-ragu</span></div>
            <div class="cs-box cs-empty"><strong>${empty}</strong><span>Kosong</span></div>
          </div>
          ${
            empty > 0 || flagged > 0
              ? `<p class="confirm-warning">Masih ada ${empty > 0 ? `${empty} soal belum dijawab` : ''}${empty > 0 && flagged > 0 ? ' dan ' : ''}${flagged > 0 ? `${flagged} soal bertanda ragu-ragu` : ''}. Tetap kumpulkan?</p>`
              : '<p class="confirm-ready">Semua soal telah terjawab. Siap melihat hasil dan pembahasan lengkap!</p>'
          }
          <div class="modal-footer">
            <button type="button" class="btn btn-outline" data-action="close-modal">Periksa Lagi</button>
            <button type="button" class="btn btn-primary" data-action="confirm-submit">Ya, Kumpulkan Sekarang</button>
          </div>
        </div>
      </div>
    `);
  }

  function openResetConfirmModal() {
    openModal(`
      <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="modal-reset-title">
        <div class="modal-header">
          <h3 id="modal-reset-title">Reset Semua Progres Belajar?</h3>
          <button type="button" class="btn-close-modal" data-action="close-modal" aria-label="Tutup">✕</button>
        </div>
        <div class="modal-body">
          <p>Seluruh riwayat Try Out, bookmark soal, antrean soal salah, dan sesi aktif akan dihapus permanen dari penyimpanan browser ini.</p>
          <div class="modal-footer">
            <button type="button" class="btn btn-outline" data-action="close-modal">Batal</button>
            <button type="button" class="btn btn-danger" data-action="confirm-reset-all">Ya, Reset Semua</button>
          </div>
        </div>
      </div>
    `);
  }

  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function stopTimer() {
    if (timerHandle) {
      clearInterval(timerHandle);
      timerHandle = null;
    }
    lastTickMs = null;
  }

  function updateTimerDisplayOnly() {
    const s = appState.activeSession;
    const el = document.getElementById('exam-timer-display');
    if (!s || !el) return;

    if (s.mode === 'belajar') {
      el.textContent = `Waktu: ${V.formatDuration(s.elapsedSec || 0)}`;
      return;
    }

    el.textContent = V.formatDuration(s.remainingSec);
    el.classList.remove('timer-warn', 'timer-danger');
    if (s.remainingSec <= 300) el.classList.add('timer-danger');
    else if (s.remainingSec <= 900) el.classList.add('timer-warn');
  }

  function startTimer() {
    stopTimer();
    lastTickMs = Date.now();
    timerHandle = setInterval(() => {
      const s = appState.activeSession;
      if (!s || ui.view !== 'exam') {
        stopTimer();
        return;
      }

      const now = Date.now();
      const deltaSec = Math.max(1, Math.floor((now - lastTickMs) / 1000));
      lastTickMs = now;

      s.elapsedSec = (s.elapsedSec || 0) + deltaSec;
      if (s.mode !== 'belajar') {
        s.remainingSec = Math.max(0, s.remainingSec - deltaSec);
      }

      updateTimerDisplayOnly();

      if (s.elapsedSec % 5 === 0) {
        persist();
      }

      if (s.mode !== 'belajar' && s.remainingSec <= 0) {
        stopTimer();
        showToast('Waktu simulasi habis! Jawaban Anda otomatis dikumpulkan.', 'warning');
        finalizeActiveSession();
      }
    }, 1000);
  }

  function beginSession(config) {
    const qIds = config.questionIds.filter((id) => Boolean(window.CPNS_QUESTION_MAP[id]));
    if (qIds.length === 0) {
      showToast('Tidak ada soal yang sesuai dengan kriteria tersebut.', 'warning');
      return;
    }

    const totalSec = config.durationMinutes * 60;
    appState.activeSession = {
      id: `sess-${Date.now()}`,
      packageId: config.packageId || null,
      kind: config.kind || 'practice', // 'tryout' | 'practice'
      mode: config.mode || 'ujian', // 'ujian' | 'belajar'
      title: config.title,
      jalur: appState.profile.jalur,
      questionIds: qIds,
      answers: {},
      flagged: {},
      currentIndex: 0,
      totalDurationSec: totalSec,
      remainingSec: totalSec,
      elapsedSec: 0,
      startedAt: new Date().toISOString()
    };
    ui.examNavFilter = 'ALL';
    ui.navDrawerOpen = false;
    persist();
    navigateTo('exam');
  }

  function finalizeActiveSession() {
    const s = appState.activeSession;
    if (!s) return;
    stopTimer();
    closeModal();

    const questions = s.questionIds.map((id) => window.CPNS_QUESTION_MAP[id]).filter(Boolean);
    const evaluation = E.evaluateSession(questions, s.answers, s.jalur || appState.profile.jalur);

    const wrongSet = new Set(appState.wrongIds || []);
    evaluation.wrongOrWeakIds.forEach((id) => wrongSet.add(id));
    evaluation.masteredIds.forEach((id) => wrongSet.delete(id));
    appState.wrongIds = Array.from(wrongSet);

    const attempt = {
      id: `att-${Date.now()}`,
      packageId: s.packageId,
      kind: s.kind,
      mode: s.mode,
      title: s.title,
      jalur: s.jalur || appState.profile.jalur,
      questionIds: s.questionIds,
      answers: s.answers,
      flagged: s.flagged,
      totalDurationSec: s.totalDurationSec,
      durationUsedSec: Math.max(1, s.elapsedSec || 1),
      finishedAt: new Date().toISOString(),
      evaluation
    };

    appState.history = [attempt, ...(appState.history || [])].slice(0, 60);
    appState.activeSession = null;
    persist();

    ui.resultAttemptId = attempt.id;
    ui.reviewAttemptId = attempt.id;
    navigateTo('result');
  }

  function startPracticeBuilder() {
    const subtest = ui.practiceConfig.subtest;
    const topic = ui.practiceConfig.topic;
    let pool = window.CPNS_QUESTIONS.filter((q) => {
      if (subtest !== 'ALL' && q.subtest !== subtest) return false;
      if (topic !== 'ALL' && q.topic !== topic) return false;
      return true;
    });

    if (ui.practiceConfig.prioritizeUnseen !== false) {
      const seenSet = E.getSeenQuestionIds(appState.history);
      let unseen = pool.filter((q) => !seenSet.has(q.id));
      let seen = pool.filter((q) => seenSet.has(q.id));
      if (ui.practiceConfig.shuffle) {
        unseen = shuffleArray(unseen);
        seen = shuffleArray(seen);
      }
      pool = [...unseen, ...seen];
    } else if (ui.practiceConfig.shuffle) {
      pool = shuffleArray(pool);
    }

    if (ui.practiceConfig.count !== 'ALL') {
      const n = parseInt(ui.practiceConfig.count, 10);
      if (n > 0) pool = pool.slice(0, n);
    }

    const labelSub = subtest === 'ALL' ? 'Campuran SKD' : subtest;
    const labelTopic = topic === 'ALL' ? 'Semua Topik' : topic;

    beginSession({
      packageId: null,
      kind: 'practice',
      mode: ui.practiceConfig.mode,
      title: `Latihan ${labelSub} — ${labelTopic} (${pool.length} Soal)`,
      durationMinutes: Math.max(5, Math.ceil(pool.length * 0.9)),
      questionIds: pool.map((q) => q.id)
    });
  }

  function navigateTo(viewName) {
    ui.view = viewName;
    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function renderHeaderState() {
    if (!els.appHeader) return;
    if (ui.view === 'exam') {
      els.appHeader.classList.add('hidden-during-exam');
    } else {
      els.appHeader.classList.remove('hidden-during-exam');
    }

    if (els.headerProfileText) {
      const j = window.CPNS_JALUR_PROFILES[appState.profile.jalur] || window.CPNS_JALUR_PROFILES.umum;
      els.headerProfileText.textContent = `${appState.profile.name} • ${j.label}`;
    }

    els.navButtons.forEach((btn) => {
      const target = btn.getAttribute('data-nav-view');
      const active =
        target === ui.view ||
        (target === 'history' && (ui.view === 'result' || ui.view === 'review')) ||
        (target === 'dashboard' && ui.view === 'lobby');
      btn.classList.toggle('active', active);
    });
  }

  function render() {
    renderHeaderState();

    if (ui.view === 'exam') {
      if (!appState.activeSession) {
        ui.view = 'dashboard';
      } else {
        els.mainContainer.innerHTML = V.renderExam(appState.activeSession, appState, ui);
        startTimer();
        return;
      }
    }

    stopTimer();

    if (ui.view === 'lobby') {
      const pkg = window.CPNS_PACKAGES.find((p) => p.id === ui.lobbyPackageId) || window.CPNS_PACKAGES[0];
      els.mainContainer.innerHTML = V.renderLobby(pkg, appState);
    } else if (ui.view === 'result') {
      const attempt = (appState.history || []).find((a) => a.id === ui.resultAttemptId) || appState.history[0];
      if (!attempt) {
        ui.view = 'dashboard';
        els.mainContainer.innerHTML = V.renderDashboard(appState, ui.practiceConfig, ui);
      } else {
        els.mainContainer.innerHTML = V.renderResult(attempt, appState);
      }
    } else if (ui.view === 'review') {
      const attempt = (appState.history || []).find((a) => a.id === ui.reviewAttemptId) || appState.history[0];
      if (!attempt) {
        ui.view = 'history';
        els.mainContainer.innerHTML = V.renderHistory(appState);
      } else {
        els.mainContainer.innerHTML = V.renderReview(attempt, appState, ui);
      }
    } else if (ui.view === 'history') {
      els.mainContainer.innerHTML = V.renderHistory(appState);
    } else {
      els.mainContainer.innerHTML = V.renderDashboard(appState, ui.practiceConfig, ui);
    }
  }

  function handleActionClick(actionEl) {
    const action = actionEl.getAttribute('data-action');
    if (!action) return;

    switch (action) {
      case 'go-home':
        navigateTo('dashboard');
        break;
      case 'open-history':
        navigateTo('history');
        break;
      case 'open-profile-modal':
        openProfileModal();
        break;
      case 'close-modal':
        closeModal();
        break;
      case 'open-lobby': {
        ui.lobbyPackageId = actionEl.getAttribute('data-package-id') || 'to-153';
        navigateTo('lobby');
        break;
      }
      case 'select-jalur': {
        const jId = actionEl.getAttribute('data-jalur');
        if (window.CPNS_JALUR_PROFILES[jId]) {
          appState.profile.jalur = jId;
          persist();
          render();
        }
        break;
      }
      case 'start-package': {
        const pkgId = actionEl.getAttribute('data-package-id');
        const pkg = window.CPNS_PACKAGES.find((p) => p.id === pkgId);
        if (!pkg) return;
        const seenSet = E.getSeenQuestionIds(appState.history);
        const qIds = pkg.dynamicCounts
          ? E.pickSmartQuestions(pkg.dynamicCounts, seenSet)
          : pkg.questionIds;
        beginSession({
          packageId: pkg.id,
          kind: 'tryout',
          mode: 'ujian',
          title: pkg.title,
          durationMinutes: pkg.durationMinutes,
          questionIds: qIds
        });
        break;
      }
      case 'resume-session':
        if (appState.activeSession) navigateTo('exam');
        break;
      case 'discard-session':
        appState.activeSession = null;
        persist();
        showToast('Sesi sebelumnya telah dihapus.', 'info');
        render();
        break;
      case 'start-wrong-drill': {
        const ids = (appState.wrongIds || []).filter((id) => window.CPNS_QUESTION_MAP[id]);
        if (ids.length === 0) return;
        beginSession({
          packageId: null,
          kind: 'practice',
          mode: 'belajar',
          title: `Latihan Perbaikan Soal Salah (${ids.length} Soal)`,
          durationMinutes: Math.max(5, Math.ceil(ids.length * 1.2)),
          questionIds: shuffleArray(ids)
        });
        break;
      }
      case 'start-bookmark-drill': {
        const ids = (appState.bookmarks || []).filter((id) => window.CPNS_QUESTION_MAP[id]);
        if (ids.length === 0) return;
        beginSession({
          packageId: null,
          kind: 'practice',
          mode: 'belajar',
          title: `Latihan Soal Ditandai (${ids.length} Soal)`,
          durationMinutes: Math.max(5, Math.ceil(ids.length * 1.2)),
          questionIds: ids
        });
        break;
      }
      case 'drill-topic': {
        const st = actionEl.getAttribute('data-subtest');
        const topic = actionEl.getAttribute('data-topic');
        const pool = window.CPNS_QUESTIONS.filter((q) => q.subtest === st && q.topic === topic);
        beginSession({
          packageId: null,
          kind: 'practice',
          mode: 'belajar',
          title: `Fokus Topik ${st}: ${topic}`,
          durationMinutes: Math.max(5, pool.length),
          questionIds: pool.map((q) => q.id)
        });
        break;
      }
      case 'select-option': {
        const s = appState.activeSession;
        if (!s) return;
        const optIdx = parseInt(actionEl.getAttribute('data-option-index'), 10);
        const qId = s.questionIds[s.currentIndex];
        s.answers[qId] = optIdx;
        persist();
        render();
        break;
      }
      case 'clear-answer': {
        const s = appState.activeSession;
        if (!s) return;
        const qId = s.questionIds[s.currentIndex];
        delete s.answers[qId];
        persist();
        render();
        break;
      }
      case 'toggle-flag': {
        const s = appState.activeSession;
        if (!s) return;
        const qId = s.questionIds[s.currentIndex];
        s.flagged[qId] = !s.flagged[qId];
        persist();
        render();
        break;
      }
      case 'toggle-bookmark': {
        const qId = actionEl.getAttribute('data-question-id');
        if (!qId) return;
        const set = new Set(appState.bookmarks || []);
        if (set.has(qId)) {
          set.delete(qId);
          showToast('Soal dihapus dari daftar bookmark.', 'info');
        } else {
          set.add(qId);
          showToast('Soal disimpan ke daftar bookmark.', 'success');
        }
        appState.bookmarks = Array.from(set);
        persist();
        render();
        break;
      }
      case 'prev-question': {
        const s = appState.activeSession;
        if (s && s.currentIndex > 0) {
          s.currentIndex -= 1;
          persist();
          render();
        }
        break;
      }
      case 'next-question': {
        const s = appState.activeSession;
        if (s && s.currentIndex < s.questionIds.length - 1) {
          s.currentIndex += 1;
          persist();
          render();
        }
        break;
      }
      case 'jump-question': {
        const s = appState.activeSession;
        const idx = parseInt(actionEl.getAttribute('data-index'), 10);
        if (s && !Number.isNaN(idx) && idx >= 0 && idx < s.questionIds.length) {
          s.currentIndex = idx;
          ui.navDrawerOpen = false;
          persist();
          render();
        }
        break;
      }
      case 'set-nav-filter':
        ui.examNavFilter = actionEl.getAttribute('data-filter') || 'ALL';
        render();
        break;
      case 'toggle-nav-drawer':
        ui.navDrawerOpen = !ui.navDrawerOpen;
        render();
        break;
      case 'set-font':
        appState.profile.fontSize = actionEl.getAttribute('data-size') || 'md';
        persist();
        render();
        break;
      case 'pause-exit':
        stopTimer();
        persist();
        showToast('Progres sesi tersimpan otomatis. Anda dapat melanjutkannya kapan saja.', 'info');
        navigateTo('dashboard');
        break;
      case 'request-submit':
        openSubmitConfirmModal();
        break;
      case 'confirm-submit':
        finalizeActiveSession();
        break;
      case 'open-result':
        ui.resultAttemptId = actionEl.getAttribute('data-attempt-id');
        navigateTo('result');
        break;
      case 'open-review':
        ui.reviewAttemptId = actionEl.getAttribute('data-attempt-id');
        ui.reviewFilter = 'ALL';
        ui.reviewIndex = 0;
        navigateTo('review');
        break;
      case 'set-review-filter':
        ui.reviewFilter = actionEl.getAttribute('data-filter') || 'ALL';
        ui.reviewIndex = 0;
        render();
        break;
      case 'jump-review': {
        const idx = parseInt(actionEl.getAttribute('data-index'), 10);
        if (!Number.isNaN(idx)) {
          ui.reviewIndex = idx;
          render();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        break;
      }
      case 'retry-attempt': {
        const attId = actionEl.getAttribute('data-attempt-id');
        const att = (appState.history || []).find((h) => h.id === attId);
        if (!att) return;
        beginSession({
          packageId: att.packageId,
          kind: att.kind,
          mode: att.mode,
          title: att.title,
          durationMinutes: Math.max(5, Math.round(att.totalDurationSec / 60)),
          questionIds: att.questionIds
        });
        break;
      }
      case 'export-data': {
        const dataStr = exportJson(appState);
        const blob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `cadangan-tryout-cpns-${new Date().toISOString().slice(0, 10)}.json`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
        showToast('Berkas cadangan JSON berhasil diunduh.', 'success');
        break;
      }
      case 'reset-all-data':
        openResetConfirmModal();
        break;
      case 'scroll-to': {
        const targetId = actionEl.getAttribute('data-target');
        const el = targetId && document.getElementById(targetId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
        break;
      }
      case 'set-pkg-category':
        ui.pkgCategory = actionEl.getAttribute('data-category') || 'ALL';
        render();
        break;
      case 'toggle-faq': {
        const idx = parseInt(actionEl.getAttribute('data-faq-index'), 10);
        ui.openFaqIndex = ui.openFaqIndex === idx ? -1 : idx;
        render();
        break;
      }
      case 'sampler-select': {
        const ids = ui.sampler.questionIds || [];
        const qId = ids[ui.sampler.index];
        const optIdx = parseInt(actionEl.getAttribute('data-option-index'), 10);
        if (qId && !Number.isNaN(optIdx)) {
          ui.sampler.answers[qId] = optIdx;
          render();
        }
        break;
      }
      case 'sampler-prev':
        if (ui.sampler.index > 0) {
          ui.sampler.index -= 1;
          render();
        }
        break;
      case 'sampler-next': {
        const total = (ui.sampler.questionIds || []).length;
        if (ui.sampler.index < total - 1) {
          ui.sampler.index += 1;
          render();
        }
        break;
      }
      case 'sampler-jump': {
        const idx = parseInt(actionEl.getAttribute('data-index'), 10);
        const total = (ui.sampler.questionIds || []).length;
        if (!Number.isNaN(idx) && idx >= 0 && idx < total) {
          ui.sampler.index = idx;
          render();
        }
        break;
      }
      case 'sampler-submit':
        ui.sampler.submitted = true;
        render();
        break;
      case 'sampler-reset':
        ui.sampler = {
          index: 0,
          answers: {},
          submitted: false,
          questionIds: ui.sampler.questionIds || [...(window.CPNS_SAMPLER_IDS || [])]
        };
        render();
        break;
      case 'sampler-shuffle': {
        const seenSet = E.getSeenQuestionIds(appState.history);
        ui.sampler = {
          index: 0,
          answers: {},
          submitted: false,
          questionIds: E.pickRandomSamplerIds(5, seenSet)
        };
        showToast('5 soal simulasi baru telah diacak dari bank soal.', 'info');
        render();
        break;
      }
      case 'confirm-reset-all':
        stopTimer();
        appState = resetAll();
        closeModal();
        showToast('Semua data progres berhasil direset.', 'info');
        navigateTo('dashboard');
        break;
      default:
        break;
    }
  }

  // Event delegation global
  document.addEventListener('click', (e) => {
    const backdrop = e.target.closest('[data-action="close-modal-backdrop"]');
    if (backdrop && e.target === backdrop) {
      closeModal();
      return;
    }

    const navBtn = e.target.closest('[data-nav-view]');
    if (navBtn) {
      const viewTarget = navBtn.getAttribute('data-nav-view');
      if (viewTarget && viewTarget.startsWith('section-')) {
        if (ui.view !== 'dashboard') {
          ui.view = 'dashboard';
          render();
        }
        const targetEl = document.getElementById(viewTarget);
        if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth' });
        return;
      }
      navigateTo(viewTarget);
      return;
    }

    const actionEl = e.target.closest('[data-action]');
    if (actionEl && !actionEl.disabled) {
      handleActionClick(actionEl);
    }
  });

  document.addEventListener('input', (e) => {
    if (e.target.id === 'pkg-search-input') {
      ui.pkgSearch = e.target.value;
      const grid = document.getElementById('packages-grid-container');
      if (grid) {
        grid.innerHTML = V.renderPackagesGrid(appState, ui);
      }
    }
  });

  document.addEventListener('change', (e) => {
    if (e.target.id === 'prac-subtest') {
      ui.practiceConfig.subtest = e.target.value;
      ui.practiceConfig.topic = 'ALL';
      render();
    } else if (e.target.id === 'prac-topic') {
      ui.practiceConfig.topic = e.target.value;
    } else if (e.target.id === 'prac-count') {
      ui.practiceConfig.count = e.target.value;
    } else if (e.target.id === 'prac-mode') {
      ui.practiceConfig.mode = e.target.value;
    } else if (e.target.id === 'prac-unseen') {
      ui.practiceConfig.prioritizeUnseen = e.target.checked;
    } else if (e.target.id === 'prac-shuffle') {
      ui.practiceConfig.shuffle = e.target.checked;
    } else if (e.target.id === 'import-json-input') {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          appState = importJson(String(reader.result));
          showToast('Data cadangan berhasil dipulihkan!', 'success');
          render();
        } catch (err) {
          showToast(err.message || 'Gagal membaca berkas JSON.', 'warning');
        }
      };
      reader.readAsText(file);
    }
  });

  document.addEventListener('submit', (e) => {
    if (e.target.id === 'practice-builder-form') {
      e.preventDefault();
      startPracticeBuilder();
    } else if (e.target.id === 'profile-form') {
      e.preventDefault();
      const nameVal = document.getElementById('prof-name').value.trim();
      const instansiVal = document.getElementById('prof-instansi').value.trim();
      const jalurVal = document.getElementById('prof-jalur').value;
      appState.profile.name = nameVal || 'Pejuang ASN';
      appState.profile.targetInstansi = instansiVal || 'Kementerian / Pemerintah Daerah';
      appState.profile.jalur = window.CPNS_JALUR_PROFILES[jalurVal] ? jalurVal : 'umum';
      persist();
      closeModal();
      showToast('Profil & target seleksi berhasil diperbarui.', 'success');
      render();
    }
  });

  // Pintasan keyboard selama simulasi CAT
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      if (ui.navDrawerOpen) {
        ui.navDrawerOpen = false;
        render();
      }
      return;
    }

    if (ui.view !== 'exam' || !appState.activeSession) return;
    if (els.modalRoot && els.modalRoot.innerHTML.trim() !== '') return;
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;

    const s = appState.activeSession;
    const qId = s.questionIds[s.currentIndex];
    const key = e.key.toLowerCase();

    const letterMap = { a: 0, b: 1, c: 2, d: 3, e: 4, '1': 0, '2': 1, '3': 2, '4': 3, '5': 4 };
    if (Object.prototype.hasOwnProperty.call(letterMap, key)) {
      s.answers[qId] = letterMap[key];
      persist();
      render();
    } else if (e.key === 'ArrowRight') {
      if (s.currentIndex < s.questionIds.length - 1) {
        s.currentIndex += 1;
        persist();
        render();
      }
    } else if (e.key === 'ArrowLeft') {
      if (s.currentIndex > 0) {
        s.currentIndex -= 1;
        persist();
        render();
      }
    } else if (key === 'r') {
      s.flagged[qId] = !s.flagged[qId];
      persist();
      render();
    } else if (key === 'b') {
      const set = new Set(appState.bookmarks || []);
      if (set.has(qId)) set.delete(qId);
      else set.add(qId);
      appState.bookmarks = Array.from(set);
      persist();
      render();
    }
  });

  // Inisialisasi tampilan awal
  render();
})();
