/* ==========================================================================
   Paket Try Out, Aturan Passing Grade SKD KemenPANRB, & Simulasi Benchmark
   ========================================================================== */

(function () {
  const allQuestions = [
    ...(window.CPNS_BANK_TWK || []),
    ...(window.CPNS_BANK_TIU || []),
    ...(window.CPNS_BANK_TKP || []),
    ...(window.CPNS_BANK_FR || [])
  ];

  const questionMap = Object.create(null);
  allQuestions.forEach((q) => {
    questionMap[q.id] = q;
  });

  window.CPNS_QUESTIONS = allQuestions;
  window.CPNS_QUESTION_MAP = questionMap;
  window.CPNS_SAMPLER_IDS = ['fr-tiu-01', 'fr-tiu-02', 'fr-tiu-03', 'fr-twk-01', 'fr-tkp-01'];

  // Profil Passing Grade resmi SKD CPNS
  window.CPNS_JALUR_PROFILES = {
    umum: {
      id: 'umum',
      label: 'Formasi Umum',
      description: 'Ambang batas per subtes wajib terpenuhi semua: TWK ≥ 65, TIU ≥ 80, TKP ≥ 166.',
      fullRule: { TWK: 65, TIU: 80, TKP: 166, cumulative: null }
    },
    cumlaude: {
      id: 'cumlaude',
      label: 'Cumlaude & Diaspora',
      description: 'Nilai kumulatif SKD minimal 311 dengan nilai TIU minimal 85.',
      fullRule: { TWK: null, TIU: 85, TKP: null, cumulative: 311 }
    },
    afirmasi: {
      id: 'afirmasi',
      label: 'Disabilitas & Putra/Putri Papua',
      description: 'Nilai kumulatif SKD minimal 286 dengan nilai TIU minimal 60.',
      fullRule: { TWK: null, TIU: 60, TKP: null, cumulative: 286 }
    }
  };

  function pickIds(subtest, filterFn, limit) {
    const pool = allQuestions.filter((q) => q.subtest === subtest && (!filterFn || filterFn(q)));
    return typeof limit === 'number' ? pool.slice(0, limit).map((q) => q.id) : pool.map((q) => q.id);
  }

  function buildMiniIds() {
    // 8 TWK, 10 TIU (termasuk figural & analitis), 12 TKP = 30 soal proporsional
    const twkIds = [
      'twk-01', 'twk-03', 'twk-07', 'twk-09',
      'twk-13', 'twk-15', 'twk-19', 'twk-26'
    ];
    const tiuIds = [
      'tiu-01', 'tiu-04', 'tiu-07', 'tiu-11',
      'tiu-16', 'tiu-21', 'tiu-24', 'tiu-27',
      'tiu-31', 'tiu-33'
    ];
    const tkpIds = [
      'tkp-01', 'tkp-02', 'tkp-09', 'tkp-10',
      'tkp-17', 'tkp-19', 'tkp-24', 'tkp-27',
      'tkp-30', 'tkp-31', 'tkp-38', 'tkp-39'
    ];
    return [...twkIds, ...tiuIds, ...tkpIds];
  }

  function buildFullSkdIds() {
    return [
      ...(window.CPNS_BANK_TWK || []),
      ...(window.CPNS_BANK_TIU || []),
      ...(window.CPNS_BANK_TKP || [])
    ].map((q) => q.id);
  }

  function buildBundleIds() {
    // 18 TWK, 22 TIU, 20 TKP = 60 soal (memadukan 15 soal FR terbaru + 45 HOTS/Sedang pilihan)
    const frTwk = pickIds('TWK', (q) => q.id.startsWith('fr-'));
    const extraTwk = pickIds('TWK', (q) => !q.id.startsWith('fr-') && (q.difficulty === 'HOTS' || q.difficulty === 'Sedang'), 18 - frTwk.length);
    const frTiu = pickIds('TIU', (q) => q.id.startsWith('fr-'));
    const extraTiu = pickIds('TIU', (q) => !q.id.startsWith('fr-') && (q.difficulty === 'HOTS' || q.difficulty === 'Sedang'), 22 - frTiu.length);
    const frTkp = pickIds('TKP', (q) => q.id.startsWith('fr-'));
    const extraTkp = pickIds('TKP', (q) => !q.id.startsWith('fr-') && q.difficulty === 'HOTS', 20 - frTkp.length);
    return [...frTwk, ...extraTwk, ...frTiu, ...extraTiu, ...frTkp, ...extraTkp];
  }

  function buildHotsIds() {
    // 15 TWK, 15 TIU, 15 TKP = 45 soal HOTS & FR tingkat tinggi
    const twk = [
      ...pickIds('TWK', (q) => q.id.startsWith('fr-')),
      ...pickIds('TWK', (q) => !q.id.startsWith('fr-') && q.difficulty === 'HOTS', 10)
    ];
    const tiu = [
      ...pickIds('TIU', (q) => q.id.startsWith('fr-')),
      'tiu-04', 'tiu-07', 'tiu-11', 'tiu-13', 'tiu-14',
      'tiu-24', 'tiu-26', 'tiu-27', 'tiu-28', 'tiu-35'
    ];
    const tkp = [
      ...pickIds('TKP', (q) => q.id.startsWith('fr-')),
      ...pickIds('TKP', (q) => !q.id.startsWith('fr-') && q.difficulty === 'HOTS', 10)
    ];
    return [...twk, ...tiu, ...tkp];
  }

  window.CPNS_PACKAGE_CATEGORIES = [
    { id: 'ALL', label: 'Semua Paket' },
    { id: 'skd', label: 'SKD Full CAT' },
    { id: 'hots', label: 'HOTS & FR Terbaru' },
    { id: 'mini', label: 'Mini Try Out' }
  ];

  window.CPNS_PACKAGES = [
    {
      id: 'to-153',
      code: 'BATCH 1 • CAT BKN',
      category: 'skd',
      title: 'Tryout CPNS Batch 1 — Full-Scale SKD 110 Soal',
      subtitle: 'Simulasi CAT BKN lengkap 110 soal (30 TWK, 35 TIU, 45 TKP) berdurasi 100 menit sesuai kisi-kisi terbaru & ambang batas resmi.',
      badge: 'Best Seller',
      typeLabel: 'Try Out Online',
      accent: 'primary',
      durationMinutes: 100,
      isFullSkd: true,
      questionIds: buildFullSkdIds()
    },
    {
      id: 'to-bundle',
      code: 'BUNDLE 1 & 2',
      category: 'hots',
      title: 'Bundle Akselerasi Tryout — Soal HOTS & FR (60 Soal)',
      subtitle: 'Paket gabungan 60 soal terkurasi (18 TWK, 22 TIU, 20 TKP) termasuk 15 soal FR terbaru untuk evaluasi cepat dan penguatan strategi.',
      badge: 'HOTS + FR',
      typeLabel: 'Try Out Online',
      accent: 'amber',
      durationMinutes: 55,
      isFullSkd: false,
      questionIds: buildBundleIds()
    },
    {
      id: 'to-155',
      code: 'BANK SOAL FR',
      category: 'hots',
      title: 'Bank Soal HOTS & FR Pilihan — Penalaran Tinggi',
      subtitle: '45 soal menantang (15 TWK, 15 TIU, 15 TKP) mencakup studi kasus Pancasila, deret bertingkat, figural SVG, dan dilema profesionalisme.',
      badge: 'FR Terbaru',
      typeLabel: 'Latihan HOTS',
      accent: 'violet',
      durationMinutes: 45,
      isFullSkd: false,
      questionIds: buildHotsIds()
    },
    {
      id: 'to-154',
      code: 'MINI TRYOUT',
      category: 'mini',
      title: 'Tryout Mini SKD — Uji Cepat Harian (30 Soal)',
      subtitle: 'Simulasi proporsional 30 soal (8 TWK, 10 TIU, 12 TKP) berdurasi 28 menit untuk latihan konsisten di sela kesibukan.',
      badge: 'Gratis • Cepat',
      typeLabel: 'Mini CAT',
      accent: 'emerald',
      durationMinutes: 28,
      isFullSkd: false,
      questionIds: buildMiniIds()
    }
  ];

  window.CPNS_TOPICS_BY_SUBTEST = {
    TWK: ['Nasionalisme', 'Integritas', 'Bela Negara', 'Pilar Negara', 'Bahasa Indonesia'],
    TIU: [
      'Verbal - Analogi',
      'Verbal - Silogisme',
      'Verbal - Analitis',
      'Numerik - Berhitung',
      'Numerik - Deret Angka',
      'Numerik - Kuantitatif',
      'Numerik - Soal Cerita',
      'Figural - Serial Gambar',
      'Figural - Ketidaksamaan',
      'Figural - Analogi Gambar',
      'Figural - Pencerminan'
    ],
    TKP: [
      'Pelayanan Publik',
      'Jejaring Kerja',
      'Sosial Budaya',
      'TIK',
      'Profesionalisme',
      'Anti Radikalisme'
    ]
  };

  /**
   * Menghitung target ambang batas (passing grade) pada suatu set soal berdasarkan jalur formasi.
   * Jika paket memiliki jumlah soal penuh (30 TWK, 35 TIU, 45 TKP), memakai angka resmi persis.
   * Jika paket parsial, dihitung proporsional dari rasio nilai ambang batas resmi terhadap skor maks resmi.
   */
  window.CPNS_ENGINE = {
    computePassingThresholds(questions, jalurId) {
      const counts = { TWK: 0, TIU: 0, TKP: 0 };
      questions.forEach((q) => {
        if (counts[q.subtest] !== undefined) counts[q.subtest] += 1;
      });
      const max = {
        TWK: counts.TWK * 5,
        TIU: counts.TIU * 5,
        TKP: counts.TKP * 5,
        total: (counts.TWK + counts.TIU + counts.TKP) * 5
      };

      const isStandardFull = counts.TWK === 30 && counts.TIU === 35 && counts.TKP === 45;
      const profile = window.CPNS_JALUR_PROFILES[jalurId] || window.CPNS_JALUR_PROFILES.umum;

      const scale = (officialThreshold, officialMax, actualMax) => {
        if (!officialThreshold || actualMax === 0) return null;
        if (actualMax === officialMax) return officialThreshold;
        return Math.ceil((officialThreshold / officialMax) * actualMax);
      };

      return {
        jalur: profile,
        isStandardFull,
        counts,
        max,
        thresholds: {
          TWK: counts.TWK > 0 ? scale(profile.fullRule.TWK, 150, max.TWK) : null,
          TIU: counts.TIU > 0 ? scale(profile.fullRule.TIU, 175, max.TIU) : null,
          TKP: counts.TKP > 0 ? scale(profile.fullRule.TKP, 225, max.TKP) : null,
          cumulative: scale(profile.fullRule.cumulative, 550, max.total)
        }
      };
    },

    evaluateSession(questions, answersMap, jalurId) {
      const meta = this.computePassingThresholds(questions, jalurId);
      const subtests = {
        TWK: { count: 0, answered: 0, correct: 0, wrong: 0, empty: 0, score: 0, max: 0 },
        TIU: { count: 0, answered: 0, correct: 0, wrong: 0, empty: 0, score: 0, max: 0 },
        TKP: {
          count: 0,
          answered: 0,
          empty: 0,
          score: 0,
          max: 0,
          distribution: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 }
        }
      };

      const topicMap = Object.create(null);
      const wrongOrWeakIds = [];
      const masteredIds = [];

      questions.forEach((q) => {
        const st = subtests[q.subtest];
        st.count += 1;
        st.max += 5;

        if (!topicMap[q.topic]) {
          topicMap[q.topic] = {
            topic: q.topic,
            subtest: q.subtest,
            count: 0,
            score: 0,
            max: 0
          };
        }
        topicMap[q.topic].count += 1;
        topicMap[q.topic].max += 5;

        const chosen = answersMap[q.id];
        const hasAnswer = typeof chosen === 'number' && chosen >= 0 && chosen <= 4;

        if (!hasAnswer) {
          st.empty += 1;
          wrongOrWeakIds.push(q.id);
          return;
        }

        st.answered += 1;
        if (q.subtest === 'TKP') {
          const pts = (q.scores && q.scores[chosen]) || 0;
          st.score += pts;
          if (st.distribution[pts] !== undefined) st.distribution[pts] += 1;
          topicMap[q.topic].score += pts;
          if (pts <= 3) wrongOrWeakIds.push(q.id);
          else if (pts === 5) masteredIds.push(q.id);
        } else {
          if (chosen === q.correctIndex) {
            st.correct += 1;
            st.score += 5;
            topicMap[q.topic].score += 5;
            masteredIds.push(q.id);
          } else {
            st.wrong += 1;
            wrongOrWeakIds.push(q.id);
          }
        }
      });

      const totalScore = subtests.TWK.score + subtests.TIU.score + subtests.TKP.score;
      const totalMax = meta.max.total;
      const th = meta.thresholds;

      const subtestPass = {
        TWK: th.TWK === null || subtests.TWK.score >= th.TWK,
        TIU: th.TIU === null || subtests.TIU.score >= th.TIU,
        TKP: th.TKP === null || subtests.TKP.score >= th.TKP,
        cumulative: th.cumulative === null || totalScore >= th.cumulative
      };

      const passed = subtestPass.TWK && subtestPass.TIU && subtestPass.TKP && subtestPass.cumulative;

      const failedReasons = [];
      if (!subtestPass.TWK) failedReasons.push(`TWK (${subtests.TWK.score}/${th.TWK})`);
      if (!subtestPass.TIU) failedReasons.push(`TIU (${subtests.TIU.score}/${th.TIU})`);
      if (!subtestPass.TKP) failedReasons.push(`TKP (${subtests.TKP.score}/${th.TKP})`);
      if (!subtestPass.cumulative) failedReasons.push(`Kumulatif (${totalScore}/${th.cumulative})`);

      const topicBreakdown = Object.values(topicMap).map((item) => ({
        ...item,
        percent: item.max > 0 ? Math.round((item.score / item.max) * 100) : 0
      }));

      return {
        jalur: meta.jalur,
        isStandardFull: meta.isStandardFull,
        thresholds: th,
        subtests,
        subtestPass,
        totalScore,
        totalMax,
        passed,
        failedReasons,
        topicBreakdown,
        wrongOrWeakIds,
        masteredIds
      };
    },

    buildBenchmarkLeaderboard(evaluation, userName, targetInstansi) {
      // Data simulasi benchmark peserta terkalibrasi berdasarkan skala nilai paket
      const maxTwk = evaluation.subtests.TWK.max || 150;
      const maxTiu = evaluation.subtests.TIU.max || 175;
      const maxTkp = evaluation.subtests.TKP.max || 225;

      const presets = [
        { name: 'Rizky Pratama', instansi: 'Kemenkeu RI', rTwk: 0.86, rTiu: 0.91, rTkp: 0.89 },
        { name: 'Nadia Kusuma', instansi: 'Kejaksaan Agung RI', rTwk: 0.82, rTiu: 0.86, rTkp: 0.87 },
        { name: 'Fajar Ramadhan', instansi: 'Kemenkumham RI', rTwk: 0.78, rTiu: 0.83, rTkp: 0.86 },
        { name: 'Aulia Putri', instansi: 'Kemendikbudristek', rTwk: 0.75, rTiu: 0.79, rTkp: 0.85 },
        { name: 'Dimas Wijaya', instansi: 'Pemprov Jawa Barat', rTwk: 0.71, rTiu: 0.76, rTkp: 0.83 },
        { name: 'Siti Nurhaliza', instansi: 'Kemenkes RI', rTwk: 0.67, rTiu: 0.72, rTkp: 0.82 },
        { name: 'Bagas Santoso', instansi: 'BPK RI', rTwk: 0.62, rTiu: 0.69, rTkp: 0.80 },
        { name: 'Intan Permata', instansi: 'Kemenag RI', rTwk: 0.56, rTiu: 0.62, rTkp: 0.78 },
        { name: 'Hendra Gunawan', instansi: 'Pemkot Surabaya', rTwk: 0.48, rTiu: 0.54, rTkp: 0.76 },
        { name: 'Larasati Dewi', instansi: 'ATR/BPN', rTwk: 0.42, rTiu: 0.45, rTkp: 0.73 }
      ];

      const round5 = (val, max) => (max === 0 ? 0 : Math.min(max, Math.round((val * max) / 5) * 5));

      const rows = presets.map((p) => {
        const twk = round5(p.rTwk, maxTwk);
        const tiu = round5(p.rTiu, maxTiu);
        const tkp = maxTkp === 0 ? 0 : Math.min(maxTkp, Math.round(p.rTkp * maxTkp));
        const total = twk + tiu + tkp;
        const th = evaluation.thresholds;
        const pass =
          (th.TWK === null || twk >= th.TWK) &&
          (th.TIU === null || tiu >= th.TIU) &&
          (th.TKP === null || tkp >= th.TKP) &&
          (th.cumulative === null || total >= th.cumulative);

        return {
          isUser: false,
          name: p.name,
          instansi: p.instansi,
          twk,
          tiu,
          tkp,
          total,
          passed: pass
        };
      });

      rows.push({
        isUser: true,
        name: userName || 'Peserta Latihan (Anda)',
        instansi: targetInstansi || 'Formasi Target',
        twk: evaluation.subtests.TWK.score,
        tiu: evaluation.subtests.TIU.score,
        tkp: evaluation.subtests.TKP.score,
        total: evaluation.totalScore,
        passed: evaluation.passed
      });

      rows.sort((a, b) => {
        if (a.passed !== b.passed) return a.passed ? -1 : 1;
        if (b.total !== a.total) return b.total - a.total;
        return b.tkp - a.tkp;
      });

      return rows.map((row, idx) => ({ ...row, rank: idx + 1 }));
    }
  };
})();
