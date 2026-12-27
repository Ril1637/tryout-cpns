/* ==========================================================================
   Bank Soal TIU Tambahan (Batch 2) - 35 Soal Terverifikasi
   Topik: Analogi, Silogisme, Analitis, Berhitung, Deret, Kuantitatif, Figural SVG
   Bobot: Benar = +5, Salah/Kosong = 0
   ========================================================================== */

(function () {
  function boxSvg(inner, w = 88, h = 88) {
    return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" class="figural-svg" aria-hidden="true">${inner}</svg>`;
  }

  function triDotsSvg(angleDeg, dotCount) {
    const dotCoords = [
      [24, 72],
      [34, 72],
      [44, 72],
      [54, 72],
      [64, 72]
    ];
    const dots = dotCoords
      .slice(0, dotCount)
      .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.6" fill="#c13383"/>`)
      .join('');
    return boxSvg(
      `<rect x="4" y="4" width="80" height="80" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
       <g transform="rotate(${angleDeg} 44 38)">
         <polygon points="44,18 60,52 28,52" fill="#1f2937"/>
       </g>
       ${dots}`
    );
  }

  function pieSvg(parts, shadedIndices) {
    const cx = 44;
    const cy = 40;
    const r = 27;
    let paths = '';
    for (let i = 0; i < parts; i++) {
      const a1 = ((i * 2 * Math.PI) / parts) - Math.PI / 2;
      const a2 = (((i + 1) * 2 * Math.PI) / parts) - Math.PI / 2;
      const x1 = cx + r * Math.cos(a1);
      const y1 = cy + r * Math.sin(a1);
      const x2 = cx + r * Math.cos(a2);
      const y2 = cy + r * Math.sin(a2);
      const largeArc = (2 * Math.PI) / parts > Math.PI ? 1 : 0;
      const fill = shadedIndices.includes(i) ? '#c13383' : '#ffffff';
      paths += `<path d="M ${cx} ${cy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${largeArc} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z" fill="${fill}" stroke="#1f2937" stroke-width="2"/>`;
    }
    return boxSvg(
      `<rect x="4" y="4" width="80" height="80" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
       ${paths}`
    );
  }

  function gridMove3x3(blueCorner, midCol) {
    let cells = '';
    const size = 22;
    const start = 11;
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        cells += `<rect x="${start + c * size}" y="${start + r * size}" width="${size}" height="${size}" fill="#f8fafc" stroke="#334155" stroke-width="1.6"/>`;
      }
    }
    const corners = {
      tl: [start + 11, start + 11],
      tr: [start + 55, start + 11],
      br: [start + 55, start + 55],
      bl: [start + 11, start + 55]
    };
    const [bx, by] = corners[blueCorner];
    const tx = start + midCol * size + 11;
    const ty = start + size + 11;
    const tri = `<polygon points="${tx},${ty - 7} ${tx + 7},${ty + 6} ${tx - 7},${ty + 6}" fill="#9d174d"/>`;
    return boxSvg(
      `${cells}
       <circle cx="${bx}" cy="${by}" r="6.5" fill="#1d4ed8"/>
       ${tri}`
    );
  }

  function asymRotateSvg(angleDeg) {
    return boxSvg(
      `<rect x="4" y="4" width="80" height="80" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
       <g transform="rotate(${angleDeg} 44 44)">
         <rect x="24" y="20" width="9" height="44" rx="2" fill="#1f2937"/>
         <rect x="24" y="55" width="34" height="9" rx="2" fill="#1f2937"/>
         <polygon points="33,20 56,28 33,36" fill="#c13383"/>
         <circle cx="54" cy="44" r="5.5" fill="#f59e0b"/>
       </g>`
    );
  }

  window.CPNS_BANK_TIU_2 = [
    {
      id: 'tiu2-01',
      subtest: 'TIU',
      topic: 'Verbal - Analogi',
      difficulty: 'Dasar',
      question: 'TELINGA : TULI = MATA : ...',
      options: ['Kacamata', 'Melihat', 'Buta', 'Terang', 'Lensa'],
      correctIndex: 2,
      explanation:
        'Hubungan kata menunjukkan **organ indera dan kondisi kehilangan fungsinya**: telinga yang kehilangan fungsi mendengar disebut tuli, sebagaimana mata yang kehilangan fungsi melihat disebut buta.',
      tip: 'Pastikan jenis kata sepadan: organ indera (kata benda) : kondisi disfungsi indera (kata sifat).'
    },
    {
      id: 'tiu2-02',
      subtest: 'TIU',
      topic: 'Verbal - Analogi',
      difficulty: 'Dasar',
      question: 'KILOMETER : JARAK = KILOGRAM : ...',
      options: ['Waktu', 'Luas', 'Massa', 'Suhu', 'Volume'],
      correctIndex: 2,
      explanation:
        'Kilometer adalah satuan baku untuk mengukur besaran jarak/panjang, sedangkan kilogram adalah satuan baku untuk mengukur besaran massa.',
      tip: 'Hubungan "[Satuan ukur] digunakan untuk mengukur besaran [besaran pokok]."'
    },
    {
      id: 'tiu2-03',
      subtest: 'TIU',
      topic: 'Verbal - Analogi',
      difficulty: 'Dasar',
      question: 'APOTEK : OBAT = PERPUSTAKAAN : ...',
      options: ['Siswa', 'Buku', 'Meja', 'Penulis', 'Ujian'],
      correctIndex: 1,
      explanation:
        'Apotek merupakan tempat menyimpan dan menyalurkan obat, sebagaimana perpustakaan adalah tempat menyimpan dan meminjamkan buku.',
      tip: 'Tentukan fungsi utama tempat terhadap benda pokok yang dikelolanya.'
    },
    {
      id: 'tiu2-04',
      subtest: 'TIU',
      topic: 'Verbal - Analogi',
      difficulty: 'HOTS',
      question:
        'Kalimat berikut yang memiliki pola hubungan setara dengan kalimat "Nelayan menangkap ikan di laut pada malam hari" adalah...',
      options: [
        'Pedagang menjual buah di pasar menggunakan timbangan digital',
        'Petani memanen padi di sawah pada pagi hari',
        'Mahasiswa berdiskusi ilmiah bersama dosen di ruang seminar',
        'Arsitek menggambar denah rumah dengan penggaris baja',
        'Karyawan mengirim paket dari gudang menuju pelabuhan'
      ],
      correctIndex: 1,
      explanation:
        'Pola kalimat acuan adalah **[Pelaku] + [aktivitas] + [objek] + [di lokasi] + [pada keterangan waktu]**. Pola ini tepat sama dengan "Petani memanen padi di sawah pada pagi hari."',
      tip: 'Periksa kesamaan jenis keterangan di akhir kalimat (tempat + waktu vs alat/tujuan).'
    },
    {
      id: 'tiu2-05',
      subtest: 'TIU',
      topic: 'Verbal - Silogisme',
      difficulty: 'HOTS',
      question:
        'Hanya peserta yang lolos ambang batas TWK, TIU, dan TKP yang berhak mengikuti pemeringkatan SKB.\nBudi lolos ambang batas TWK dan TIU, namun nilai TKP-nya berada di bawah ambang batas.\n\nSimpulan yang sah adalah...',
      options: [
        'Budi tetap berhak mengikuti pemeringkatan SKB karena skor TWK dan TIU-nya tinggi',
        'Budi berhak mengikuti ujian ulang khusus subtes TKP sebelum pemeringkatan SKB',
        'Budi tidak berhak mengikuti pemeringkatan SKB',
        'Sebagian peserta yang nilai TKP-nya rendah tetap lolos ke SKB',
        'Tidak dapat ditarik simpulan mengenai hak Budi mengikuti SKB'
      ],
      correctIndex: 2,
      explanation:
        'Kata "hanya ... yang ..." menyatakan syarat perlu: Berhak SKB → (Lolos TWK ∧ Lolos TIU ∧ Lolos TKP). Karena Budi gagal di TKP (~TKP), maka syarat perlu tersebut tidak terpenuhi sehingga Budi tidak berhak mengikuti pemeringkatan SKB.',
      tip: 'Perhatikan penanda "Hanya A yang B" artinya "Jika B, maka pasti A" (sehingga jika ~A, maka ~B).'
    },
    {
      id: 'tiu2-06',
      subtest: 'TIU',
      topic: 'Verbal - Silogisme',
      difficulty: 'Sedang',
      question:
        'Semua dokumen yang telah diverifikasi petugas akan diberi stempel sah.\nSebagian berkas pemohon hari ini belum diberi stempel sah.\n\nSimpulan yang pasti benar adalah...',
      options: [
        'Semua berkas pemohon hari ini belum diverifikasi petugas',
        'Sebagian berkas pemohon hari ini belum diverifikasi petugas',
        'Sebagian berkas yang belum diberi stempel sah sudah diverifikasi petugas',
        'Semua berkas yang memiliki stempel sah tidak berasal dari pemohon hari ini',
        'Tidak ada berkas pemohon hari ini yang sudah diverifikasi petugas'
      ],
      correctIndex: 1,
      explanation:
        'Dari premis "Semua terverifikasi → bertanda stempel sah", kontraposisinya adalah "Belum bertanda stempel sah → belum terverifikasi". Karena sebagian berkas pemohon belum diberi stempel sah, maka sebagian berkas pemohon belum diverifikasi petugas.',
      tip: 'Gunakan kontraposisi (~B → ~A) pada premis universal ketika premis kedua menyebut negasi akibat.'
    },
    {
      id: 'tiu2-07',
      subtest: 'TIU',
      topic: 'Verbal - Silogisme',
      difficulty: 'Sedang',
      question:
        'Pernyataan yang memiliki nilai kebenaran ekuivalen (setara) dengan kalimat "Jika berkas pemohon lengkap, maka surat izin diterbitkan hari ini" adalah...',
      options: [
        'Jika berkas pemohon tidak lengkap, maka surat izin tidak diterbitkan hari ini',
        'Jika surat izin diterbitkan hari ini, maka berkas pemohon lengkap',
        'Jika surat izin tidak diterbitkan hari ini, maka berkas pemohon tidak lengkap',
        'Berkas pemohon lengkap dan surat izin tidak diterbitkan hari ini',
        'Berkas pemohon tidak lengkap dan surat izin diterbitkan hari ini'
      ],
      correctIndex: 2,
      explanation:
        'Suatu implikasi (P → Q) selalu ekuivalen secara logika dengan kontraposisinya (~Q → ~P): "Jika surat izin tidak diterbitkan hari ini, maka berkas pemohon tidak lengkap."',
      tip: 'Ingat ekuivalensi mutlak: (P → Q) ≡ (~Q → ~P) ≡ (~P ∨ Q).'
    },
    {
      id: 'tiu2-08',
      subtest: 'TIU',
      topic: 'Verbal - Silogisme',
      difficulty: 'Sedang',
      question:
        'Semua peserta orientasi CPNS wajib memakai tanda pengenal.\nTidak ada pengunjung umum yang wajib memakai tanda pengenal.\n\nSimpulan yang sah adalah...',
      options: [
        'Sebagian pengunjung umum adalah peserta orientasi CPNS',
        'Semua yang memakai tanda pengenal adalah peserta orientasi CPNS',
        'Tidak ada peserta orientasi CPNS yang merupakan pengunjung umum',
        'Sebagian peserta orientasi CPNS tidak wajib memakai tanda pengenal',
        'Pengunjung umum dilarang memasuki gedung saat orientasi CPNS berlangsung'
      ],
      correctIndex: 2,
      explanation:
        'Seluruh peserta orientasi memiliki sifat wajib bertanda pengenal, sedangkan himpunan pengunjung umum sama sekali tidak memiliki sifat tersebut. Maka irisan antara peserta orientasi dan pengunjung umum kosong: tidak ada peserta orientasi CPNS yang merupakan pengunjung umum.',
      tip: 'Jika semua A memiliki sifat X, dan tidak ada B memiliki sifat X, maka A dan B saling lepas (tidak beririsan).'
    },
    {
      id: 'tiu2-09',
      subtest: 'TIU',
      topic: 'Verbal - Silogisme',
      difficulty: 'HOTS',
      question:
        'Jika hujan deras turun di wilayah hulu, maka debit sungai meningkat dan petugas siaga banjir dikerahkan.\nHujan deras turun di wilayah hulu, atau pintu air bendungan dibuka lebih awal.\nFaktanya, pintu air bendungan tidak dibuka lebih awal.\n\nSimpulan yang tepat adalah...',
      options: [
        'Debit sungai tidak meningkat dan petugas siaga banjir tidak dikerahkan',
        'Debit sungai meningkat dan petugas siaga banjir dikerahkan',
        'Hujan deras tidak turun di wilayah hulu',
        'Pintu air bendungan rusak akibat debit sungai meningkat',
        'Petugas siaga banjir dikerahkan meskipun hujan tidak turun'
      ],
      correctIndex: 1,
      explanation:
        'Dari disjungsi (Hujan ∨ Pintu Air) dan fakta (~Pintu Air) diperoleh kesimpulan bahwa hujan deras turun di hulu. Dengan Modus Ponens pada implikasi pertama, disimpulkan debit sungai meningkat dan petugas siaga banjir dikerahkan.',
      tip: 'Selesaikan premis disjungsi terlebih dahulu sebelum memasukkan hasilnya ke aturan implikasi (Modus Ponens).'
    },
    {
      id: 'tiu2-10',
      subtest: 'TIU',
      topic: 'Verbal - Analitis',
      difficulty: 'HOTS',
      question:
        'Gedung layanan terpadu memiliki 5 lantai (Lantai 1 terbawah s.d. Lantai 5 teratas) yang masing-masing ditempati satu unit: Arsip, Keuangan, Kepegawaian, Layanan, dan Pengadaan.\n• Keuangan tepat satu lantai di atas Layanan.\n• Pengadaan menempati Lantai 5.\n• Arsip berada di bawah Layanan, tetapi tidak menempati Lantai 1.\n\nUnit yang menempati Lantai 1 adalah...',
      options: ['Arsip', 'Keuangan', 'Kepegawaian', 'Layanan', 'Pengadaan'],
      correctIndex: 2,
      explanation:
        'Lantai 5 = Pengadaan. Karena Arsip di bawah Layanan (A < L) dan A ≠ 1, maka minimal A = 2, sehingga L ≥ 3. Karena Keuangan tepat satu lantai di atas Layanan (K = L + 1 ≤ 4), maka haruslah L = 3 dan K = 4, sehingga A = 2. Satu-satunya lantai tersisa adalah Lantai 1 yang ditempati Kepegawaian.',
      tip: 'Gunakan batas atas-bawah posisi berurutan (A < L < K) untuk mengunci lantai yang mungkin.'
    },
    {
      id: 'tiu2-11',
      subtest: 'TIU',
      topic: 'Verbal - Analitis',
      difficulty: 'Sedang',
      question:
        'Enam pelamar (Dina, Eka, Farhan, Gani, Hana, dan Ilham) mengikuti tes lari dan mencapai garis finis pada urutan ke-1 sampai ke-6 tanpa ada yang bersamaan.\n• Eka finis sebelum Farhan, dan Farhan finis sebelum Dina.\n• Ilham finis tepat satu urutan setelah Gani.\n• Hana finis paling terakhir (urutan ke-6).\n• Gani finis setelah Dina.\n\nPelamar yang finis pada urutan keempat adalah...',
      options: ['Dina', 'Eka', 'Farhan', 'Gani', 'Ilham'],
      correctIndex: 3,
      explanation:
        'Hana di urutan ke-6. Dari petunjuk diperoleh rantai urutan Eka → Farhan → Dina → Gani → Ilham untuk menempati posisi 1 sampai 5. Maka urutan lengkapnya: 1 Eka, 2 Farhan, 3 Dina, 4 Gani, 5 Ilham, 6 Hana. Jadi urutan keempat adalah Gani.',
      tip: 'Gabungkan seluruh urutan relasional menjadi rantai tunggal sebelum membaca nomor posisi.'
    },
    {
      id: 'tiu2-12',
      subtest: 'TIU',
      topic: 'Verbal - Analitis',
      difficulty: 'HOTS',
      question:
        'Empat modul pelatihan (A, B, C, dan D) dijadwalkan satu modul per hari mulai Senin sampai Kamis dengan aturan:\n• Modul A dijadwalkan sebelum Modul B.\n• Modul C dijadwalkan tepat satu hari sebelum Modul D.\n• Modul B tidak dijadwalkan pada hari Kamis.\n\nModul yang dijadwalkan pada hari Rabu adalah...',
      options: [
        'Modul A',
        'Modul B',
        'Modul C',
        'Modul D',
        'Tidak dapat ditentukan'
      ],
      correctIndex: 2,
      explanation:
        'Karena A sebelum B dan B bukan Kamis (hari ke-4), B hanya mungkin Selasa (2) atau Rabu (3). Jika B = Rabu, hari tersisa untuk blok berurutan (C, D) hanya Senin dan Kamis (tidak berurutan, mustahil). Maka B haruslah Selasa (2) dan A = Senin (1), sehingga blok (C, D) menempati Rabu (3) dan Kamis (4). Jadi hari Rabu adalah Modul C.',
      tip: 'Periksa ruang kosong berurutan bagi pasangan yang harus berdampingan (C–D).'
    },
    {
      id: 'tiu2-13',
      subtest: 'TIU',
      topic: 'Verbal - Analitis',
      difficulty: 'Sedang',
      question:
        'Syarat mutlak menjadi ketua tim audit adalah memenuhi ketiga kriteria berikut: (1) masa kerja minimal 4 tahun, (2) nilai integritas minimal 90, dan (3) sudah lulus uji sertifikasi.\nDiketahui fakta lima kandidat (Arman, Bela, Candra, Dodi, Eni):\n• Arman dan Candra memiliki masa kerja 5 tahun, sedangkan masa kerja Bela kurang dari 4 tahun.\n• Nilai integritas Arman dan Eni di bawah 90, sedangkan Bela, Candra, dan Dodi di atas 90.\n• Hanya Arman, Bela, dan Candra yang sudah lulus uji sertifikasi.\n\nKandidat yang memenuhi seluruh syarat menjadi ketua tim audit adalah...',
      options: ['Arman', 'Bela', 'Candra', 'Dodi', 'Eni'],
      correctIndex: 2,
      explanation:
        'Evaluasi ketiga syarat: Dodi dan Eni gugur di syarat sertifikasi; Arman gugur di nilai integritas (<90); Bela gugur di masa kerja (<4 tahun). Hanya Candra yang memenuhi ketiganya (masa kerja 5 tahun, integritas >90, lulus sertifikasi).',
      tip: 'Buat tabel ceklis 3 kolom di kertas buram lalu coret kandidat yang gagal pada satu syarat saja.'
    },
    {
      id: 'tiu2-14',
      subtest: 'TIU',
      topic: 'Verbal - Analitis',
      difficulty: 'Sedang',
      question:
        'Empat pegawai (W, X, Y, dan Z) ditugaskan ke empat kota berbeda: Medan, Bandung, Surabaya, dan Makassar.\n• W tidak bertugas di Medan maupun Surabaya.\n• X bertugas di Surabaya.\n• Y tidak bertugas di Medan dan tidak bertugas di Makassar.\n\nPegawai yang bertugas di Makassar dan Medan secara berturut-turut adalah...',
      options: ['W dan Z', 'Z dan W', 'Y dan Z', 'W dan Y', 'Z dan Y'],
      correctIndex: 0,
      explanation:
        'X pasti di Surabaya. Karena Y tidak di Medan, tidak di Makassar, dan Surabaya sudah diisi X, maka Y pasti di Bandung. Karena W tidak di Medan, tidak di Surabaya, dan Bandung sudah diisi Y, maka W pasti di Makassar. Kota tersisa yaitu Medan ditempati oleh Z. Jadi Makassar = W dan Medan = Z.',
      tip: 'Mulai dari kepastian tunggal (X = Surabaya), lalu eliminasi pilihan kota kandidat lain.'
    },
    {
      id: 'tiu2-15',
      subtest: 'TIU',
      topic: 'Numerik - Berhitung',
      difficulty: 'Dasar',
      question: 'Hasil dari 0,625 × 64 + 1,2 ÷ 0,3 − √225 adalah...',
      options: ['25', '27', '29', '31', '33'],
      correctIndex: 2,
      explanation:
        '0,625 setara dengan pecahan 5/8, sehingga (5/8) × 64 = 40. Lalu 1,2 ÷ 0,3 = 4, dan √225 = 15. Hasil akhir = 40 + 4 − 15 = 29.',
      tip: '0,625 = 5/8 dan pembagian desimal 1,2 ÷ 0,3 sama dengan 12 ÷ 3 = 4.'
    },
    {
      id: 'tiu2-16',
      subtest: 'TIU',
      topic: 'Numerik - Berhitung',
      difficulty: 'Sedang',
      question: 'Nilai dari (85² − 15²) ÷ 100 + 16 × 25 adalah...',
      options: ['430', '450', '470', '490', '510'],
      correctIndex: 2,
      explanation:
        '85² − 15² = (85 + 15)(85 − 15) = 100 × 70 = 7.000, lalu dibagi 100 menghasilkan 70. Sementara 16 × 25 = 4 × (4 × 25) = 400. Total = 70 + 400 = 470.',
      tip: 'Pecah 16 × 25 menjadi 4 × 100 = 400 dan manfaatkan (a² − b²) = (a + b)(a − b).'
    },
    {
      id: 'tiu2-17',
      subtest: 'TIU',
      topic: 'Numerik - Berhitung',
      difficulty: 'Sedang',
      question:
        'Jika 2/5 dari A bernilai 36 dan 15% dari B bernilai 27, maka nilai A + B adalah...',
      options: ['240', '250', '260', '270', '285'],
      correctIndex: 3,
      explanation:
        '(2/5) × A = 36 → A = 36 × (5/2) = 90. Lalu (15/100) × B = 27 → B = (27 × 100) ÷ 15 = 180. Jadi A + B = 90 + 180 = 270.',
      tip: 'Cari nilai 5% dari B lebih cepat: jika 15% = 27, bagi 3 kedua ruas → 5% = 9, kalikan 20 → 100% = 180!'
    },
    {
      id: 'tiu2-18',
      subtest: 'TIU',
      topic: 'Numerik - Berhitung',
      difficulty: 'Dasar',
      question: 'Nilai dari 3/4 + 0,35 − 12,5% × 4 adalah...',
      options: ['0,4', '0,5', '0,6', '0,7', '0,8'],
      correctIndex: 2,
      explanation:
        '3/4 = 0,75 dan 12,5% × 4 = 0,125 × 4 = 0,5. Maka 0,75 + 0,35 − 0,5 = 1,10 − 0,5 = 0,6.',
      tip: 'Ubah ke desimal seragam lalu dahulukan perkalian 12,5% × 4 = 50% = 0,5.'
    },
    {
      id: 'tiu2-19',
      subtest: 'TIU',
      topic: 'Numerik - Berhitung',
      difficulty: 'Dasar',
      question: 'Hasil dari √196 + ∛216 − 2⁴ adalah...',
      options: ['2', '4', '6', '8', '10'],
      correctIndex: 1,
      explanation: '√196 = 14, ∛216 = 6 (karena 6³ = 216), dan 2⁴ = 16. Jadi 14 + 6 − 16 = 4.',
      tip: 'Hafalkan bilangan kuadrat (1²–20²) dan bilangan kubik dasar (1³–10³).'
    },
    {
      id: 'tiu2-20',
      subtest: 'TIU',
      topic: 'Numerik - Deret Angka',
      difficulty: 'Sedang',
      question: 'Tentukan angka berikutnya pada deret: 6, 9, 16, 27, 42, 61, ...',
      options: ['80', '82', '84', '86', '88'],
      correctIndex: 2,
      explanation:
        'Selisih antarsuku berturut-turut adalah +3, +7, +11, +15, +19 (selisihnya selalu bertambah +4). Maka selisih berikutnya adalah 19 + 4 = +23, sehingga suku selanjutnya 61 + 23 = 84.',
      tip: 'Cek beda tingkat kedua bila beda tingkat pertama belum konstan.'
    },
    {
      id: 'tiu2-21',
      subtest: 'TIU',
      topic: 'Numerik - Deret Angka',
      difficulty: 'Sedang',
      question:
        'Tentukan dua angka yang tepat untuk melengkapi deret: 100, 5, 92, 10, 84, 20, 76, ..., ...',
      options: [
        '30 dan 68',
        '40 dan 68',
        '40 dan 70',
        '35 dan 68',
        '40 dan 64'
      ],
      correctIndex: 1,
      explanation:
        'Deret memiliki dua larik berselang-seling. Larik ganjil (100, 92, 84, 76, ...) berkurang 8 → berikutnya 76 − 8 = 68. Larik genap (5, 10, 20, ...) dikali 2 → berikutnya 20 × 2 = 40. Pasangan berikutnya adalah 40 dan 68.',
      tip: 'Pisahkan angka besar yang turun teratur dan angka kecil yang naik berlipat menjadi dua larik.'
    },
    {
      id: 'tiu2-22',
      subtest: 'TIU',
      topic: 'Numerik - Deret Angka',
      difficulty: 'Dasar',
      question: 'Tentukan angka selanjutnya pada deret: 3, 5, 9, 17, 33, 65, ...',
      options: ['97', '113', '127', '129', '131'],
      correctIndex: 3,
      explanation:
        'Selisih antarsuku berlipat dua: +2, +4, +8, +16, +32 (atau rumus ×2 − 1). Selisih berikutnya adalah +64 → 65 + 64 = 129 (sama dengan 65 × 2 − 1 = 129).',
      tip: 'Deret dengan selisih pangkat dua (2, 4, 8, 16, 32, 64) sangat cepat dideteksi.'
    },
    {
      id: 'tiu2-23',
      subtest: 'TIU',
      topic: 'Numerik - Deret Angka',
      difficulty: 'Dasar',
      question: 'Tentukan suku selanjutnya: 2, 5, 10, 17, 26, 37, ...',
      options: ['48', '49', '50', '51', '52'],
      correctIndex: 2,
      explanation:
        'Selisih antarsuku berupa bilangan ganjil berurutan: +3, +5, +7, +9, +11, sehingga selisih berikutnya +13 → 37 + 13 = 50 (juga memenuhi pola n² + 1 untuk n = 1, 2, ..., 7).',
      tip: 'Selisih bilangan ganjil berurutan (+3, +5, +7, ...) selalu berkaitan dengan bilangan kuadrat.'
    },
    {
      id: 'tiu2-24',
      subtest: 'TIU',
      topic: 'Numerik - Deret Angka',
      difficulty: 'Sedang',
      question: 'Tentukan angka berikutnya pada deret: 80, 40, 48, 24, 32, 16, ...',
      options: ['8', '12', '20', '24', '28'],
      correctIndex: 3,
      explanation:
        'Pola operasi bergantian ÷2 lalu +8: 80 ÷2=40, +8=48, ÷2=24, +8=32, ÷2=16. Langkah selanjutnya adalah +8 → 16 + 8 = 24.',
      tip: 'Amati rasio pembagian tepat separuh (÷2) yang diselingi penambahan tetap (+8).'
    },
    {
      id: 'tiu2-25',
      subtest: 'TIU',
      topic: 'Numerik - Deret Angka',
      difficulty: 'HOTS',
      question:
        'Tentukan angka ke-12 pada deret tiga larik berikut: 2, 10, 50, 4, 15, 45, 8, 20, 40, 16, 25, ...',
      options: ['30', '32', '35', '38', '45'],
      correctIndex: 2,
      explanation:
        'Deret terbagi menjadi 3 larik: Larik 1 (2, 4, 8, 16 → ×2); Larik 2 (10, 15, 20, 25 → +5); Larik 3 (50, 45, 40, ... → −5). Posisi ke-12 berada pada Larik 3 sehingga nilainya 40 − 5 = 35.',
      tip: 'Jika panjang deret 10–12 suku dan terlihat berulang tiap 3 angka, uji pola 3 larik (loncat 3).'
    },
    {
      id: 'tiu2-26',
      subtest: 'TIU',
      topic: 'Numerik - Kuantitatif',
      difficulty: 'HOTS',
      question:
        'Sebuah persegi panjang memiliki panjang 24 cm dan lebar 10 cm.\nJika P adalah panjang diagonal persegi panjang tersebut dan Q adalah keliling sebuah persegi yang luasnya 49 cm², maka hubungan antara P dan Q adalah...',
      options: [
        'P > Q',
        'P < Q',
        'P = Q',
        '2P = Q',
        'Hubungan P dan Q tidak dapat ditentukan'
      ],
      correctIndex: 1,
      explanation:
        'Panjang diagonal persegi panjang P = √(24² + 10²) = √(576 + 100) = √676 = 26 cm (tripel Pythagoras 5-12-13 dikali 2). Persegi dengan luas 49 cm² memiliki sisi √49 = 7 cm, sehingga kelilingnya Q = 4 × 7 = 28 cm. Jadi P < Q (26 < 28).',
      tip: 'Hafalkan tripel Pythagoras (3-4-5, 5-12-13, 8-15-17) beserta kelipatannya untuk hitung cepat diagonal!'
    },
    {
      id: 'tiu2-27',
      subtest: 'TIU',
      topic: 'Numerik - Soal Cerita',
      difficulty: 'Dasar',
      question:
        'Seorang pedagang membeli 40 kg beras dengan total biaya Rp480.000. Jika ia menargetkan keuntungan 25% setelah seluruh beras habis terjual, harga jual per kilogram beras tersebut adalah...',
      options: ['Rp13.500', 'Rp14.000', 'Rp14.500', 'Rp15.000', 'Rp16.000'],
      correctIndex: 3,
      explanation:
        'Harga beli per kg = Rp480.000 ÷ 40 = Rp12.000. Agar untung 25%, harga jual per kg = 125% × Rp12.000 = Rp15.000.',
      tip: 'Untung 25% = modal + 1/4 modal → 12.000 + 3.000 = Rp15.000/kg.'
    },
    {
      id: 'tiu2-28',
      subtest: 'TIU',
      topic: 'Numerik - Soal Cerita',
      difficulty: 'HOTS',
      question:
        'Sebuah posko pengungsian memiliki persediaan air bersih yang cukup untuk 120 orang selama 15 hari. Setelah 5 hari berjalan, datang tambahan 30 orang pengungsi. Berapa hari lagi sisa persediaan air bersih tersebut akan mencukupi seluruh pengungsi?',
      options: ['6 hari', '7 hari', '8 hari', '9 hari', '10 hari'],
      correctIndex: 2,
      explanation:
        'Total persediaan = 120 × 15 = 1.800 orang-hari. Setelah 5 hari terpakai oleh 120 orang (600 orang-hari), sisa persediaan = 1.200 orang-hari. Total pengungsi kini = 120 + 30 = 150 orang. Maka sisa hari = 1.200 ÷ 150 = 8 hari.',
      tip: 'Trik cepat: (jumlah awal × sisa hari semula) ÷ jumlah baru = (120 × 10) ÷ 150 = 8 hari.'
    },
    {
      id: 'tiu2-29',
      subtest: 'TIU',
      topic: 'Numerik - Soal Cerita',
      difficulty: 'Sedang',
      question:
        'Mesin cetak A mampu menyelesaikan 1 bundel dokumen dalam waktu 20 menit, sedangkan mesin cetak B memerlukan waktu 30 menit untuk pekerjaan yang sama. Jika kedua mesin dioperasikan bersamaan, waktu yang dibutuhkan untuk menyelesaikan 1 bundel dokumen adalah...',
      options: ['10 menit', '12 menit', '14 menit', '15 menit', '25 menit'],
      correctIndex: 1,
      explanation:
        'Laju kerja gabungan = 1/20 + 1/30 = (3 + 2)/60 = 5/60 = 1/12 pekerjaan per menit. Jadi waktu bersama adalah 12 menit.',
      tip: 'Rumus cepat kerja bersama 2 mesin: (A × B) ÷ (A + B) = (20 × 30) ÷ (20 + 30) = 600 ÷ 50 = 12 menit!'
    },
    {
      id: 'tiu2-30',
      subtest: 'TIU',
      topic: 'Numerik - Soal Cerita',
      difficulty: 'Sedang',
      question:
        'Perbandingan jumlah pelamar pada formasi A, B, dan C adalah 3 : 4 : 5. Jika selisih pelamar antara formasi C dan A sebanyak 46 orang, berapakah jumlah seluruh pelamar dari ketiga formasi tersebut?',
      options: ['230 orang', '253 orang', '264 orang', '276 orang', '299 orang'],
      correctIndex: 3,
      explanation:
        'Selisih bagian C − A = 5 − 3 = 2 bagian, yang bernilai 46 orang sehingga 1 bagian = 23 orang. Total bagian ketiga formasi = 3 + 4 + 5 = 12 bagian. Jumlah seluruh pelamar = 12 × 23 = 276 orang.',
      tip: 'Gunakan trik perbandingan: (Bagian Ditanya ÷ Bagian Diketahui) × Nilai Diketahui = (12 ÷ 2) × 46 = 6 × 46 = 276.'
    },
    {
      id: 'tiu2-31',
      subtest: 'TIU',
      topic: 'Figural - Serial Gambar',
      difficulty: 'Sedang',
      question:
        'Amati perubahan arah segitiga dan jumlah titik pada empat kotak berurutan berikut. Gambar kelima (?) yang melanjutkan pola secara tepat adalah...',
      svg: `<div class="figural-sequence">
        ${triDotsSvg(0, 1)}
        ${triDotsSvg(270, 2)}
        ${triDotsSvg(180, 3)}
        ${triDotsSvg(90, 4)}
        <div class="figural-placeholder">?</div>
      </div>`,
      options: [
        { label: 'Gambar A', svg: triDotsSvg(0, 5) },
        { label: 'Gambar B', svg: triDotsSvg(90, 5) },
        { label: 'Gambar C', svg: triDotsSvg(0, 4) },
        { label: 'Gambar D', svg: triDotsSvg(180, 5) },
        { label: 'Gambar E', svg: triDotsSvg(270, 5) }
      ],
      correctIndex: 0,
      explanation:
        'Terdapat dua pola serentak: (1) Segitiga berputar 90° berlawanan arah jarum jam setiap langkah (Atas → Kiri → Bawah → Kanan → kembali Atas); (2) Jumlah titik merah muda bertambah satu setiap langkah (1 → 2 → 3 → 4 → 5 titik). Hanya Gambar A yang memenuhi keduanya.',
      tip: 'Periksa arah rotasi (searah vs berlawanan jarum jam) sekaligus hitungan jumlah elemen.'
    },
    {
      id: 'tiu2-32',
      subtest: 'TIU',
      topic: 'Figural - Ketidaksamaan',
      difficulty: 'HOTS',
      question:
        'Empat dari lima gambar lingkaran berjuring berikut memiliki proporsi luas daerah terarsir yang sama. Manakah gambar yang BERBEDA?',
      options: [
        { label: 'Gambar A', svg: pieSvg(4, [0]) },
        { label: 'Gambar B', svg: pieSvg(4, [2]) },
        { label: 'Gambar C', svg: pieSvg(8, [0, 4]) },
        { label: 'Gambar D', svg: pieSvg(6, [0, 3]) },
        { label: 'Gambar E', svg: pieSvg(8, [1, 5]) }
      ],
      correctIndex: 3,
      explanation:
        'Pada Gambar A (1/4), B (1/4), C (2/8 = 1/4), dan E (2/8 = 1/4), tepat seperempat bagian lingkaran terarsir. Sebaliknya pada Gambar D, lingkaran dibagi 6 dan diarsir 2 bagian (2/6 = 1/3 lingkaran).',
      tip: 'Jika melihat gambar terbagi juring/petak, selalu hitung pecahan bagian terarsirnya!'
    },
    {
      id: 'tiu2-33',
      subtest: 'TIU',
      topic: 'Figural - Analogi Gambar',
      difficulty: 'HOTS',
      question:
        'Temukan aturan perubahan pada pasangan gambar pertama, lalu terapkan pada gambar kedua untuk memilih gambar pengganti (?).',
      svg: `<div class="figural-analogy">
        ${boxSvg('<rect x="4" y="4" width="80" height="80" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/><polygon points="44,14 72,68 16,68" fill="#ffffff" stroke="#1f2937" stroke-width="2.5"/><rect x="38" y="41" width="12" height="12" fill="#1f2937"/>')}
        <span class="figural-arrow">→</span>
        ${boxSvg('<rect x="4" y="4" width="80" height="80" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/><rect x="16" y="16" width="56" height="56" fill="#1f2937"/><rect x="26" y="38" width="12" height="12" fill="#ffffff"/><rect x="50" y="38" width="12" height="12" fill="#ffffff"/>')}
        <span class="figural-sep">::</span>
        ${boxSvg('<rect x="4" y="4" width="80" height="80" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/><rect x="16" y="16" width="56" height="56" fill="#ffffff" stroke="#1f2937" stroke-width="2.5"/><circle cx="34" cy="44" r="6" fill="#1f2937"/><circle cx="54" cy="44" r="6" fill="#1f2937"/>')}
        <span class="figural-arrow">→</span>
        <div class="figural-placeholder">?</div>
      </div>`,
      options: [
        {
          label: 'Gambar A',
          svg: boxSvg('<rect x="4" y="4" width="80" height="80" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/><polygon points="44,14 72,34 62,68 26,68 16,34" fill="#ffffff" stroke="#1f2937" stroke-width="2.5"/><circle cx="31" cy="46" r="5" fill="#1f2937"/><circle cx="44" cy="46" r="5" fill="#1f2937"/><circle cx="57" cy="46" r="5" fill="#1f2937"/>')
        },
        {
          label: 'Gambar B',
          svg: boxSvg('<rect x="4" y="4" width="80" height="80" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/><polygon points="44,14 72,34 62,68 26,68 16,34" fill="#1f2937"/><circle cx="31" cy="46" r="5" fill="#ffffff"/><circle cx="44" cy="46" r="5" fill="#ffffff"/><circle cx="57" cy="46" r="5" fill="#ffffff"/>')
        },
        {
          label: 'Gambar C',
          svg: boxSvg('<rect x="4" y="4" width="80" height="80" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/><polygon points="44,14 72,34 62,68 26,68 16,34" fill="#1f2937"/><circle cx="36" cy="46" r="5.5" fill="#ffffff"/><circle cx="52" cy="46" r="5.5" fill="#ffffff"/>')
        },
        {
          label: 'Gambar D',
          svg: boxSvg('<rect x="4" y="4" width="80" height="80" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/><polygon points="44,12 72,28 72,60 44,76 16,60 16,28" fill="#1f2937"/><circle cx="31" cy="44" r="5" fill="#ffffff"/><circle cx="44" cy="44" r="5" fill="#ffffff"/><circle cx="57" cy="44" r="5" fill="#ffffff"/>')
        },
        {
          label: 'Gambar E',
          svg: boxSvg('<rect x="4" y="4" width="80" height="80" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/><polygon points="44,14 72,34 62,68 26,68 16,34" fill="#1f2937"/><rect x="27" y="41" width="9" height="9" fill="#ffffff"/><rect x="40" y="41" width="9" height="9" fill="#ffffff"/><rect x="53" y="41" width="9" height="9" fill="#ffffff"/>')
        }
      ],
      correctIndex: 1,
      explanation:
        'Aturan perubahan ada tiga: (1) Sisi bangun luar bertambah 1 (segitiga 3 sisi → segiempat 4 sisi, maka segiempat 4 sisi → segilima 5 sisi); (2) Jumlah bangun kecil di dalam bertambah 1 (1 → 2, maka 2 → 3 lingkaran); (3) Warna luar dan dalam bertukar (luar putih/dalam hitam → luar hitam/dalam putih). Gambar B tepat memenuhi ketiganya.',
      tip: 'Hitung jumlah sisi bangun luar dan jumlah komponen dalam secara terpisah, lalu cek inversi warnanya.'
    },
    {
      id: 'tiu2-34',
      subtest: 'TIU',
      topic: 'Figural - Serial Gambar',
      difficulty: 'Sedang',
      question:
        'Perhatikan pergerakan lingkaran biru dan segitiga ungu pada kisi 3×3 berikut. Gambar kelima (?) yang melanjutkan pola secara konsisten adalah...',
      svg: `<div class="figural-sequence">
        ${gridMove3x3('tl', 0)}
        ${gridMove3x3('tr', 1)}
        ${gridMove3x3('br', 2)}
        ${gridMove3x3('bl', 0)}
        <div class="figural-placeholder">?</div>
      </div>`,
      options: [
        { label: 'Gambar A', svg: gridMove3x3('tl', 0) },
        { label: 'Gambar B', svg: gridMove3x3('tl', 1) },
        { label: 'Gambar C', svg: gridMove3x3('tr', 1) },
        { label: 'Gambar D', svg: gridMove3x3('tl', 2) },
        { label: 'Gambar E', svg: gridMove3x3('br', 1) }
      ],
      correctIndex: 1,
      explanation:
        'Lingkaran biru berpindah searah jarum jam mengelilingi empat sudut kisi (kiri-atas → kanan-atas → kanan-bawah → kiri-bawah → kembali kiri-atas). Sementara segitiga ungu bergeser ke kanan satu petak pada baris tengah lalu mengulang dari kiri (kiri → tengah → kanan → kiri → tengah). Jadi posisi langkah ke-5 adalah lingkaran di kiri-atas dan segitiga di tengah (Gambar B).',
      tip: 'Pisahkan lintasan masing-masing simbol pada kisi — jangan terjebak mengira seluruh gambar mengulang persis.'
    },
    {
      id: 'tiu2-35',
      subtest: 'TIU',
      topic: 'Figural - Rotasi',
      difficulty: 'Sedang',
      question:
        'Jika bangun berikut diputar sebesar 90° berlawanan arah jarum jam terhadap titik pusat kotak, hasil rotasi yang paling tepat adalah...',
      svg: `<div class="figural-mirror-wrap">
        ${asymRotateSvg(0)}
        <span class="figural-arrow">↻ 90° CCW</span>
        <div class="figural-placeholder">?</div>
      </div>`,
      options: [
        { label: 'Gambar A', svg: asymRotateSvg(90) },
        { label: 'Gambar B', svg: asymRotateSvg(180) },
        { label: 'Gambar C', svg: asymRotateSvg(-90) },
        { label: 'Gambar D', svg: boxSvg('<rect x="4" y="4" width="80" height="80" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/><g transform="translate(88,0) scale(-1,1)">' + '<rect x="24" y="20" width="9" height="44" rx="2" fill="#1f2937"/><rect x="24" y="55" width="34" height="9" rx="2" fill="#1f2937"/><polygon points="33,20 56,28 33,36" fill="#c13383"/><circle cx="54" cy="44" r="5.5" fill="#f59e0b"/></g>') },
        { label: 'Gambar E', svg: asymRotateSvg(0) }
      ],
      correctIndex: 2,
      explanation:
        'Putaran 90° berlawanan arah jarum jam (CCW) memindahkan sisi vertikal kiri (batang L) menjadi sisi horizontal bawah dengan ujung kaki di kanan, bendera pink yang menghadap kanan kini mengarah ke atas di ujung kiri, dan bulatan kuning berada di bagian atas tengah (Gambar C).',
      tip: 'Ikuti arah satu bagian paling menonjol (misalnya ujung bendera pink yang semula menghadap kanan → berputar 90° CCW menjadi menghadap atas).'
    }
  ];
})();
