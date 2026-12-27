/* ==========================================================================
   Template Renderer HTML untuk Setiap Tampilan Aplikasi Try Out CPNS
   ========================================================================== */

(function () {
  const LETTERS = ['A', 'B', 'C', 'D', 'E'];

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatDuration(totalSec) {
    const s = Math.max(0, Math.floor(totalSec));
    const hrs = Math.floor(s / 3600);
    const mins = Math.floor((s % 3600) / 60);
    const secs = s % 60;
    const pad = (n) => String(n).padStart(2, '0');
    if (hrs > 0) return `${hrs}:${pad(mins)}:${pad(secs)}`;
    return `${pad(mins)}:${pad(secs)}`;
  }

  function formatDateIndo(iso) {
    try {
      return new Intl.DateTimeFormat('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }).format(new Date(iso));
    } catch (e) {
      return iso;
    }
  }

  function formatQuestionText(text) {
    return esc(text).replace(/\n/g, '<br>');
  }

  function subtestBadgeClass(subtest) {
    if (subtest === 'TWK') return 'badge-twk';
    if (subtest === 'TIU') return 'badge-tiu';
    return 'badge-tkp';
  }

  function computeAggregateStats(state) {
    const history = state.history || [];
    const tryouts = history.filter((h) => h.kind === 'tryout');
    const passedCount = tryouts.filter((h) => h.evaluation && h.evaluation.passed).length;

    let bestFullScore = 0;
    let avgPercent = 0;
    let twkEarned = 0, twkMax = 0, tiuEarned = 0, tiuMax = 0, tkpEarned = 0, tkpMax = 0;

    history.forEach((h) => {
      const ev = h.evaluation;
      if (!ev) return;
      if (h.packageId === 'to-153' && ev.totalScore > bestFullScore) {
        bestFullScore = ev.totalScore;
      }
      if (ev.totalMax > 0) {
        avgPercent += (ev.totalScore / ev.totalMax) * 100;
      }
      twkEarned += ev.subtests.TWK.score;
      twkMax += ev.subtests.TWK.max;
      tiuEarned += ev.subtests.TIU.score;
      tiuMax += ev.subtests.TIU.max;
      tkpEarned += ev.subtests.TKP.score;
      tkpMax += ev.subtests.TKP.max;
    });

    const pct = (e, m) => (m > 0 ? Math.round((e / m) * 100) : 0);

    return {
      totalSessions: history.length,
      tryoutCount: tryouts.length,
      passedCount,
      bestFullScore,
      avgPercent: history.length > 0 ? Math.round(avgPercent / history.length) : 0,
      subtestPct: {
        TWK: pct(twkEarned, twkMax),
        TIU: pct(tiuEarned, tiuMax),
        TKP: pct(tkpEarned, tkpMax)
      }
    };
  }

  const FAQ_ITEMS = [
    {
      q: 'Bagaimana format dan aturan Passing Grade SKD CPNS di aplikasi ini?',
      a: 'Paket Tryout Batch 1 (110 soal) mengikuti ketentuan resmi SKD CPNS: 30 soal TWK (maks 150, ambang batas 65), 35 soal TIU (maks 175, ambang batas 80), dan 45 soal TKP (maks 225, bobot gradasi 1–5, ambang batas 166) dengan durasi 100 menit. Anda juga dapat memilih jalur Cumlaude atau Afirmasi di lobi ujian.'
    },
    {
      q: 'Apa perbedaan Simulasi Cepat 5 Soal, Mode Belajar, dan Mode Ujian CAT?',
      a: 'Simulasi Cepat 5 Soal di beranda cocok untuk pemanasan instan langsung dengan pembahasan. Mode Belajar pada Latihan Topik langsung menampilkan kunci jawaban, poin TKP, dan trik cepat setiap kali Anda memilih opsi. Mode Ujian CAT menggunakan hitung mundur resmi, panel navigator 1–110, tombol Ragu-ragu, dan skor akhir setelah dikumpulkan.'
    },
    {
      q: 'Apakah soal HOTS dan FR selalu diperbarui dan mencakup soal Figural?',
      a: 'Ya. Bank soal kini berisi 250 soal terstruktur (70 TWK, 80 TIU, 100 TKP) termasuk 30 soal FR & HOTS terbaru, 10 soal Figural SVG interaktif (serial, ketidaksamaan, analogi gambar, pencerminan, rotasi), serta mode Tryout Acak Dinamis agar Anda bisa terus mencoba set soal baru.'
    },
    {
      q: 'Apakah progres latihan, bookmark, dan riwayat nilai saya aman tersimpan?',
      a: 'Seluruh riwayat skor, grafik perkembangan, bookmark, dan antrean soal salah tersimpan otomatis di browser Anda (localStorage). Pada menu Riwayat, Anda juga bisa mengekspor cadangan ke berkas .json dan mengimpornya kembali kapan saja.'
    }
  ];

  function renderSamplerCard(samplerState) {
    const sState = samplerState || { index: 0, answers: {}, submitted: false, questionIds: window.CPNS_SAMPLER_IDS || [] };
    const samplerIds = (sState.questionIds && sState.questionIds.length ? sState.questionIds : window.CPNS_SAMPLER_IDS) || [];
    const qs = samplerIds.map((id) => window.CPNS_QUESTION_MAP[id]).filter(Boolean);
    if (qs.length === 0) return '';

    const total = qs.length;
    const answeredCount = qs.filter((q) => typeof sState.answers[q.id] === 'number').length;

    if (sState.submitted) {
      let earned = 0;
      const maxPts = total * 5;
      const breakdownHtml = qs
        .map((q, idx) => {
          const chosen = sState.answers[q.id];
          const hasAns = typeof chosen === 'number';
          let pts = 0;
          let statusLabel = 'Tidak Dijawab (0 Poin)';
          let tone = 'rev-empty';
          let keyInfo = '';

          if (q.subtest === 'TKP') {
            pts = hasAns ? q.scores[chosen] || 0 : 0;
            earned += pts;
            const bestIdx = q.scores.indexOf(5);
            statusLabel = hasAns ? `Pilihan ${LETTERS[chosen]} (+${pts} Poin)` : 'Kosong (0 Poin)';
            tone = pts === 5 ? 'status-good' : pts >= 3 ? 'status-mid' : 'status-bad';
            keyInfo = `Opsi Poin 5: ${LETTERS[bestIdx]}`;
          } else {
            const isOk = hasAns && chosen === q.correctIndex;
            pts = isOk ? 5 : 0;
            earned += pts;
            statusLabel = !hasAns
              ? 'Tidak Dijawab (0 Poin)'
              : isOk
                ? `✓ Benar — ${LETTERS[chosen]} (+5 Poin)`
                : `✕ Salah — Anda pilih ${LETTERS[chosen]}`;
            tone = isOk ? 'status-good' : hasAns ? 'status-bad' : 'status-empty';
            keyInfo = `Kunci: ${LETTERS[q.correctIndex]}`;
          }

          return `<article class="sampler-review-item">
            <div class="sampler-review-head">
              <div>
                <span class="subtest-pill ${subtestBadgeClass(q.subtest)}">${q.subtest} · ${esc(q.topic)}</span>
                <strong>Soal ${idx + 1}</strong>
              </div>
              <span class="sampler-res-pill ${tone}">${statusLabel} • ${keyInfo}</span>
            </div>
            <p class="sampler-review-q">${formatQuestionText(q.question)}</p>
            <div class="sampler-review-exp">
              <strong>Pembahasan:</strong> ${esc(q.explanation)}
              ${q.tip ? `<div class="sampler-tip"><strong>Trik Cepat:</strong> ${esc(q.tip)}</div>` : ''}
            </div>
          </article>`;
        })
        .join('');

      const pct = Math.round((earned / maxPts) * 100);
      return `
        <div class="sampler-card">
          <div class="sampler-score-summary">
            <span class="sampler-score-badge">${pct >= 75 ? 'Hasil Mantap!' : 'Terus Berlatih!'}</span>
            <h3>Skor Simulasi Cepat: ${earned} / ${maxPts} Poin (${pct}%)</h3>
            <p>${answeredCount} dari ${total} soal terjawab. Pelajari pembahasan singkat di bawah ini sebelum masuk ke Try Out Full-Scale 110 soal.</p>
            <div class="sampler-result-actions">
              <button type="button" class="btn btn-outline" data-action="sampler-reset">Ulangi Soal Ini</button>
              <button type="button" class="btn btn-violet" data-action="sampler-shuffle">Acak 5 Soal Baru</button>
              <button type="button" class="btn btn-primary" data-action="open-lobby" data-package-id="to-153">Ikut Try Out Lengkap (110 Soal) →</button>
            </div>
          </div>
          <div class="sampler-review-list">
            <h4 class="sampler-review-title">Pembahasan Jawaban</h4>
            ${breakdownHtml}
          </div>
        </div>
      `;
    }

    const idx = Math.min(Math.max(0, sState.index || 0), total - 1);
    const q = qs[idx];
    const chosen = sState.answers[q.id];
    const progressPct = Math.round(((idx + 1) / total) * 100);

    const optionsHtml = q.options
      .map((opt, optIdx) => {
        const sel = chosen === optIdx;
        return `<button type="button" class="sampler-opt${sel ? ' selected' : ''}" data-action="sampler-select" data-option-index="${optIdx}">
          <span class="sampler-opt-key">${LETTERS[optIdx]}</span>
          <span class="sampler-opt-text">${esc(opt)}</span>
        </button>`;
      })
      .join('');

    const dotsHtml = qs
      .map((item, dIdx) => {
        const isDone = typeof sState.answers[item.id] === 'number';
        return `<button type="button" class="sampler-dot${dIdx === idx ? ' current' : ''}${isDone ? ' done' : ''}" data-action="sampler-jump" data-index="${dIdx}" aria-label="Soal ${dIdx + 1}"></button>`;
      })
      .join('');

    return `
      <div class="sampler-card">
        <div class="sampler-top-meta">
          <span>Soal <strong>${idx + 1}</strong> dari ${total} • <strong>${answeredCount}</strong> terjawab</span>
          <button type="button" class="btn-icon-text" data-action="sampler-shuffle" title="Ganti dengan 5 soal baru secara acak">Acak 5 Soal Baru</button>
        </div>
        <div class="sampler-progress-track">
          <div class="sampler-progress-fill" style="width:${progressPct}%"></div>
        </div>

        <div class="sampler-tags">
          <span class="subtest-pill ${subtestBadgeClass(q.subtest)}">${q.subtest} · ${esc(q.topic)}</span>
          <span class="fr-pill">${esc(q.difficulty)}</span>
        </div>

        <p class="sampler-question">${formatQuestionText(q.question)}</p>

        <div class="sampler-options">${optionsHtml}</div>

        <div class="sampler-footer">
          <button type="button" class="btn btn-outline btn-sm" data-action="sampler-prev"${idx === 0 ? ' disabled' : ''}>
            ← Sebelumnya
          </button>
          <div class="sampler-dots">${dotsHtml}</div>
          ${
            idx < total - 1
              ? `<button type="button" class="btn btn-primary btn-sm" data-action="sampler-next">Selanjutnya →</button>`
              : `<button type="button" class="btn btn-primary btn-sm" data-action="sampler-submit">Lihat Nilai →</button>`
          }
        </div>
      </div>
    `;
  }

  function renderPackagesGrid(state, uiState) {
    const activeCat = (uiState && uiState.pkgCategory) || 'ALL';
    const search = ((uiState && uiState.pkgSearch) || '').trim().toLowerCase();

    const filtered = window.CPNS_PACKAGES.filter((pkg) => {
      if (activeCat !== 'ALL' && pkg.category !== activeCat) return false;
      if (search) {
        const hay = `${pkg.title} ${pkg.subtitle} ${pkg.code} ${pkg.badge}`.toLowerCase();
        if (!hay.includes(search)) return false;
      }
      return true;
    });

    if (filtered.length === 0) {
      return `<div class="empty-state-card"><h3>Tidak ada paket yang cocok</h3><p>Coba kata kunci lain atau pilih kategori "Semua Paket".</p></div>`;
    }

    return filtered
      .map((pkg) => {
        const qs = pkg.questionIds.map((id) => window.CPNS_QUESTION_MAP[id]).filter(Boolean);
        const counts = { TWK: 0, TIU: 0, TKP: 0 };
        qs.forEach((q) => {
          counts[q.subtest] += 1;
        });
        const lastAttempt = (state.history || []).find((h) => h.packageId === pkg.id);
        const lastBadge = lastAttempt
          ? `<div class="pkg-last-score ${lastAttempt.evaluation.passed ? 'pass' : 'fail'}">
               Skor Terakhir: <strong>${lastAttempt.evaluation.totalScore}</strong>/${lastAttempt.evaluation.totalMax}
               (${lastAttempt.evaluation.passed ? 'Lulus PG' : 'Belum PG'})
             </div>`
          : `<div class="pkg-last-score neutral">Gratis Akses • Belum Dikerjakan</div>`;

        return `<article class="package-card accent-${esc(pkg.accent)}">
          <div class="package-visual visual-${esc(pkg.accent)}">
            <div class="package-visual-badges">
              <span class="type-pill">${esc(pkg.typeLabel || 'Try Out Online')}</span>
              <span class="bestseller-pill">★ ${esc(pkg.badge)}</span>
            </div>
            <div class="package-visual-main">
              <span class="package-code-light">${esc(pkg.code)}</span>
              <strong>${qs.length} Soal • ${pkg.durationMinutes} Menit</strong>
            </div>
          </div>
          <div class="package-body">
            <h3>${esc(pkg.title)}</h3>
            <p class="package-desc">${esc(pkg.subtitle)}</p>
            <div class="package-chips">
              <span class="chip">TWK ${counts.TWK}</span>
              <span class="chip">TIU ${counts.TIU}</span>
              <span class="chip">TKP ${counts.TKP}</span>
              <span class="chip">Pembahasan + PG</span>
            </div>
            <div class="package-card-footer">
              ${lastBadge}
              <button type="button" class="btn btn-primary btn-block" data-action="open-lobby" data-package-id="${esc(pkg.id)}">
                Buka Lobby &amp; Mulai Try Out →
              </button>
            </div>
          </div>
        </article>`;
      })
      .join('');
  }

  function renderDashboard(state, practiceConfig, uiState) {
    const stats = computeAggregateStats(state);
    const jalur = window.CPNS_JALUR_PROFILES[state.profile.jalur] || window.CPNS_JALUR_PROFILES.umum;
    const active = state.activeSession;
    const activeCat = (uiState && uiState.pkgCategory) || 'ALL';
    const pkgSearch = (uiState && uiState.pkgSearch) || '';
    const openFaq = uiState && typeof uiState.openFaqIndex === 'number' ? uiState.openFaqIndex : 0;

    const activeBanner = active
      ? `<div class="resume-banner" role="region" aria-label="Sesi berjalan">
          <div class="resume-banner-left">
            <span class="pulse-dot" aria-hidden="true"></span>
            <div>
              <strong>Sesi Belum Selesai: ${esc(active.title)}</strong>
              <p>${Object.keys(active.answers || {}).length} dari ${active.questionIds.length} soal telah dijawab • Mode ${active.mode === 'belajar' ? 'Belajar Langsung' : 'Simulasi CAT'}</p>
            </div>
          </div>
          <div class="resume-banner-actions">
            <button type="button" class="btn btn-primary" data-action="resume-session">Lanjutkan Mengerjakan →</button>
            <button type="button" class="btn btn-ghost-danger" data-action="discard-session">Hapus Sesi</button>
          </div>
        </div>`
      : '';

    const catPillsHtml = (window.CPNS_PACKAGE_CATEGORIES || [])
      .map(
        (c) => `<button type="button" class="cat-pill${activeCat === c.id ? ' active' : ''}" data-action="set-pkg-category" data-category="${esc(c.id)}">${esc(c.label)}</button>`
      )
      .join('');

    const packagesHtml = renderPackagesGrid(state, uiState);

    const subtestVal = practiceConfig.subtest || 'ALL';
    const topicOptions =
      subtestVal === 'ALL'
        ? [
            ...window.CPNS_TOPICS_BY_SUBTEST.TWK,
            ...window.CPNS_TOPICS_BY_SUBTEST.TIU,
            ...window.CPNS_TOPICS_BY_SUBTEST.TKP
          ]
        : window.CPNS_TOPICS_BY_SUBTEST[subtestVal] || [];

    const totalBankCount = window.CPNS_QUESTIONS.length;
    const twkBankCount = window.CPNS_QUESTIONS.filter((q) => q.subtest === 'TWK').length;
    const tiuBankCount = window.CPNS_QUESTIONS.filter((q) => q.subtest === 'TIU').length;
    const tkpBankCount = window.CPNS_QUESTIONS.filter((q) => q.subtest === 'TKP').length;
    const seenCount = window.CPNS_ENGINE.getSeenQuestionIds(state.history).size;
    const seenPct = totalBankCount > 0 ? Math.round((seenCount / totalBankCount) * 100) : 0;

    const topicSelectHtml = [
      `<option value="ALL"${practiceConfig.topic === 'ALL' ? ' selected' : ''}>Semua Topik (${subtestVal === 'ALL' ? `${totalBankCount} soal tersedia` : subtestVal})</option>`,
      ...topicOptions.map((t) => {
        const count = window.CPNS_QUESTIONS.filter(
          (q) => (subtestVal === 'ALL' || q.subtest === subtestVal) && q.topic === t
        ).length;
        return `<option value="${esc(t)}"${practiceConfig.topic === t ? ' selected' : ''}>${esc(t)} (${count} soal)</option>`;
      })
    ].join('');

    const wrongCount = (state.wrongIds || []).filter((id) => window.CPNS_QUESTION_MAP[id]).length;
    const bookmarkCount = (state.bookmarks || []).filter((id) => window.CPNS_QUESTION_MAP[id]).length;

    const faqHtml = FAQ_ITEMS.map((item, idx) => {
      const isOpen = openFaq === idx;
      return `<div class="faq-item${isOpen ? ' open' : ''}">
        <button type="button" class="faq-trigger" data-action="toggle-faq" data-faq-index="${idx}" aria-expanded="${isOpen ? 'true' : 'false'}">
          <span>${esc(item.q)}</span>
          <span class="faq-chevron" aria-hidden="true">${isOpen ? '−' : '+'}</span>
        </button>
        ${isOpen ? `<div class="faq-panel"><p>${esc(item.a)}</p></div>` : ''}
      </div>`;
    }).join('');

    return `
      <section class="hero-section">
        <div class="hero-blob blob-1" aria-hidden="true"></div>
        <div class="hero-blob blob-2" aria-hidden="true"></div>

        <div class="hero-content">
          <span class="hero-pill">
            <span class="hero-pill-icon" aria-hidden="true">★</span>
            Sesuai Kisi-kisi Terbaru, HOTS, dan Soal FR
          </span>
          <h1>Yuk Belajar <span class="hero-highlight">CPNS</span> dengan Bank Soal dan <span class="hero-highlight">Tryout</span> Terukur</h1>
          <p class="hero-subtitle">
            Latihan online dengan <strong>${totalBankCount} soal TWK, TIU, dan TKP</strong> sesuai kisi-kisi terbaru, soal Figural SVG, serta FR pilihan. Dilengkapi skor instan, pembahasan lengkap, analisis kelemahan, dan simulasi peringkat.
          </p>
          <div class="hero-actions">
            <button type="button" class="btn btn-hero-solid btn-lg" data-action="scroll-to" data-target="section-packages">
              Lihat Paket Belajar
            </button>
            <button type="button" class="btn btn-hero-glass btn-lg" data-action="scroll-to" data-target="section-sampler">
              Coba Simulasi 5 Soal →
            </button>
          </div>
          <div class="hero-stats-strip">
            <div class="hero-stat-item">
              <strong>${totalBankCount} Soal Unik</strong>
              <span>70 TWK · 80 TIU · 100 TKP</span>
            </div>
            <div class="hero-stat-item">
              <strong>6 Paket CAT</strong>
              <span>Batch 1, Batch 2 &amp; Acak Pintar</span>
            </div>
            <div class="hero-stat-item">
              <strong>65 · 80 · 166</strong>
              <span>Ambang Batas Resmi</span>
            </div>
          </div>
        </div>

        <aside class="readiness-card" aria-label="Ringkasan kesiapan SKD">
          <div class="floating-badge fb-top">★ 4.9/5 Standar CAT BKN</div>
          <div class="floating-badge fb-bottom">✓ Update Soal HOTS &amp; FR</div>

          <div class="readiness-header">
            <div>
              <span class="muted-label">Profil Belajar</span>
              <h2>${esc(state.profile.name)}</h2>
              <p class="readiness-target">${esc(state.profile.targetInstansi)}</p>
            </div>
            <button type="button" class="btn-icon-text" data-action="open-profile-modal" title="Ubah Profil">Atur</button>
          </div>

          <div class="readiness-metrics">
            <div class="metric-box">
              <span class="metric-val">${stats.bestFullScore || '—'}</span>
              <span class="metric-lbl">Skor Terbaik</span>
            </div>
            <div class="metric-box">
              <span class="metric-val">${stats.totalSessions}</span>
              <span class="metric-lbl">Sesi Selesai</span>
            </div>
            <div class="metric-box">
              <span class="metric-val">${stats.avgPercent}%</span>
              <span class="metric-lbl">Rata-rata</span>
            </div>
          </div>

          <div class="readiness-bars">
            <div class="mini-bar-row">
              <div class="mini-bar-meta">
                <span>Cakupan Bank Soal</span>
                <strong>${seenCount}/${totalBankCount} (${seenPct}%)</strong>
              </div>
              <div class="mini-bar-track">
                <div class="mini-bar-fill fill-coverage" style="width: ${seenPct}%"></div>
              </div>
            </div>
            ${['TWK', 'TIU', 'TKP']
              .map((st) => {
                const p = stats.subtestPct[st];
                return `<div class="mini-bar-row">
                  <div class="mini-bar-meta">
                    <span>Penguasaan ${st}</span>
                    <strong>${p}%</strong>
                  </div>
                  <div class="mini-bar-track">
                    <div class="mini-bar-fill fill-${st.toLowerCase()}" style="width: ${p}%"></div>
                  </div>
                </div>`;
              })
              .join('')}
          </div>
        </aside>
      </section>

      ${activeBanner}

      <section class="section-block sampler-section" id="section-sampler">
        <div class="section-center-head">
          <span class="section-kicker">SIMULASI TRY OUT</span>
          <h2>Coba Simulasi Try Out CPNS</h2>
          <p>Kerjakan 5 contoh soal HOTS &amp; FR berikut, lalu lihat nilai dan pembahasannya. Gratis, langsung di sini!</p>
        </div>
        ${renderSamplerCard(uiState && uiState.sampler)}
        <p class="sampler-footnote">*Ini simulasi singkat 5 soal. Try Out lengkap 110 soal dengan ambang batas resmi &amp; ranking benchmark ada pada Paket Belajar di bawah.</p>
      </section>

      <section class="section-block" id="section-packages">
        <div class="section-head">
          <div>
            <span class="section-kicker">PALING DIMINATI</span>
            <h2>Paket Belajar &amp; Try Out CAT</h2>
          </div>
          <p class="section-note">Jalur passing grade aktif: <strong>${esc(jalur.label)}</strong></p>
        </div>

        <div class="catalog-toolbar">
          <div class="cat-pills" role="tablist" aria-label="Filter kategori paket">${catPillsHtml}</div>
          <div class="catalog-search">
            <input type="search" id="pkg-search-input" value="${esc(pkgSearch)}" placeholder="Cari paket belajar (contoh: Batch 1, HOTS, Bundle)..." aria-label="Cari paket belajar">
          </div>
        </div>

        <div class="packages-grid" id="packages-grid-container">
          ${packagesHtml}
        </div>
      </section>

      <section class="section-block features-band" aria-label="Keunggulan platform">
        <div class="features-grid">
          <div class="feature-tile">
            <span class="feature-icon" aria-hidden="true">⏱</span>
            <h3>Simulasi CAT BKN</h3>
            <p>Antarmuka ujian lengkap dengan timer hitung mundur, navigator nomor, dan tanda Ragu-ragu.</p>
          </div>
          <div class="feature-tile">
            <span class="feature-icon" aria-hidden="true">⚡</span>
            <h3>Hasil Langsung Keluar</h3>
            <p>Skor total, rincian TWK/TIU/TKP, dan status ambang batas KemenPANRB langsung tampil seketika.</p>
          </div>
          <div class="feature-tile">
            <span class="feature-icon" aria-hidden="true">📘</span>
            <h3>Pembahasan + Trik Cepat</h3>
            <p>Setiap soal dilengkapi kunci jawaban atau bobot TKP 1–5 beserta cara cepat pengerjaan.</p>
          </div>
          <div class="feature-tile">
            <span class="feature-icon" aria-hidden="true">📊</span>
            <h3>Analisis Kelemahan</h3>
            <p>Ketahui topik terlemah dan ulangi soal salah secara otomatis hingga benar-benar dikuasai.</p>
          </div>
        </div>
      </section>

      <section class="section-block two-col-tools" id="section-practice">
        <div class="tool-card">
          <div class="section-head compact">
            <div>
              <span class="section-kicker">LATIHAN TERARAH</span>
              <h2>Drill Soal per Subtes &amp; Topik</h2>
            </div>
          </div>
          <p class="tool-desc">Fokuskan latihan pada materi tertentu dengan pilihan <strong>Mode Belajar</strong> (pembahasan langsung keluar setelah memilih jawaban) atau <strong>Mode Ujian</strong>.</p>

          <form id="practice-builder-form" class="builder-grid">
            <div class="field">
              <label for="prac-subtest">Subtes SKD</label>
              <select id="prac-subtest" name="subtest">
                <option value="ALL"${subtestVal === 'ALL' ? ' selected' : ''}>Semua Subtes (${totalBankCount} soal)</option>
                <option value="TWK"${subtestVal === 'TWK' ? ' selected' : ''}>TWK — Wawasan Kebangsaan (${twkBankCount} soal)</option>
                <option value="TIU"${subtestVal === 'TIU' ? ' selected' : ''}>TIU — Intelegensia Umum (${tiuBankCount} soal)</option>
                <option value="TKP"${subtestVal === 'TKP' ? ' selected' : ''}>TKP — Karakteristik Pribadi (${tkpBankCount} soal)</option>
              </select>
            </div>

            <div class="field">
              <label for="prac-topic">Topik Spesifik</label>
              <select id="prac-topic" name="topic">
                ${topicSelectHtml}
              </select>
            </div>

            <div class="field">
              <label for="prac-count">Jumlah Soal</label>
              <select id="prac-count" name="count">
                <option value="5"${practiceConfig.count === '5' ? ' selected' : ''}>5 Soal (Kilat)</option>
                <option value="10"${practiceConfig.count === '10' ? ' selected' : ''}>10 Soal</option>
                <option value="15"${practiceConfig.count === '15' ? ' selected' : ''}>15 Soal</option>
                <option value="25"${practiceConfig.count === '25' ? ' selected' : ''}>25 Soal</option>
                <option value="40"${practiceConfig.count === '40' ? ' selected' : ''}>40 Soal</option>
                <option value="ALL"${practiceConfig.count === 'ALL' ? ' selected' : ''}>Semua Soal Tersedia</option>
              </select>
            </div>

            <div class="field">
              <label for="prac-mode">Mode Pengerjaan</label>
              <select id="prac-mode" name="mode">
                <option value="belajar"${practiceConfig.mode === 'belajar' ? ' selected' : ''}>Mode Belajar (Pembahasan Langsung)</option>
                <option value="ujian"${practiceConfig.mode === 'ujian' ? ' selected' : ''}>Mode Ujian (Timer &amp; Skor Akhir)</option>
              </select>
            </div>

            <label class="checkbox-inline builder-span">
              <input type="checkbox" id="prac-unseen"${practiceConfig.prioritizeUnseen !== false ? ' checked' : ''}>
              <span>Prioritaskan soal yang belum pernah saya kerjakan</span>
            </label>

            <label class="checkbox-inline builder-span">
              <input type="checkbox" id="prac-shuffle"${practiceConfig.shuffle ? ' checked' : ''}>
              <span>Acak urutan soal agar tidak menghafal posisi nomor</span>
            </label>

            <div class="builder-span">
              <button type="submit" class="btn btn-primary btn-block">Mulai Latihan Terarah →</button>
            </div>
          </form>
        </div>

        <div class="tool-card">
          <div class="section-head compact">
            <div>
              <span class="section-kicker">PERBAIKAN &amp; REVIEW</span>
              <h2>Antrean Soal Salah &amp; Ditandai</h2>
            </div>
          </div>
          <p class="tool-desc">Setiap soal yang pernah salah (atau skor TKP ≤ 3) otomatis masuk ke daftar perbaikan hingga Anda menjawabnya tepat (poin 5).</p>

          <div class="queue-stats">
            <div class="queue-box queue-wrong">
              <span class="queue-num">${wrongCount}</span>
              <div>
                <strong>Soal Perlu Perbaikan</strong>
                <p>Otomatis terhapus saat sudah dikuasai</p>
              </div>
            </div>
            <div class="queue-box queue-bookmark">
              <span class="queue-num">${bookmarkCount}</span>
              <div>
                <strong>Soal Ditandai (Bookmark)</strong>
                <p>Kumpulan soal pilihan untuk diulas ulang</p>
              </div>
            </div>
          </div>

          <div class="queue-actions">
            <button type="button" class="btn btn-primary btn-block" data-action="start-wrong-drill"${wrongCount === 0 ? ' disabled' : ''}>
              Latih Ulang Soal Salah (${wrongCount})
            </button>
            <button type="button" class="btn btn-outline btn-block" data-action="start-bookmark-drill"${bookmarkCount === 0 ? ' disabled' : ''}>
              Latih Soal Ditandai (${bookmarkCount})
            </button>
          </div>
        </div>
      </section>

      <section class="section-block faq-section" id="section-faq">
        <div class="section-center-head">
          <span class="section-kicker">BANTUAN &amp; PANDUAN</span>
          <h2>Pertanyaan yang Sering Diajukan (FAQ)</h2>
          <p>Informasi cepat mengenai simulasi CAT, passing grade resmi, dan cara mengoptimalkan latihan.</p>
        </div>
        <div class="faq-list">${faqHtml}</div>
      </section>
    `;
  }

  function renderLobby(pkg, state) {
    const questions = pkg.questionIds.map((id) => window.CPNS_QUESTION_MAP[id]).filter(Boolean);
    const meta = window.CPNS_ENGINE.computePassingThresholds(questions, state.profile.jalur);
    const th = meta.thresholds;

    const jalurCards = Object.values(window.CPNS_JALUR_PROFILES)
      .map((j) => {
        const active = j.id === state.profile.jalur;
        return `<button type="button" class="jalur-pill${active ? ' active' : ''}" data-action="select-jalur" data-jalur="${esc(j.id)}">
          <strong>${esc(j.label)}</strong>
          <span>${esc(j.description)}</span>
        </button>`;
      })
      .join('');

    return `
      <div class="subpage-wrap">
        <button type="button" class="back-link" data-action="go-home">← Kembali ke Daftar Paket</button>

        <div class="lobby-card">
          <div class="lobby-header">
            <div>
              <span class="package-code">${esc(pkg.code)}</span>
              <h1>${esc(pkg.title)}</h1>
              <p class="lobby-subtitle">${esc(pkg.subtitle)}</p>
            </div>
            <div class="lobby-time-box">
              <span>Durasi Ujian</span>
              <strong>${pkg.durationMinutes} Menit</strong>
            </div>
          </div>

          <div class="lobby-section">
            <h3>1. Pilih Jalur Penetapan Nilai Ambang Batas (Passing Grade)</h3>
            <div class="jalur-grid">${jalurCards}</div>
          </div>

          <div class="lobby-section">
            <h3>2. Komposisi Soal &amp; Target Ambang Batas ${meta.isStandardFull ? '(Standar Resmi)' : '(Skala Proporsional Paket)'}</h3>
            <div class="lobby-breakdown">
              <div class="breakdown-tile tile-twk">
                <span class="st-tag">TWK</span>
                <strong>${meta.counts.TWK} Soal</strong>
                <span>Bobot: Benar +5, Salah/Kosong 0</span>
                <span class="pg-target">Maks ${meta.max.TWK} • Target PG: ${th.TWK !== null ? `≥ ${th.TWK}` : 'Ikut Kumulatif'}</span>
              </div>
              <div class="breakdown-tile tile-tiu">
                <span class="st-tag">TIU</span>
                <strong>${meta.counts.TIU} Soal</strong>
                <span>Bobot: Benar +5, Salah/Kosong 0</span>
                <span class="pg-target">Maks ${meta.max.TIU} • Target PG: ${th.TIU !== null ? `≥ ${th.TIU}` : '—'}</span>
              </div>
              <div class="breakdown-tile tile-tkp">
                <span class="st-tag">TKP</span>
                <strong>${meta.counts.TKP} Soal</strong>
                <span>Bobot: Gradasi 1 s.d. 5, Kosong 0</span>
                <span class="pg-target">Maks ${meta.max.TKP} • Target PG: ${th.TKP !== null ? `≥ ${th.TKP}` : 'Ikut Kumulatif'}</span>
              </div>
            </div>
            ${th.cumulative !== null ? `<p class="cumulative-callout">Syarat Kumulatif Total Jalur ${esc(meta.jalur.label)}: Minimal <strong>${th.cumulative}</strong> dari ${meta.max.total} poin.</p>` : ''}
            ${pkg.dynamicCounts ? `<p class="cumulative-callout">Mode <strong>Acak Pintar</strong>: Saat dimulai, sistem otomatis mengambil komposisi soal baru dari 250 bank soal dengan memprioritaskan soal yang belum pernah Anda coba.</p>` : ''}
          </div>

          <div class="lobby-section lobby-rules">
            <h3>3. Tata Cara Simulasi CAT &amp; Pintasan Keyboard</h3>
            <ul>
              <li>Timer berjalan otomatis saat simulasi dimulai dan jawaban tersimpan otomatis ke perangkat Anda.</li>
              <li>Anda dapat berpindah bebas antarnomor, menandai soal <strong>Ragu-ragu</strong> (kuning), dan menghapus pilihan kapan saja sebelum waktu habis.</li>
              <li>Pintasan keyboard: tekan <code>A–E</code> atau <code>1–5</code> untuk memilih jawaban, <code>← / →</code> untuk berpindah soal, <code>R</code> untuk Ragu-ragu, dan <code>B</code> untuk Bookmark.</li>
            </ul>
          </div>

          <div class="lobby-cta">
            <button type="button" class="btn btn-outline btn-lg" data-action="go-home">Batal</button>
            <button type="button" class="btn btn-primary btn-lg" data-action="start-package" data-package-id="${esc(pkg.id)}">
              Mulai Simulasi CAT Sekarang →
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function renderOptionContent(opt, idx, isSelected, extraClass, badgeRightHtml) {
    const letter = LETTERS[idx];
    if (opt && typeof opt === 'object' && opt.svg) {
      return `
        <button type="button" class="option-card option-figural${isSelected ? ' selected' : ''}${extraClass ? ' ' + extraClass : ''}" data-action="select-option" data-option-index="${idx}">
          <div class="option-figural-head">
            <span class="option-key">${letter}</span>
            <span class="option-figural-lbl">${esc(opt.label || `Opsi ${letter}`)}</span>
            ${badgeRightHtml || ''}
          </div>
          <div class="option-figural-art">${opt.svg}</div>
        </button>
      `;
    }

    return `
      <button type="button" class="option-card${isSelected ? ' selected' : ''}${extraClass ? ' ' + extraClass : ''}" data-action="select-option" data-option-index="${idx}">
        <span class="option-key">${letter}</span>
        <span class="option-text">${esc(opt)}</span>
        ${badgeRightHtml || ''}
      </button>
    `;
  }

  function renderInstantFeedback(q, chosenIdx) {
    if (typeof chosenIdx !== 'number') return '';

    if (q.subtest === 'TKP') {
      const earned = q.scores[chosenIdx] || 0;
      const bestIdx = q.scores.indexOf(5);
      const tone = earned === 5 ? 'fb-good' : earned >= 4 ? 'fb-mid' : 'fb-low';
      return `
        <div class="instant-feedback ${tone}">
          <div class="fb-head">
            <strong>Skor Pilihan ${LETTERS[chosenIdx]}: +${earned} Poin (Maks 5 Poin)</strong>
            <span>Opsi Poin Tertinggi (5): ${LETTERS[bestIdx]}</span>
          </div>
          <p><strong>Pembahasan:</strong> ${esc(q.explanation)}</p>
          ${q.tip ? `<p class="fb-tip"><strong>Poin Kunci:</strong> ${esc(q.tip)}</p>` : ''}
        </div>
      `;
    }

    const isRight = chosenIdx === q.correctIndex;
    return `
      <div class="instant-feedback ${isRight ? 'fb-good' : 'fb-low'}">
        <div class="fb-head">
          <strong>${isRight ? '✓ Jawaban Tepat (+5 Poin)' : `✕ Kurang Tepat — Kunci: ${LETTERS[q.correctIndex]}`}</strong>
          <span>Jawaban Anda: ${LETTERS[chosenIdx]}</span>
        </div>
        <p><strong>Pembahasan:</strong> ${esc(q.explanation)}</p>
        ${q.tip ? `<p class="fb-tip"><strong>Trik Cepat:</strong> ${esc(q.tip)}</p>` : ''}
      </div>
    `;
  }

  function renderExam(session, state, uiState) {
    const qIds = session.questionIds;
    const currentIdx = Math.min(Math.max(0, session.currentIndex), qIds.length - 1);
    const qId = qIds[currentIdx];
    const q = window.CPNS_QUESTION_MAP[qId];
    const chosen = session.answers[qId];
    const isFlagged = Boolean(session.flagged[qId]);
    const isBookmarked = (state.bookmarks || []).includes(qId);
    const isLearn = session.mode === 'belajar';

    const answeredCount = qIds.filter((id) => typeof session.answers[id] === 'number').length;
    const flaggedCount = qIds.filter((id) => Boolean(session.flagged[id])).length;
    const emptyCount = qIds.length - answeredCount;
    const progressPct = Math.round((answeredCount / qIds.length) * 100);

    const remaining = session.remainingSec;
    let timerClass = 'timer-pill';
    if (!isLearn) {
      if (remaining <= 300) timerClass += ' timer-danger';
      else if (remaining <= 900) timerClass += ' timer-warn';
    }
    const timerText = isLearn ? `Waktu: ${formatDuration(session.elapsedSec || 0)}` : formatDuration(remaining);

    const isFiguralOptions = q.options.some((opt) => opt && typeof opt === 'object' && opt.svg);

    const optionsHtml = q.options
      .map((opt, idx) => {
        const isSel = chosen === idx;
        let extra = '';
        let rightBadge = '';
        if (isLearn && typeof chosen === 'number') {
          if (q.subtest === 'TKP') {
            const pts = q.scores[idx];
            if (pts === 5) extra = 'opt-correct';
            else if (isSel && pts < 5) extra = 'opt-warn';
            rightBadge = `<span class="tkp-score-chip score-${pts}">${pts} Poin</span>`;
          } else {
            if (idx === q.correctIndex) extra = 'opt-correct';
            else if (isSel && idx !== q.correctIndex) extra = 'opt-wrong';
          }
        }
        return renderOptionContent(opt, idx, isSel, extra, rightBadge);
      })
      .join('');

    const presentSubtests = ['TWK', 'TIU', 'TKP'].filter((st) =>
      qIds.some((id) => window.CPNS_QUESTION_MAP[id]?.subtest === st)
    );

    const filterSubtest = uiState.examNavFilter || 'ALL';
    const navButtons = qIds
      .map((id, idx) => {
        const item = window.CPNS_QUESTION_MAP[id];
        if (filterSubtest !== 'ALL' && item.subtest !== filterSubtest) return '';
        const hasAns = typeof session.answers[id] === 'number';
        const hasFlag = Boolean(session.flagged[id]);
        let cls = 'nav-num';
        if (idx === currentIdx) cls += ' current';
        if (hasFlag) cls += ' flagged';
        else if (hasAns) cls += ' answered';
        return `<button type="button" class="${cls}" data-action="jump-question" data-index="${idx}" title="No. ${idx + 1} (${item.subtest})">${idx + 1}</button>`;
      })
      .join('');

    const fontSize = state.profile.fontSize || 'md';

    return `
      <div class="exam-shell font-${esc(fontSize)}">
        <header class="exam-topbar">
          <div class="exam-topbar-left">
            <span class="exam-title-badge">${isLearn ? 'MODE BELAJAR' : 'SIMULASI CAT'}</span>
            <strong class="exam-package-name">${esc(session.title)}</strong>
          </div>

          <div class="exam-topbar-center">
            <div class="exam-progress-mini">
              <span>Terjawab ${answeredCount}/${qIds.length}</span>
              <div class="exam-progress-track"><div class="exam-progress-fill" style="width:${progressPct}%"></div></div>
            </div>
          </div>

          <div class="exam-topbar-right">
            <div class="font-controls" role="group" aria-label="Ukuran teks soal">
              <button type="button" class="btn-font${fontSize === 'sm' ? ' active' : ''}" data-action="set-font" data-size="sm">A-</button>
              <button type="button" class="btn-font${fontSize === 'md' ? ' active' : ''}" data-action="set-font" data-size="md">A</button>
              <button type="button" class="btn-font${fontSize === 'lg' ? ' active' : ''}" data-action="set-font" data-size="lg">A+</button>
            </div>
            <div class="${timerClass}" id="exam-timer-display" aria-live="off">${timerText}</div>
            <button type="button" class="btn btn-outline-sm mobile-nav-toggle" data-action="toggle-nav-drawer">
              Nomor (${answeredCount}/${qIds.length})
            </button>
            <button type="button" class="btn btn-outline-sm" data-action="pause-exit">Simpan &amp; Keluar</button>
            <button type="button" class="btn btn-danger-sm" data-action="request-submit">Selesai</button>
          </div>
        </header>

        <div class="exam-workspace">
          <section class="question-pane" aria-label="Area soal ujian">
            <div class="question-card">
              <div class="question-meta-bar">
                <div class="q-meta-left">
                  <span class="q-number-pill">Soal No. ${currentIdx + 1} / ${qIds.length}</span>
                  <span class="subtest-pill ${subtestBadgeClass(q.subtest)}">${q.subtest}</span>
                  <span class="topic-pill">${esc(q.topic)}</span>
                  <span class="diff-pill">${esc(q.difficulty)}</span>
                </div>
                <div class="q-meta-right">
                  ${isFlagged ? '<span class="flag-indicator">Ditandai Ragu-ragu</span>' : ''}
                  <button type="button" class="btn-bookmark${isBookmarked ? ' active' : ''}" data-action="toggle-bookmark" data-question-id="${esc(q.id)}">
                    ${isBookmarked ? '★ Disimpan' : '☆ Simpan Soal'}
                  </button>
                </div>
              </div>

              <div class="question-body">
                <p class="question-text">${formatQuestionText(q.question)}</p>
                ${q.svg ? `<div class="figural-stage">${q.svg}</div>` : ''}
              </div>

              <div class="options-container ${isFiguralOptions ? 'options-figural-grid' : 'options-list'}">
                ${optionsHtml}
              </div>

              ${isLearn ? renderInstantFeedback(q, chosen) : ''}

              <div class="question-actions-bar">
                <div class="qa-left">
                  <button type="button" class="btn btn-outline" data-action="prev-question"${currentIdx === 0 ? ' disabled' : ''}>
                    ← Sebelumnya
                  </button>
                  <button type="button" class="btn btn-flag${isFlagged ? ' active' : ''}" data-action="toggle-flag">
                    ${isFlagged ? '✓ Ragu-ragu' : 'Tandai Ragu-ragu'}
                  </button>
                  <button type="button" class="btn btn-ghost" data-action="clear-answer"${typeof chosen !== 'number' ? ' disabled' : ''}>
                    Hapus Pilihan
                  </button>
                </div>
                <div class="qa-right">
                  ${
                    currentIdx < qIds.length - 1
                      ? `<button type="button" class="btn btn-primary" data-action="next-question">Simpan &amp; Lanjutkan →</button>`
                      : `<button type="button" class="btn btn-success" data-action="request-submit">Selesai &amp; Lihat Hasil →</button>`
                  }
                </div>
              </div>
            </div>
          </section>

          <aside class="nav-pane${uiState.navDrawerOpen ? ' open' : ''}" aria-label="Navigasi nomor soal">
            <div class="nav-pane-card">
              <div class="nav-pane-header">
                <h3>Navigasi Soal</h3>
                <button type="button" class="btn-close-drawer" data-action="toggle-nav-drawer" aria-label="Tutup panel">✕</button>
              </div>

              <div class="nav-legend">
                <span><i class="dot dot-answered"></i>Dijawab (${answeredCount})</span>
                <span><i class="dot dot-flagged"></i>Ragu (${flaggedCount})</span>
                <span><i class="dot dot-empty"></i>Kosong (${emptyCount})</span>
              </div>

              ${
                presentSubtests.length > 1
                  ? `<div class="nav-filter-tabs">
                      <button type="button" class="nav-tab${filterSubtest === 'ALL' ? ' active' : ''}" data-action="set-nav-filter" data-filter="ALL">Semua</button>
                      ${presentSubtests
                        .map(
                          (st) =>
                            `<button type="button" class="nav-tab${filterSubtest === st ? ' active' : ''}" data-action="set-nav-filter" data-filter="${st}">${st}</button>`
                        )
                        .join('')}
                    </div>`
                  : ''
              }

              <div class="nav-grid">
                ${navButtons}
              </div>

              <div class="nav-pane-footer">
                <button type="button" class="btn btn-primary btn-block" data-action="request-submit">
                  Kumpulkan &amp; Selesai Ujian
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    `;
  }

  function renderResult(attempt, state) {
    const ev = attempt.evaluation;
    const th = ev.thresholds;

    const subtestCards = ['TWK', 'TIU', 'TKP']
      .filter((st) => ev.subtests[st].count > 0)
      .map((st) => {
        const data = ev.subtests[st];
        const threshold = th[st];
        const isPass = ev.subtestPass[st];
        const pct = data.max > 0 ? Math.round((data.score / data.max) * 100) : 0;
        const pgPct = threshold && data.max > 0 ? Math.round((threshold / data.max) * 100) : null;

        let detailLine = '';
        if (st === 'TKP') {
          const d = data.distribution;
          detailLine = `Poin 5: <strong>${d[5]}</strong> • Poin 4: <strong>${d[4]}</strong> • Poin ≤3: <strong>${d[3] + d[2] + d[1]}</strong> • Kosong: <strong>${data.empty}</strong>`;
        } else {
          detailLine = `Benar: <strong>${data.correct}</strong> • Salah: <strong>${data.wrong}</strong> • Kosong: <strong>${data.empty}</strong>`;
        }

        return `<div class="subtest-result-card">
          <div class="sr-head">
            <span class="subtest-pill ${subtestBadgeClass(st)}">${st}</span>
            <span class="status-tag ${isPass ? 'tag-pass' : 'tag-fail'}">${isPass ? 'Memenuhi PG' : 'Di Bawah PG'}</span>
          </div>
          <div class="sr-score-row">
            <strong>${data.score}</strong>
            <span>/ ${data.max} maks</span>
          </div>
          <div class="pg-bar-wrap">
            <div class="pg-bar-track">
              <div class="pg-bar-fill ${isPass ? 'fill-pass' : 'fill-fail'}" style="width:${pct}%"></div>
              ${pgPct !== null ? `<div class="pg-threshold-line" style="left:${pgPct}%" title="Ambang Batas: ${threshold}"></div>` : ''}
            </div>
            <div class="pg-bar-labels">
              <span>${pct}% penguasaan</span>
              <span>${threshold !== null ? `Ambang Batas: ${threshold}` : 'Kumulatif'}</span>
            </div>
          </div>
          <p class="sr-detail">${detailLine}</p>
        </div>`;
      })
      .join('');

    const sortedTopics = [...ev.topicBreakdown].sort((a, b) => a.percent - b.percent);
    const topicRows = sortedTopics
      .map((t) => {
        const tone = t.percent >= 80 ? 'good' : t.percent >= 60 ? 'mid' : 'weak';
        return `<div class="topic-bar-row">
          <div class="topic-bar-info">
            <span class="subtest-mini ${subtestBadgeClass(t.subtest)}">${t.subtest}</span>
            <strong>${esc(t.topic)}</strong>
            <span class="topic-score-text">${t.score}/${t.max} (${t.percent}%)</span>
          </div>
          <div class="topic-bar-actions">
            <div class="topic-track"><div class="topic-fill tone-${tone}" style="width:${t.percent}%"></div></div>
            ${
              t.percent < 80
                ? `<button type="button" class="btn-mini-drill" data-action="drill-topic" data-subtest="${t.subtest}" data-topic="${esc(t.topic)}">Latih Topik</button>`
                : '<span class="mastered-tag">Kuat</span>'
            }
          </div>
        </div>`;
      })
      .join('');

    const showLeaderboard = attempt.kind === 'tryout' && attempt.questionIds.length >= 20;
    let leaderboardHtml = '';
    if (showLeaderboard) {
      const rows = window.CPNS_ENGINE.buildBenchmarkLeaderboard(
        ev,
        state.profile.name,
        state.profile.targetInstansi
      );
      const userRow = rows.find((r) => r.isUser);
      leaderboardHtml = `
        <section class="result-panel">
          <div class="panel-head">
            <div>
              <h3>Simulasi Peringkat Benchmark</h3>
              <p class="muted-note">Perbandingan terkalibrasi lokal terhadap 10 profil peserta acuan (peringkat Anda: <strong>#${userRow.rank} dari ${rows.length}</strong>).</p>
            </div>
            <span class="local-badge">Benchmark Lokal</span>
          </div>
          <div class="table-scroll">
            <table class="rank-table">
              <thead>
                <tr>
                  <th>Peringkat</th>
                  <th>Peserta</th>
                  <th>Target Instansi</th>
                  <th>TWK</th>
                  <th>TIU</th>
                  <th>TKP</th>
                  <th>Total</th>
                  <th>Status PG</th>
                </tr>
              </thead>
              <tbody>
                ${rows
                  .map(
                    (r) => `<tr class="${r.isUser ? 'row-user' : ''}">
                      <td><strong>#${r.rank}</strong></td>
                      <td>${esc(r.name)} ${r.isUser ? '<span class="you-pill">Anda</span>' : ''}</td>
                      <td>${esc(r.instansi)}</td>
                      <td>${r.twk}</td>
                      <td>${r.tiu}</td>
                      <td>${r.tkp}</td>
                      <td><strong>${r.total}</strong></td>
                      <td><span class="status-tag ${r.passed ? 'tag-pass' : 'tag-fail'}">${r.passed ? 'Lulus' : 'Gugur'}</span></td>
                    </tr>`
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
        </section>
      `;
    }

    const avgSec = attempt.questionIds.length > 0 ? Math.round(attempt.durationUsedSec / attempt.questionIds.length) : 0;

    return `
      <div class="subpage-wrap">
        <div class="result-hero ${ev.passed ? 'hero-pass' : 'hero-fail'}">
          <div class="result-hero-main">
            <span class="result-kicker">${esc(attempt.title)} • ${esc(ev.jalur.label)}</span>
            <h1>${ev.passed ? 'Selamat! Memenuhi Nilai Ambang Batas (Passing Grade)' : 'Belum Memenuhi Nilai Ambang Batas SKD'}</h1>
            <p>
              ${
                ev.passed
                  ? 'Seluruh subtes melewati nilai ambang batas. Pertahankan konsistensi skor dan tingkatkan peringkat melalui pembahasan.'
                  : `Subtes yang belum mencapai ambang batas: <strong>${esc(ev.failedReasons.join(', '))}</strong>. Ingat, SKD menerapkan sistem gugur per subtes.`
              }
            </p>
            <div class="result-hero-actions">
              <button type="button" class="btn btn-primary" data-action="open-review" data-attempt-id="${esc(attempt.id)}">
                Buka Pembahasan Lengkap →
              </button>
              <button type="button" class="btn btn-outline-light" data-action="retry-attempt" data-attempt-id="${esc(attempt.id)}">
                Ulangi Paket Ini
              </button>
              <button type="button" class="btn btn-outline-light" data-action="go-home">
                Kembali ke Beranda
              </button>
            </div>
          </div>
          <div class="result-total-box">
            <span>Skor Total SKD</span>
            <strong>${ev.totalScore}</strong>
            <small>dari ${ev.totalMax} poin maks</small>
            <div class="time-summary">
              <span>Waktu: ${formatDuration(attempt.durationUsedSec)}</span>
              <span>Rata-rata: ${avgSec} dtk/soal</span>
            </div>
          </div>
        </div>

        <div class="subtests-result-grid">
          ${subtestCards}
        </div>

        <section class="result-panel">
          <div class="panel-head">
            <div>
              <h3>Analisis Penguasaan Materi per Topik</h3>
              <p class="muted-note">Diurutkan dari topik terlemah agar Anda langsung tahu prioritas latihan berikutnya.</p>
            </div>
          </div>
          <div class="topic-bars-list">
            ${topicRows}
          </div>
        </section>

        ${leaderboardHtml}
      </div>
    `;
  }

  function renderReview(attempt, state, uiState) {
    const qIds = attempt.questionIds;
    const filter = uiState.reviewFilter || 'ALL';

    const filteredIndices = [];
    qIds.forEach((id, idx) => {
      const q = window.CPNS_QUESTION_MAP[id];
      const chosen = attempt.answers[id];
      const hasAns = typeof chosen === 'number';
      const isFlagged = Boolean(attempt.flagged && attempt.flagged[id]);
      const isBookmarked = (state.bookmarks || []).includes(id);

      let isWeak = false;
      if (!hasAns) isWeak = true;
      else if (q.subtest === 'TKP') isWeak = (q.scores[chosen] || 0) < 5;
      else isWeak = chosen !== q.correctIndex;

      if (filter === 'ALL') filteredIndices.push(idx);
      else if (filter === 'WEAK' && isWeak) filteredIndices.push(idx);
      else if (filter === 'EMPTY' && !hasAns) filteredIndices.push(idx);
      else if (filter === 'FLAGGED' && isFlagged) filteredIndices.push(idx);
      else if (filter === 'BOOKMARK' && isBookmarked) filteredIndices.push(idx);
    });

    const activeIdx =
      filteredIndices.includes(uiState.reviewIndex) ? uiState.reviewIndex : (filteredIndices[0] ?? 0);
    const qId = qIds[activeIdx];
    const q = window.CPNS_QUESTION_MAP[qId];
    const chosen = attempt.answers[qId];
    const hasAns = typeof chosen === 'number';
    const isBookmarked = (state.bookmarks || []).includes(qId);

    const navTiles = filteredIndices
      .map((idx) => {
        const id = qIds[idx];
        const item = window.CPNS_QUESTION_MAP[id];
        const c = attempt.answers[id];
        let stClass = 'rev-empty';
        if (typeof c === 'number') {
          if (item.subtest === 'TKP') {
            const p = item.scores[c] || 0;
            stClass = p === 5 ? 'rev-good' : p >= 3 ? 'rev-mid' : 'rev-bad';
          } else {
            stClass = c === item.correctIndex ? 'rev-good' : 'rev-bad';
          }
        }
        return `<button type="button" class="nav-num ${stClass}${idx === activeIdx ? ' current' : ''}" data-action="jump-review" data-index="${idx}">${idx + 1}</button>`;
      })
      .join('');

    let detailBody = '';
    if (q) {
      const isFigural = q.options.some((o) => o && typeof o === 'object' && o.svg);
      const optionsHtml = q.options
        .map((opt, idx) => {
          const isUserChoice = chosen === idx;
          let extra = '';
          let badge = '';
          if (q.subtest === 'TKP') {
            const pts = q.scores[idx];
            if (pts === 5) extra = 'opt-correct';
            else if (isUserChoice) extra = 'opt-warn';
            badge = `<span class="tkp-score-chip score-${pts}">${pts} Poin${isUserChoice ? ' • Pilihan Anda' : ''}</span>`;
          } else {
            const isKey = idx === q.correctIndex;
            if (isKey) extra = 'opt-correct';
            else if (isUserChoice) extra = 'opt-wrong';
            if (isKey && isUserChoice) badge = '<span class="opt-tag tag-ok">Benar • Pilihan Anda</span>';
            else if (isKey) badge = '<span class="opt-tag tag-ok">Kunci Jawaban (+5)</span>';
            else if (isUserChoice) badge = '<span class="opt-tag tag-no">Pilihan Anda (0)</span>';
          }
          return renderOptionContent(opt, idx, isUserChoice, extra, badge);
        })
        .join('');

      let statusBanner = '';
      if (!hasAns) {
        statusBanner = `<div class="review-status status-empty">Tidak Dijawab (0 Poin)</div>`;
      } else if (q.subtest === 'TKP') {
        const pts = q.scores[chosen];
        const bestIdx = q.scores.indexOf(5);
        statusBanner = `<div class="review-status ${pts === 5 ? 'status-good' : 'status-mid'}">Pilihan Anda: <strong>${LETTERS[chosen]} (+${pts} Poin)</strong> • Opsi Poin 5: <strong>${LETTERS[bestIdx]}</strong></div>`;
      } else {
        const ok = chosen === q.correctIndex;
        statusBanner = `<div class="review-status ${ok ? 'status-good' : 'status-bad'}">${ok ? '✓ Jawaban Anda Benar (+5 Poin)' : `✕ Jawaban Anda ${LETTERS[chosen]} (Salah) • Kunci Jawaban: ${LETTERS[q.correctIndex]}`}</div>`;
      }

      const posInFiltered = filteredIndices.indexOf(activeIdx);
      const prevFiltered = posInFiltered > 0 ? filteredIndices[posInFiltered - 1] : null;
      const nextFiltered = posInFiltered < filteredIndices.length - 1 ? filteredIndices[posInFiltered + 1] : null;

      detailBody = `
        <div class="question-card">
          <div class="question-meta-bar">
            <div class="q-meta-left">
              <span class="q-number-pill">Soal No. ${activeIdx + 1} / ${qIds.length}</span>
              <span class="subtest-pill ${subtestBadgeClass(q.subtest)}">${q.subtest}</span>
              <span class="topic-pill">${esc(q.topic)}</span>
            </div>
            <button type="button" class="btn-bookmark${isBookmarked ? ' active' : ''}" data-action="toggle-bookmark" data-question-id="${esc(q.id)}">
              ${isBookmarked ? '★ Disimpan' : '☆ Simpan Soal'}
            </button>
          </div>

          ${statusBanner}

          <div class="question-body">
            <p class="question-text">${formatQuestionText(q.question)}</p>
            ${q.svg ? `<div class="figural-stage">${q.svg}</div>` : ''}
          </div>

          <div class="options-container ${isFigural ? 'options-figural-grid' : 'options-list'}">
            ${optionsHtml}
          </div>

          <div class="explanation-box">
            <h4>Pembahasan Lengkap</h4>
            <p>${esc(q.explanation)}</p>
            ${q.tip ? `<div class="tip-box"><strong>Trik Cepat / Poin Kunci:</strong> ${esc(q.tip)}</div>` : ''}
          </div>

          <div class="question-actions-bar">
            <button type="button" class="btn btn-outline" data-action="jump-review" data-index="${prevFiltered ?? ''}"${prevFiltered === null ? ' disabled' : ''}>
              ← Soal Sebelumnya
            </button>
            <button type="button" class="btn btn-primary" data-action="jump-review" data-index="${nextFiltered ?? ''}"${nextFiltered === null ? ' disabled' : ''}>
              Soal Berikutnya →
            </button>
          </div>
        </div>
      `;
    } else {
      detailBody = `<div class="empty-state-card"><h3>Tidak ada soal pada filter ini</h3><p>Pilih filter "Semua Soal" untuk melihat seluruh pembahasan.</p></div>`;
    }

    return `
      <div class="subpage-wrap review-wrap">
        <div class="review-topbar">
          <button type="button" class="back-link" data-action="open-result" data-attempt-id="${esc(attempt.id)}">← Kembali ke Ringkasan Skor</button>
          <div class="review-title-group">
            <strong>Pembahasan: ${esc(attempt.title)}</strong>
            <span>Skor ${attempt.evaluation.totalScore}/${attempt.evaluation.totalMax}</span>
          </div>
        </div>

        <div class="review-layout">
          <section class="question-pane" aria-label="Area pembahasan soal">${detailBody}</section>
          <aside class="nav-pane open">
            <div class="nav-pane-card">
              <h3>Filter Pembahasan</h3>
              <div class="review-filters">
                <button type="button" class="rev-filter-btn${filter === 'ALL' ? ' active' : ''}" data-action="set-review-filter" data-filter="ALL">Semua (${qIds.length})</button>
                <button type="button" class="rev-filter-btn${filter === 'WEAK' ? ' active' : ''}" data-action="set-review-filter" data-filter="WEAK">Salah / &lt;5 Poin</button>
                <button type="button" class="rev-filter-btn${filter === 'EMPTY' ? ' active' : ''}" data-action="set-review-filter" data-filter="EMPTY">Kosong</button>
                <button type="button" class="rev-filter-btn${filter === 'FLAGGED' ? ' active' : ''}" data-action="set-review-filter" data-filter="FLAGGED">Ragu-ragu</button>
                <button type="button" class="rev-filter-btn${filter === 'BOOKMARK' ? ' active' : ''}" data-action="set-review-filter" data-filter="BOOKMARK">Bookmark</button>
              </div>
              <div class="nav-grid review-nav-grid">${navTiles || '<p class="muted-note">Kosong</p>'}</div>
            </div>
          </aside>
        </div>
      </div>
    `;
  }

  function renderTrendSvg(history) {
    const items = [...history].slice(0, 12).reverse();
    if (items.length < 2) {
      return '<div class="empty-chart">Selesaikan minimal 2 sesi Try Out atau Latihan untuk melihat grafik perkembangan skor Anda.</div>';
    }

    const w = 640;
    const h = 210;
    const padX = 42;
    const padY = 24;
    const innerW = w - padX * 2;
    const innerH = h - padY * 2;

    const points = items.map((item, idx) => {
      const pct = item.evaluation.totalMax > 0
        ? Math.round((item.evaluation.totalScore / item.evaluation.totalMax) * 100)
        : 0;
      const x = padX + (idx / (items.length - 1)) * innerW;
      const y = padY + innerH - (pct / 100) * innerH;
      return { x, y, pct, label: item.title, score: `${item.evaluation.totalScore}/${item.evaluation.totalMax}` };
    });

    const polyline = points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
    const areaPath = `M ${points[0].x.toFixed(1)},${padY + innerH} ` +
      points.map((p) => `L ${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ') +
      ` L ${points[points.length - 1].x.toFixed(1)},${padY + innerH} Z`;

    const gridLines = [0, 25, 50, 75, 100]
      .map((v) => {
        const y = padY + innerH - (v / 100) * innerH;
        return `<line x1="${padX}" y1="${y}" x2="${w - padX}" y2="${y}" stroke="#e2e8f0" stroke-dasharray="4 4"/>
          <text x="${padX - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="#64748b">${v}%</text>`;
      })
      .join('');

    const dots = points
      .map(
        (p, idx) => `<g>
          <circle cx="${p.x}" cy="${p.y}" r="5" fill="#c13383" stroke="#ffffff" stroke-width="2">
            <title>Sesi ${idx + 1}: ${esc(p.label)} (${p.score} / ${p.pct}%)</title>
          </circle>
          <text x="${p.x}" y="${p.y - 10}" text-anchor="middle" font-size="11" font-weight="700" fill="#1f2937">${p.pct}%</text>
        </g>`
      )
      .join('');

    return `
      <svg viewBox="0 0 ${w} ${h}" class="trend-svg" role="img" aria-label="Grafik tren persentase skor latihan CPNS">
        <defs>
          <linearGradient id="cpnsTrendFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#c13383" stop-opacity="0.28"/>
            <stop offset="100%" stop-color="#d9589e" stop-opacity="0.02"/>
          </linearGradient>
        </defs>
        ${gridLines}
        <path d="${areaPath}" fill="url(#cpnsTrendFill)"/>
        <polyline fill="none" stroke="#c13383" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" points="${polyline}"/>
        ${dots}
      </svg>
    `;
  }

  function renderHistory(state) {
    const history = state.history || [];

    const rowsHtml = history.length
      ? history
          .map((h) => {
            const ev = h.evaluation;
            return `<article class="history-item">
              <div class="history-main">
                <div class="history-badges">
                  <span class="package-code">${h.kind === 'tryout' ? 'TRY OUT' : 'LATIHAN'}</span>
                  <span class="status-tag ${ev.passed ? 'tag-pass' : 'tag-fail'}">${ev.passed ? 'Lulus PG' : 'Belum PG'}</span>
                  <span class="history-date">${esc(formatDateIndo(h.finishedAt))}</span>
                </div>
                <h3>${esc(h.title)}</h3>
                <p class="history-sub">
                  TWK: <strong>${ev.subtests.TWK.score}/${ev.subtests.TWK.max}</strong> •
                  TIU: <strong>${ev.subtests.TIU.score}/${ev.subtests.TIU.max}</strong> •
                  TKP: <strong>${ev.subtests.TKP.score}/${ev.subtests.TKP.max}</strong> •
                  Durasi: ${formatDuration(h.durationUsedSec)}
                </p>
              </div>
              <div class="history-right">
                <div class="history-total">
                  <strong>${ev.totalScore}</strong>
                  <span>/${ev.totalMax}</span>
                </div>
                <div class="history-btns">
                  <button type="button" class="btn btn-outline-sm" data-action="open-result" data-attempt-id="${esc(h.id)}">Analisis</button>
                  <button type="button" class="btn btn-primary btn-sm" data-action="open-review" data-attempt-id="${esc(h.id)}">Pembahasan</button>
                </div>
              </div>
            </article>`;
          })
          .join('')
      : `<div class="empty-state-card">
          <h3>Belum Ada Riwayat Pengerjaan</h3>
          <p>Mulai paket Tryout CPNS Batch 1 atau Latihan Terarah untuk melihat statistik kemajuan Anda di sini.</p>
          <button type="button" class="btn btn-primary" data-action="go-home">Pilih Paket Try Out →</button>
        </div>`;

    return `
      <div class="subpage-wrap">
        <div class="section-head">
          <div>
            <span class="section-kicker">STATISTIK &amp; ARSIP</span>
            <h1>Riwayat &amp; Progres Belajar</h1>
          </div>
          <div class="data-tools">
            <button type="button" class="btn btn-outline-sm" data-action="export-data">Ekspor Cadangan (.json)</button>
            <label class="btn btn-outline-sm file-import-btn">
              Impor Cadangan
              <input type="file" id="import-json-input" accept=".json" hidden>
            </label>
            <button type="button" class="btn btn-ghost-danger btn-sm" data-action="reset-all-data">Reset Data</button>
          </div>
        </div>

        <section class="result-panel">
          <div class="panel-head">
            <div>
              <h3>Grafik Perkembangan Persentase Skor</h3>
              <p class="muted-note">Menampilkan hingga 12 sesi terakhir yang telah Anda selesaikan.</p>
            </div>
          </div>
          ${renderTrendSvg(history)}
        </section>

        <section class="history-list">
          ${rowsHtml}
        </section>
      </div>
    `;
  }

  window.CPNS_VIEWS = {
    esc,
    formatDuration,
    renderDashboard,
    renderPackagesGrid,
    renderLobby,
    renderExam,
    renderResult,
    renderReview,
    renderHistory
  };
})();
