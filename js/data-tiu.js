/* ==========================================================================
   Bank Soal TIU (Tes Intelegensia Umum) - 35 Soal Terverifikasi
   Topik: Analogi, Silogisme, Analitis, Berhitung, Deret, Kuantitatif, Figural SVG
   Bobot: Benar = +5, Salah/Kosong = 0 | Passing Grade Umum = 80
   ========================================================================== */

(function () {
  function boxSvg(inner, w = 88, h = 88) {
    return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" class="figural-svg" aria-hidden="true">${inner}</svg>`;
  }

  function arrowStep(angleDeg, dotCorner, centerFilled) {
    const dots = {
      tl: '<circle cx="16" cy="16" r="5" fill="#1d4ed8"/>',
      tr: '<circle cx="72" cy="16" r="5" fill="#1d4ed8"/>',
      br: '<circle cx="72" cy="72" r="5" fill="#1d4ed8"/>',
      bl: '<circle cx="16" cy="72" r="5" fill="#1d4ed8"/>'
    };
    const centerCircle = centerFilled
      ? '<circle cx="44" cy="44" r="9" fill="#0f172a"/>'
      : '<circle cx="44" cy="44" r="9" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/>';
    const arrow = `<g transform="rotate(${angleDeg} 44 44)">
      <line x1="44" y1="44" x2="44" y2="17" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>
      <polygon points="44,10 38,21 50,21" fill="#0f172a"/>
    </g>`;
    return boxSvg(
      `<rect x="4" y="4" width="80" height="80" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
       ${dots[dotCorner]}
       ${arrow}
       ${centerCircle}`
    );
  }

  function polygonWithDots(shapePath, dotCoords) {
    const dotsHtml = dotCoords
      .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5" fill="#1d4ed8"/>`)
      .join('');
    return boxSvg(
      `<rect x="4" y="4" width="80" height="80" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
       ${shapePath}
       ${dotsHtml}`
    );
  }

  function grid3x3(filledIndices) {
    let cells = '';
    const size = 22;
    const start = 11;
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const idx = r * 3 + c;
        const fill = filledIndices.includes(idx) ? '#5e02f5' : '#f8fafc';
        cells += `<rect x="${start + c * size}" y="${start + r * size}" width="${size}" height="${size}" fill="${fill}" stroke="#334155" stroke-width="1.8"/>`;
      }
    }
    return boxSvg(cells);
  }

  function asymFlagSvg(transformAttr) {
    return boxSvg(
      `<rect x="4" y="4" width="80" height="80" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
       <g transform="${transformAttr}">
         <rect x="24" y="18" width="8" height="50" rx="2" fill="#0f172a"/>
         <polygon points="32,18 62,18 52,32 32,32" fill="#1d4ed8"/>
         <rect x="32" y="39" width="18" height="7" rx="2" fill="#5e02f5"/>
         <circle cx="56" cy="58" r="5" fill="#0f172a"/>
       </g>`
    );
  }

  window.CPNS_BANK_TIU = [
    {
      id: 'tiu-01',
      subtest: 'TIU',
      topic: 'Verbal - Analogi',
      difficulty: 'Dasar',
      question: 'HAKIM : PUTUSAN = ARSITEK : ...',
      options: ['Gedung', 'Rancangan', 'Palu', 'Pengadilan', 'Semen'],
      correctIndex: 1,
      explanation:
        'Hubungan kata tersebut adalah **profesi dan hasil kerja utamanya**. Hakim menghasilkan putusan, sedangkan arsitek menghasilkan rancangan (desain bangunan).',
      tip: 'Buat kalimat penghubung yang tepat: "[Profesi] menghasilkan [hasil karya utamanya]."'
    },
    {
      id: 'tiu-02',
      subtest: 'TIU',
      topic: 'Verbal - Analogi',
      difficulty: 'Dasar',
      question: 'KERINGAT : PANAS = MENGGIGIL : ...',
      options: ['Jaket', 'Demam', 'Dingin', 'Hujan', 'Selimut'],
      correctIndex: 2,
      explanation:
        'Hubungan kata menunjukkan **respons fisik tubuh terhadap kondisi suhu/lingkungan**: keluarnya keringat merupakan respons tubuh terhadap kondisi panas, sebagaimana menggigil merupakan respons tubuh terhadap kondisi dingin.',
      tip: 'Perhatikan urutan posisi kata: Keringat (respons) : Panas (penyebab) = Menggigil (respons) : Dingin (penyebab).'
    },
    {
      id: 'tiu-03',
      subtest: 'TIU',
      topic: 'Verbal - Analogi',
      difficulty: 'Sedang',
      question: 'BENANG : KAIN = BATU BATA : ...',
      options: ['Tanah liat', 'Dinding', 'Tukang', 'Atap', 'Pasir'],
      correctIndex: 1,
      explanation:
        'Benang disusun/ditenun secara langsung menjadi kain, sebagaimana batu bata disusun secara langsung untuk membentuk dinding.',
      tip: 'Pastikan tingkat hubungan setara: bahan pembentuk langsung menjadi struktur jadinya.'
    },
    {
      id: 'tiu-04',
      subtest: 'TIU',
      topic: 'Verbal - Analogi',
      difficulty: 'HOTS',
      question:
        'Kalimat berikut yang memiliki pola hubungan makna setara dengan kalimat "Koki memasak hidangan di dapur menggunakan wajan" adalah...',
      options: [
        'Pasien membeli obat di apotek menggunakan resep dokter',
        'Petani menanam padi di sawah menggunakan cangkul',
        'Siswa membaca buku di perpustakaan saat jam istirahat',
        'Sopir mengantar penumpang ke terminal setiap pagi hari',
        'Penulis mencetak novel di percetakan dengan biaya sendiri'
      ],
      correctIndex: 1,
      explanation:
        'Pola kalimat acuan adalah: **[Pelaku] + [aktivitas kerja] + [objek yang dihasilkan/dikerjakan] + [di tempat kerja] + [menggunakan alat kerja]**. Pola ini tepat sepadan dengan: "Petani (pelaku) menanam (aktivitas) padi (objek) di sawah (tempat) menggunakan cangkul (alat)."',
      tip: 'Pecah kalimat menjadi peran semantik: Pelaku - Aksi - Objek - Lokasi - Alat.'
    },
    {
      id: 'tiu-05',
      subtest: 'TIU',
      topic: 'Verbal - Silogisme',
      difficulty: 'Dasar',
      question:
        'Semua peserta seleksi CPNS wajib membawa kartu ujian.\nSebagian mahasiswa semester akhir adalah peserta seleksi CPNS.\n\nSimpulan yang paling tepat adalah...',
      options: [
        'Semua mahasiswa semester akhir wajib membawa kartu ujian',
        'Sebagian mahasiswa semester akhir tidak perlu membawa kartu ujian',
        'Sebagian mahasiswa semester akhir wajib membawa kartu ujian',
        'Semua yang membawa kartu ujian adalah mahasiswa semester akhir',
        'Tidak ada mahasiswa semester akhir yang mengikuti seleksi CPNS'
      ],
      correctIndex: 2,
      explanation:
        'Jika semua P adalah Q, dan sebagian R adalah P, maka kesimpulan yang sah adalah **sebagian R adalah Q**. Jadi, sebagian mahasiswa semester akhir wajib membawa kartu ujian.',
      tip: 'Aturan silogisme: Premis partikular ("sebagian") menghasilkan kesimpulan partikular ("sebagian").'
    },
    {
      id: 'tiu-06',
      subtest: 'TIU',
      topic: 'Verbal - Silogisme',
      difficulty: 'Sedang',
      question:
        'Jika layanan publik terintegrasi secara daring, maka antrean di loket kantor berkurang.\nJika antrean di loket kantor berkurang, maka waktu tunggu masyarakat menjadi lebih singkat.\nFaktanya, waktu tunggu masyarakat tidak menjadi lebih singkat.\n\nSimpulan yang sah adalah...',
      options: [
        'Layanan publik tetap terintegrasi secara daring dengan baik',
        'Antrean di loket kantor berkurang drastis',
        'Layanan publik tidak terintegrasi secara daring',
        'Masyarakat memilih datang langsung ke loket kantor',
        'Waktu tunggu masyarakat meningkat karena kekurangan petugas'
      ],
      correctIndex: 2,
      explanation:
        'Misalkan P = layanan terintegrasi daring, Q = antrean berkurang, R = waktu tunggu singkat. Dari P -> Q dan Q -> R diperoleh P -> R. Karena fakta menunjukkan ~R (waktu tunggu tidak singkat), dengan Modus Tollens disimpulkan ~P: layanan publik tidak terintegrasi secara daring.',
      tip: 'Gabungkan rantai implikasi (P -> Q -> R menjadi P -> R), lalu balik dengan Modus Tollens (~R => ~P).'
    },
    {
      id: 'tiu-07',
      subtest: 'TIU',
      topic: 'Verbal - Silogisme',
      difficulty: 'HOTS',
      question:
        'Jika pegawai datang tepat waktu dan menyelesaikan laporan harian, maka pimpinan memberikan apresiasi kinerja.\nTernyata pimpinan tidak memberikan apresiasi kinerja kepada Andi.\n\nSimpulan yang pasti benar adalah...',
      options: [
        'Andi tidak datang tepat waktu dan tidak menyelesaikan laporan harian',
        'Andi datang tepat waktu tetapi tidak menyelesaikan laporan harian',
        'Andi tidak datang tepat waktu atau tidak menyelesaikan laporan harian',
        'Andi datang terlambat karena laporan hariannya belum selesai',
        'Pimpinan lupa memberikan apresiasi kinerja kepada Andi'
      ],
      correctIndex: 2,
      explanation:
        'Pernyataan berbentuk **(A dan B) -> C**. Jika **~C** terjadi, maka negasi dari (A dan B) harus terjadi. Menurut hukum De Morgan, negasi dari "A dan B" adalah **"tidak A ATAU tidak B"**. Jadi, Andi tidak datang tepat waktu atau tidak menyelesaikan laporan harian.',
      tip: 'Ingat Hukum De Morgan: Negasi dari (A DAN B) adalah (~A ATAU ~B), bukan (~A DAN ~B)!'
    },
    {
      id: 'tiu-08',
      subtest: 'TIU',
      topic: 'Verbal - Silogisme',
      difficulty: 'Sedang',
      question:
        'Tidak ada anggota tim audit yang boleh menerima hadiah dari pihak yang diperiksa.\nSemua koordinator proyek adalah anggota tim audit.\nSebagian staf keuangan ditunjuk menjadi koordinator proyek.\n\nSimpulan yang paling tepat adalah...',
      options: [
        'Semua staf keuangan tidak boleh menerima hadiah dari pihak yang diperiksa',
        'Sebagian staf keuangan boleh menerima hadiah dari pihak yang diperiksa',
        'Sebagian staf keuangan tidak boleh menerima hadiah dari pihak yang diperiksa',
        'Semua anggota tim audit berasal dari staf keuangan',
        'Tidak ada koordinator proyek yang berasal dari staf keuangan'
      ],
      correctIndex: 2,
      explanation:
        'Sebagian staf keuangan adalah koordinator proyek, sedangkan semua koordinator proyek termasuk tim audit yang dilarang menerima hadiah. Maka kesimpulan logis yang pasti benar adalah sebagian staf keuangan tidak boleh menerima hadiah dari pihak yang diperiksa.',
      tip: 'Telusuri irisan himpunan: Staf Keuangan (sebagian) ⊂ Koordinator ⊂ Tim Audit ⊂ Tidak Boleh Terima Hadiah.'
    },
    {
      id: 'tiu-09',
      subtest: 'TIU',
      topic: 'Verbal - Silogisme',
      difficulty: 'Sedang',
      question:
        'Semua peserta pelatihan dasar wajib mengunggah resume materi atau mengikuti ujian susulan.\nDina adalah peserta pelatihan dasar yang berhalangan mengunggah resume materi.\n\nSimpulan yang sah adalah...',
      options: [
        'Dina tidak lulus pelatihan dasar',
        'Dina wajib mengikuti ujian susulan',
        'Dina tidak wajib mengikuti ujian susulan',
        'Sebagian peserta pelatihan dasar tidak mengunggah resume materi',
        'Dina boleh memilih untuk tidak mengunggah resume maupun ujian susulan'
      ],
      correctIndex: 1,
      explanation:
        'Silogisme disjungtif: Jika wajib memenuhi syarat (A atau B) dan syarat A tidak dipenuhi, maka syarat B wajib dipenuhi. Jadi Dina wajib mengikuti ujian susulan.',
      tip: 'Pola disjungsi (A v B) dengan (~A) selalu menghasilkan (B).'
    },
    {
      id: 'tiu-10',
      subtest: 'TIU',
      topic: 'Verbal - Analitis',
      difficulty: 'Sedang',
      question:
        'Lima peserta seleksi—Andi, Bima, Citra, Dewi, dan Eka—sedang mengantre verifikasi berkas dari urutan ke-1 (terdepan) hingga ke-5.\n• Dewi berada di urutan kelima.\n• Citra tepat di belakang Andi.\n• Bima berada di depan Andi, tetapi bukan di urutan pertama.\n\nSiapakah yang berada di urutan pertama?',
      options: ['Andi', 'Bima', 'Citra', 'Dewi', 'Eka'],
      correctIndex: 4,
      explanation:
        'Urutan ke-5 ditempati Dewi. Pasangan berurutan (Andi, Citra) hanya dapat mengisi posisi (1,2), (2,3), atau (3,4). Karena Bima di depan Andi dan tidak di posisi 1, maka minimal posisi Andi adalah ke-3 (agar Bima dapat menempati posisi ke-2). Dengan demikian Andi = 3, Citra = 4, Bima = 2, dan satu-satunya posisi tersisa untuk Eka adalah urutan ke-1.',
      tip: 'Tulis slot bernomor 1–5 lalu kunci posisi tetap dulu (Dewi = 5), baru uji blok berpasangan (Andi-Citra).'
    },
    {
      id: 'tiu-11',
      subtest: 'TIU',
      topic: 'Verbal - Analitis',
      difficulty: 'HOTS',
      question:
        'Enam pegawai (P, Q, R, S, T, U) dijadwalkan presentasi satu orang per hari dari Senin sampai Sabtu dengan ketentuan:\n• P presentasi sebelum R, dan Q tepat satu hari setelah P.\n• T presentasi pada hari Kamis.\n• U presentasi setelah R, namun tidak pada hari Sabtu.\n\nSiapakah yang dijadwalkan presentasi pada hari Sabtu?',
      options: ['P', 'Q', 'R', 'S', 'U'],
      correctIndex: 3,
      explanation:
        'Kamis (hari ke-4) = T. Karena U setelah R dan bukan Sabtu (6), U harus berada di Jumat (5) — jika U di Rabu (3), maka R di 1 atau 2 sehingga tidak ada ruang untuk pasangan P-Q sebelum R. Dengan U = Jumat (5) dan R < U, maka P, Q, R mengisi Senin–Rabu dalam urutan P (Senin), Q (Selasa), R (Rabu). Hari tersisa yaitu Sabtu (6) diisi oleh S.',
      tip: 'Kunci slot tetap (Kamis = T), perhatikan syarat "tidak di Sabtu" untuk U, lalu tempatkan blok P-Q.'
    },
    {
      id: 'tiu-12',
      subtest: 'TIU',
      topic: 'Verbal - Analitis',
      difficulty: 'Dasar',
      question:
        'Lima peserta tryout—Fajar, Gita, Hadi, Intan, dan Joko—memperoleh skor yang berbeda.\n• Skor Gita lebih tinggi daripada Fajar, tetapi lebih rendah daripada Intan.\n• Skor Hadi lebih tinggi daripada Intan.\n• Skor Joko lebih tinggi daripada Fajar, tetapi lebih rendah daripada Gita.\n\nPeserta yang memperoleh skor tertinggi kedua adalah...',
      options: ['Fajar', 'Gita', 'Hadi', 'Intan', 'Joko'],
      correctIndex: 3,
      explanation:
        'Dari petunjuk diperoleh urutan naik: Fajar < Gita < Intan < Hadi, serta Fajar < Joko < Gita. Urutan lengkap dari terendah ke tertinggi adalah Fajar < Joko < Gita < Intan < Hadi. Maka skor tertinggi kedua diraih oleh Intan.',
      tip: 'Gunakan simbol pertidaksamaan (< atau >) lalu gabungkan menjadi satu rantai urutan tunggal.'
    },
    {
      id: 'tiu-13',
      subtest: 'TIU',
      topic: 'Verbal - Analitis',
      difficulty: 'HOTS',
      question:
        'Sebuah tim berisi 4 orang akan dibentuk dari 6 kandidat: A, B, C, D, E, dan F dengan syarat:\n• Jika A dipilih, maka B wajib dipilih.\n• C dan D tidak dapat dipilih bersamaan.\n• Jika E dipilih, maka F tidak dapat dipilih.\n\nJika dalam suatu susunan tim dipastikan C dan F terpilih, maka dua anggota lainnya yang pasti terpilih adalah...',
      options: ['A dan B', 'A dan D', 'B dan E', 'D dan E', 'B dan D'],
      correctIndex: 0,
      explanation:
        'Karena C terpilih, maka D tidak boleh dipilih. Karena F terpilih, maka dari syarat "jika E dipilih maka F tidak dapat dipilih" disimpulkan E tidak boleh dipilih. Dari 4 kandidat tersisa (A, B, D, E), hanya A dan B yang memenuhi syarat sehingga dua anggota lainnya pasti A dan B.',
      tip: 'Eliminasi kandidat yang terlarang berdasarkan syarat kontraposisi terlebih dahulu.'
    },
    {
      id: 'tiu-14',
      subtest: 'TIU',
      topic: 'Verbal - Analitis',
      difficulty: 'HOTS',
      question:
        'Enam pejabat instansi (Ketua, Sekretaris, Bendahara, Humas, IT, dan Umum) duduk mengelilingi meja bundar dengan 6 kursi berjarak sama.\n• Ketua duduk berhadapan langsung dengan Sekretaris.\n• Ketua duduk tepat di antara Humas dan IT.\n• Bendahara duduk berhadapan langsung dengan Humas.\n\nJabatan yang pasti duduk tepat di antara Sekretaris dan IT adalah...',
      options: ['Ketua', 'Humas', 'Umum', 'Bendahara', 'Tidak dapat ditentukan'],
      correctIndex: 3,
      explanation:
        'Tempatkan Ketua di posisi 1, maka Sekretaris di posisi 4. Karena Ketua di antara Humas dan IT, keduanya menempati posisi 2 dan 6. Jika Humas di 2 dan IT di 6, maka Bendahara (berhadapan dengan Humas) di posisi 5 — tepat di antara Sekretaris (4) dan IT (6). Jika Humas di 6 dan IT di 2, Bendahara di posisi 3 — tetap tepat di antara Sekretaris (4) dan IT (2).',
      tip: 'Pada meja bundar 6 kursi, posisi yang berhadapan selisih 3 langkah. Cek simetri pencerminan.'
    },
    {
      id: 'tiu-15',
      subtest: 'TIU',
      topic: 'Numerik - Berhitung',
      difficulty: 'Dasar',
      question: 'Hasil dari 2,25 × (4/9) + 35% × 40 − 1,5 adalah...',
      options: ['11,5', '12,5', '13,5', '14,5', '15,5'],
      correctIndex: 2,
      explanation:
        'Ubah 2,25 menjadi pecahan 9/4 sehingga (9/4) × (4/9) = 1. Hitung 35% × 40 = 0,35 × 40 = 14. Maka totalnya 1 + 14 − 1,5 = 13,5.',
      tip: 'Ubah desimal kelipatan 0,25 menjadi pecahan perempat agar mudah dicoret dengan pecahan lain.'
    },
    {
      id: 'tiu-16',
      subtest: 'TIU',
      topic: 'Numerik - Berhitung',
      difficulty: 'Sedang',
      question: 'Nilai dari 67² − 33² + 125 × 8 adalah...',
      options: ['3.400', '4.200', '4.400', '4.600', '5.400'],
      correctIndex: 2,
      explanation:
        'Gunakan identitas selisih kuadrat a² − b² = (a + b)(a − b): 67² − 33² = (67 + 33)(67 − 33) = 100 × 34 = 3.400. Sementara 125 × 8 = 1.000. Total = 3.400 + 1.000 = 4.400.',
      tip: 'Jangan kuadratkan manual! Selalu ingat rumus cepat a² − b² = (a + b)(a − b) dan 125 × 8 = 1.000.'
    },
    {
      id: 'tiu-17',
      subtest: 'TIU',
      topic: 'Numerik - Berhitung',
      difficulty: 'Sedang',
      question:
        'Jika 37,5% dari P adalah 24 dan Q = (5/8) × 128, maka nilai dari P + Q adalah...',
      options: ['124', '136', '144', '152', '160'],
      correctIndex: 2,
      explanation:
        '37,5% setara dengan pecahan 3/8. Maka (3/8) × P = 24 → P = 24 × (8/3) = 64. Lalu Q = (5/8) × 128 = 5 × 16 = 80. Jadi P + Q = 64 + 80 = 144.',
      tip: 'Hafalkan pecahan istimewa: 12,5% = 1/8; 25% = 2/8; 37,5% = 3/8; 62,5% = 5/8; 87,5% = 7/8.'
    },
    {
      id: 'tiu-18',
      subtest: 'TIU',
      topic: 'Numerik - Berhitung',
      difficulty: 'Dasar',
      question: 'Nilai dari √1,44 + (4/5) × 2,5 − 0,2 adalah...',
      options: ['2,4', '2,8', '3,0', '3,2', '3,4'],
      correctIndex: 2,
      explanation:
        '√1,44 = 1,2. Kemudian (4/5) × 2,5 = 0,8 × 2,5 = 2,0. Sehingga 1,2 + 2,0 − 0,2 = 3,0.',
      tip: '√1,44 = √(144/100) = 12/10 = 1,2. Kerjakan perkalian sebelum penjumlahan/pengurangan.'
    },
    {
      id: 'tiu-19',
      subtest: 'TIU',
      topic: 'Numerik - Berhitung',
      difficulty: 'Sedang',
      question:
        'Harga sebuah laptop kerja sebesar Rp8.000.000 mendapat diskon toko 20%, lalu memperoleh potongan tambahan 10% dari harga setelah diskon pertama. Harga akhir yang harus dibayar adalah...',
      options: [
        'Rp5.600.000',
        'Rp5.760.000',
        'Rp5.840.000',
        'Rp6.000.000',
        'Rp6.400.000'
      ],
      correctIndex: 1,
      explanation:
        'Diskon bertingkat tidak dijumlahkan langsung menjadi 30%. Setelah diskon 20%: 80% × Rp8.000.000 = Rp6.400.000. Setelah potongan tambahan 10%: 90% × Rp6.400.000 = Rp5.760.000.',
      tip: 'Diskon beruntun d1 lalu d2 berarti bayar = (1 − d1) × (1 − d2) × harga awal.'
    },
    {
      id: 'tiu-20',
      subtest: 'TIU',
      topic: 'Numerik - Deret Angka',
      difficulty: 'Dasar',
      question: 'Tentukan angka selanjutnya pada deret: 3, 7, 13, 21, 31, 43, ...',
      options: ['53', '55', '57', '59', '61'],
      correctIndex: 2,
      explanation:
        'Selisih antarsuku membentuk pola bilangan genap berurutan: +4, +6, +8, +10, +12. Maka selisih berikutnya adalah +14, sehingga 43 + 14 = 57.',
      tip: 'Selalu cek selisih tingkat pertama dulu; bila berpola konstan/aritmetik, ketemu polanya!'
    },
    {
      id: 'tiu-21',
      subtest: 'TIU',
      topic: 'Numerik - Deret Angka',
      difficulty: 'Sedang',
      question:
        'Tentukan dua angka berikutnya pada deret: 4, 20, 8, 17, 16, 14, 32, ..., ...',
      options: [
        '11 dan 48',
        '11 dan 64',
        '12 dan 64',
        '10 dan 64',
        '11 dan 40'
      ],
      correctIndex: 1,
      explanation:
        'Deret terdiri dari dua larik berselang-seling. Larik ganjil (4, 8, 16, 32, ...) dikali 2 → berikutnya 64. Larik genap (20, 17, 14, ...) dikurangi 3 → berikutnya 14 − 3 = 11. Jadi pasangan berikutnya adalah 11 dan 64.',
      tip: 'Jika angka naik-turun tidak beraturan, periksa pola loncat 1 suku (2 larik).'
    },
    {
      id: 'tiu-22',
      subtest: 'TIU',
      topic: 'Numerik - Deret Angka',
      difficulty: 'Sedang',
      question: 'Tentukan suku selanjutnya: 3, 4, 7, 11, 18, 29, 47, ...',
      options: ['65', '72', '74', '76', '81'],
      correctIndex: 3,
      explanation:
        'Deret ini menggunakan pola penjumlahan dua suku sebelumnya (tipe Fibonacci): 3+4=7, 4+7=11, 7+11=18, 11+18=29, 18+29=47. Suku berikutnya adalah 29 + 47 = 76.',
      tip: 'Waspadai pola Fibonacci bila selisih deret hampir sama dengan deret itu sendiri.'
    },
    {
      id: 'tiu-23',
      subtest: 'TIU',
      topic: 'Numerik - Deret Angka',
      difficulty: 'Sedang',
      question: 'Tentukan angka selanjutnya: 5, 10, 13, 26, 29, 58, 61, ...',
      options: ['64', '118', '120', '122', '124'],
      correctIndex: 3,
      explanation:
        'Pola operasi bergantian ×2 lalu +3: 5 ×2=10, +3=13, ×2=26, +3=29, ×2=58, +3=61. Langkah selanjutnya adalah ×2 → 61 × 2 = 122.',
      tip: 'Perhatikan lonjakan ganda (×2) yang diselingi penambahan kecil (+3).'
    },
    {
      id: 'tiu-24',
      subtest: 'TIU',
      topic: 'Numerik - Deret Angka',
      difficulty: 'HOTS',
      question: 'Tentukan suku berikutnya: 2, 4, 7, 12, 19, 30, 43, ...',
      options: ['56', '58', '60', '62', '64'],
      correctIndex: 2,
      explanation:
        'Selisih antarsuku adalah 2, 3, 5, 7, 11, 13 — yang merupakan barisan bilangan prima berurutan! Bilangan prima setelah 13 adalah 17, sehingga suku selanjutnya 43 + 17 = 60.',
      tip: 'Jika selisih diawali 2, 3, 5, 7, 11 (ingat: 9 tidak ada!), itu pola bilangan prima.'
    },
    {
      id: 'tiu-25',
      subtest: 'TIU',
      topic: 'Numerik - Deret Angka',
      difficulty: 'Dasar',
      question: 'Tentukan angka yang melengkapi deret: 240, 240, 120, 40, 10, ...',
      options: ['5', '4', '2,5', '2', '1'],
      correctIndex: 3,
      explanation:
        'Operasi berurutan membagi dengan bilangan asli naik: ÷1 (240), ÷2 (120), ÷3 (40), ÷4 (10). Selanjutnya ÷5 → 10 ÷ 5 = 2.',
      tip: 'Suku awal kembar (240, 240) sering menandakan operasi ×1 atau ÷1.'
    },
    {
      id: 'tiu-26',
      subtest: 'TIU',
      topic: 'Numerik - Kuantitatif',
      difficulty: 'HOTS',
      question:
        'Diketahui a = 12 dan b = 15.\nJika P = (a + b)² dan Q = a² + b² + 360, manakah hubungan yang benar antara kuantitas P dan Q?',
      options: [
        'P > Q',
        'P < Q',
        'P = Q',
        'P = 2Q',
        'Hubungan P dan Q tidak dapat ditentukan'
      ],
      correctIndex: 2,
      explanation:
        'Jabarkan P = (a + b)² = a² + b² + 2ab. Nilai 2ab = 2 × 12 × 15 = 360. Maka P = a² + b² + 360 = Q. (Nilai keduanya sama-sama 729).',
      tip: 'Gunakan sifat aljabar (a+b)² = a² + b² + 2ab sebelum menghitung angka kuadratnya.'
    },
    {
      id: 'tiu-27',
      subtest: 'TIU',
      topic: 'Numerik - Soal Cerita',
      difficulty: 'HOTS',
      question:
        'Suatu proyek pendataan digital direncanakan selesai dalam 24 hari oleh 15 orang petugas. Setelah berjalan 8 hari, pekerjaan terhenti selama 4 hari karena pemeliharaan server. Agar proyek tetap selesai tepat waktu, banyak petugas tambahan yang diperlukan adalah...',
      options: ['3 orang', '4 orang', '5 orang', '6 orang', '8 orang'],
      correctIndex: 2,
      explanation:
        'Total beban kerja = 24 × 15 = 360 orang-hari. Setelah 8 hari dikerjakan (8 × 15 = 120), sisa beban = 240 orang-hari. Sisa hari kerja = 24 − 8 − 4 = 12 hari. Total pekerja dibutuhkan = 240 ÷ 12 = 20 orang. Maka tambahan petugas = 20 − 15 = 5 orang.',
      tip: 'Trik cepat: Tambahan pekerja = (pekerja awal × hari libur) ÷ sisa hari = (15 × 4) ÷ 12 = 5 orang!'
    },
    {
      id: 'tiu-28',
      subtest: 'TIU',
      topic: 'Numerik - Soal Cerita',
      difficulty: 'HOTS',
      question:
        'Jarak Kota A dan Kota B adalah 265 km. Kendaraan X berangkat dari Kota A menuju Kota B pukul 07.00 WIB dengan kecepatan rata-rata 50 km/jam. Kendaraan Y berangkat dari Kota B menuju Kota A pukul 07.30 WIB dengan kecepatan rata-rata 70 km/jam. Pada pukul berapakah keduanya berpapasan?',
      options: [
        '09.00 WIB',
        '09.15 WIB',
        '09.30 WIB',
        '09.45 WIB',
        '10.00 WIB'
      ],
      correctIndex: 2,
      explanation:
        'Dari pukul 07.00 ke 07.30 (0,5 jam), kendaraan X menempuh 50 × 0,5 = 25 km. Sisa jarak pada pukul 07.30 adalah 265 − 25 = 240 km. Waktu berpapasan = Sisa jarak ÷ (V1 + V2) = 240 ÷ (50 + 70) = 240 ÷ 120 = 2 jam setelah 07.30, yaitu pukul 09.30 WIB.',
      tip: 'Samakan dulu waktu berangkatnya dengan mengurangi jarak awal yang sudah ditempuh kendaraan pertama.'
    },
    {
      id: 'tiu-29',
      subtest: 'TIU',
      topic: 'Numerik - Soal Cerita',
      difficulty: 'Sedang',
      question:
        'Nilai rata-rata ujian TIU dari 18 peserta gelombang I adalah 95. Setelah nilai 2 peserta susulan digabungkan, rata-rata keseluruhan naik menjadi 97. Berapakah rata-rata nilai kedua peserta susulan tersebut?',
      options: ['105', '110', '112', '115', '120'],
      correctIndex: 3,
      explanation:
        'Total nilai 18 peserta = 18 × 95 = 1.710. Total nilai 20 peserta = 20 × 97 = 1.940. Selisihnya merupakan jumlah nilai 2 peserta susulan = 1.940 − 1.710 = 230. Rata-rata keduanya = 230 ÷ 2 = 115.',
      tip: 'Trik rata-rata: 2 peserta susulan menaikkan rata-rata 20 orang sebesar +2, artinya mereka menyumbang 95 + (20 × 2)/2 = 95 + 20 = 115.'
    },
    {
      id: 'tiu-30',
      subtest: 'TIU',
      topic: 'Numerik - Soal Cerita',
      difficulty: 'HOTS',
      question:
        'Empat tahun yang lalu, perbandingan umur Rina dan Sinta adalah 2 : 3. Empat tahun yang akan datang, perbandingan umur mereka menjadi 4 : 5. Jumlah umur Rina dan Sinta saat ini adalah...',
      options: ['24 tahun', '26 tahun', '28 tahun', '30 tahun', '32 tahun'],
      correctIndex: 2,
      explanation:
        'Misalkan umur 4 tahun lalu adalah 2x dan 3x. Rentang menuju 4 tahun akan datang adalah 8 tahun, sehingga (2x + 8)/(3x + 8) = 4/5 → 5(2x + 8) = 4(3x + 8) → 10x + 40 = 12x + 32 → 2x = 8 → x = 4. Umur 4 tahun lalu: Rina = 8, Sinta = 12. Umur saat ini: Rina = 12 tahun, Sinta = 16 tahun. Jumlah = 12 + 16 = 28 tahun.',
      tip: 'Perhatikan lonjakan rasio: dari 2:3 ke 4:5 selisih bagian sama-sama +2 bagian dalam 8 tahun → 1 bagian = 4 tahun!'
    },
    {
      id: 'tiu-31',
      subtest: 'TIU',
      topic: 'Figural - Serial Gambar',
      difficulty: 'Sedang',
      question:
        'Perhatikan pola perubahan keempat gambar berikut secara berurutan. Gambar yang paling tepat untuk mengisi posisi kelima (?) adalah...',
      svg: `<div class="figural-sequence">
        ${arrowStep(0, 'tl', false)}
        ${arrowStep(90, 'tr', true)}
        ${arrowStep(180, 'br', false)}
        ${arrowStep(270, 'bl', true)}
        <div class="figural-placeholder">?</div>
      </div>`,
      options: [
        { label: 'Gambar A', svg: arrowStep(0, 'tl', false) },
        { label: 'Gambar B', svg: arrowStep(0, 'tr', false) },
        { label: 'Gambar C', svg: arrowStep(0, 'tl', true) },
        { label: 'Gambar D', svg: arrowStep(90, 'tl', false) },
        { label: 'Gambar E', svg: arrowStep(180, 'bl', false) }
      ],
      correctIndex: 0,
      explanation:
        'Ada tiga aturan yang berjalan serentak: (1) Panah berputar 90° searah jarum jam (Atas → Kanan → Bawah → Kiri → kembali Atas); (2) Titik biru berpindah sudut searah jarum jam (Kiri-Atas → Kanan-Atas → Kanan-Bawah → Kiri-Bawah → kembali Kiri-Atas); (3) Lingkaran pusat bergantian putih dan hitam → langkah ke-5 berwarna putih. Hanya opsi A yang memenuhi ketiganya.',
      tip: 'Pada figural serial, pecah aturan per elemen (arah rotasi, posisi sudut, dan warna isi) satu per satu.'
    },
    {
      id: 'tiu-32',
      subtest: 'TIU',
      topic: 'Figural - Ketidaksamaan',
      difficulty: 'Dasar',
      question:
        'Dari lima gambar berikut, terdapat empat gambar yang memiliki kesamaan pola antara bentuk bangun dan jumlah titik di dalamnya. Manakah gambar yang BERBEDA?',
      options: [
        {
          label: 'Gambar A',
          svg: polygonWithDots(
            '<polygon points="44,14 16,68 72,68" fill="none" stroke="#0f172a" stroke-width="2.5"/>',
            [[44, 34], [36, 54], [52, 54]]
          )
        },
        {
          label: 'Gambar B',
          svg: polygonWithDots(
            '<rect x="18" y="18" width="52" height="52" fill="none" stroke="#0f172a" stroke-width="2.5"/>',
            [[32, 32], [56, 32], [32, 56], [56, 56]]
          )
        },
        {
          label: 'Gambar C',
          svg: polygonWithDots(
            '<polygon points="44,14 72,34 62,68 26,68 16,34" fill="none" stroke="#0f172a" stroke-width="2.5"/>',
            [[34, 38], [54, 38], [34, 54], [54, 54]]
          )
        },
        {
          label: 'Gambar D',
          svg: polygonWithDots(
            '<polygon points="44,12 72,28 72,60 44,76 16,60 16,28" fill="none" stroke="#0f172a" stroke-width="2.5"/>',
            [[34, 32], [54, 32], [30, 44], [58, 44], [34, 56], [54, 56]]
          )
        },
        {
          label: 'Gambar E',
          svg: polygonWithDots(
            '<polygon points="44,12 74,44 44,76 14,44" fill="none" stroke="#0f172a" stroke-width="2.5"/>',
            [[44, 32], [34, 44], [54, 44], [44, 56]]
          )
        }
      ],
      correctIndex: 2,
      explanation:
        'Aturan polanya adalah **jumlah titik di dalam bangun sama dengan jumlah sisi bangun datar tersebut**: A (segitiga, 3 sisi = 3 titik), B (persegi, 4 sisi = 4 titik), D (segienam, 6 sisi = 6 titik), E (belah ketupat, 4 sisi = 4 titik). Sedangkan C adalah segilima (5 sisi) tetapi hanya berisi 4 titik.',
      tip: 'Cek jumlah sisi bangun, jumlah titik, simetri, atau arah sudut saat mengerjakan figural ketidaksamaan.'
    },
    {
      id: 'tiu-33',
      subtest: 'TIU',
      topic: 'Figural - Analogi Gambar',
      difficulty: 'Sedang',
      question:
        'Amati perubahan pada pasangan gambar pertama, lalu terapkan aturan perubahan yang sama pada gambar kedua untuk menemukan gambar pengganti tanda tanya (?).',
      svg: `<div class="figural-analogy">
        ${boxSvg('<rect x="4" y="4" width="80" height="80" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/><rect x="16" y="16" width="56" height="56" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/><polygon points="44,28 58,56 30,56" fill="#0f172a"/>')}
        <span class="figural-arrow">→</span>
        ${boxSvg('<rect x="4" y="4" width="80" height="80" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/><polygon points="44,12 74,70 14,70" fill="#0f172a"/><rect x="33" y="42" width="22" height="22" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>')}
        <span class="figural-sep">::</span>
        ${boxSvg('<rect x="4" y="4" width="80" height="80" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/><circle cx="44" cy="44" r="28" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/><polygon points="44,28 58,44 44,60 30,44" fill="#0f172a"/>')}
        <span class="figural-arrow">→</span>
        <div class="figural-placeholder">?</div>
      </div>`,
      options: [
        {
          label: 'Gambar A',
          svg: boxSvg('<rect x="4" y="4" width="80" height="80" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/><polygon points="44,12 76,44 44,76 12,44" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/><circle cx="44" cy="44" r="13" fill="#0f172a"/>')
        },
        {
          label: 'Gambar B',
          svg: boxSvg('<rect x="4" y="4" width="80" height="80" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/><polygon points="44,12 76,44 44,76 12,44" fill="#0f172a"/><circle cx="44" cy="44" r="13" fill="#ffffff"/>')
        },
        {
          label: 'Gambar C',
          svg: boxSvg('<rect x="4" y="4" width="80" height="80" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/><circle cx="44" cy="44" r="28" fill="#0f172a"/><polygon points="44,28 58,44 44,60 30,44" fill="#ffffff"/>')
        },
        {
          label: 'Gambar D',
          svg: boxSvg('<rect x="4" y="4" width="80" height="80" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/><polygon points="44,12 76,44 44,76 12,44" fill="#0f172a"/><rect x="33" y="33" width="22" height="22" fill="#ffffff"/>')
        },
        {
          label: 'Gambar E',
          svg: boxSvg('<rect x="4" y="4" width="80" height="80" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/><polygon points="44,12 76,44 44,76 12,44" fill="#0f172a"/><circle cx="44" cy="44" r="13" fill="#1d4ed8"/>')
        }
      ],
      correctIndex: 1,
      explanation:
        'Aturan transformasinya adalah **pertukaran posisi luar-dalam beserta warnanya tetap melekat pada masing-masing bentuk**: persegi putih luar & segitiga hitam dalam menjadi segitiga hitam luar & persegi putih dalam. Maka lingkaran putih luar & belah ketupat hitam dalam berubah menjadi belah ketupat hitam luar & lingkaran putih dalam (Gambar B).',
      tip: 'Perhatikan dua hal sekaligus saat bertukar posisi luar-dalam: apakah warnanya ikut menempel pada bentuknya atau ikut posisinya.'
    },
    {
      id: 'tiu-34',
      subtest: 'TIU',
      topic: 'Figural - Serial Gambar',
      difficulty: 'Dasar',
      question:
        'Perhatikan pola penambahan petak ungu pada kisi 3×3 berikut. Gambar kelima (?) yang melanjutkan pola secara konsisten adalah...',
      svg: `<div class="figural-sequence">
        ${grid3x3([0])}
        ${grid3x3([0, 1])}
        ${grid3x3([0, 1, 2])}
        ${grid3x3([0, 1, 2, 5])}
        <div class="figural-placeholder">?</div>
      </div>`,
      options: [
        { label: 'Gambar A', svg: grid3x3([0, 1, 2, 5, 4]) },
        { label: 'Gambar B', svg: grid3x3([0, 1, 2, 5, 8]) },
        { label: 'Gambar C', svg: grid3x3([0, 1, 2, 3, 4]) },
        { label: 'Gambar D', svg: grid3x3([0, 1, 2, 5, 7]) },
        { label: 'Gambar E', svg: grid3x3([0, 3, 6, 7, 8]) }
      ],
      correctIndex: 1,
      explanation:
        'Petak ungu bertambah satu setiap langkah mengikuti tepi luar kisi searah jarum jam: kiri-atas → tengah-atas → kanan-atas → kanan-tengah → kanan-bawah. Jadi pada langkah ke-5, sel sudut kanan-bawah ikut terisi (Gambar B).',
      tip: 'Lacak sel baru yang muncul di tiap langkah untuk melihat lintasan pergerakannya.'
    },
    {
      id: 'tiu-35',
      subtest: 'TIU',
      topic: 'Figural - Pencerminan',
      difficulty: 'HOTS',
      question:
        'Jika bangun berikut dicerminkan terhadap garis cermin vertikal di sebelah kanannya, hasil bayangan cermin yang tepat adalah...',
      svg: `<div class="figural-mirror-wrap">
        ${asymFlagSvg('')}
        <div class="mirror-line" aria-hidden="true"><span>Cermin</span></div>
        <div class="figural-placeholder">?</div>
      </div>`,
      options: [
        { label: 'Gambar A', svg: asymFlagSvg('translate(0, 88) scale(1, -1)') },
        { label: 'Gambar B', svg: asymFlagSvg('rotate(180 44 44)') },
        { label: 'Gambar C', svg: asymFlagSvg('translate(88, 0) scale(-1, 1)') },
        { label: 'Gambar D', svg: asymFlagSvg('rotate(90 44 44)') },
        { label: 'Gambar E', svg: asymFlagSvg('') }
      ],
      correctIndex: 2,
      explanation:
        'Pencerminan terhadap cermin vertikal membalik posisi **kiri ↔ kanan**, sedangkan **atas dan bawah tetap**. Tiang hitam yang semula di kiri berpindah ke kanan, bendera biru dan balok ungu mengarah ke kiri, serta lingkaran hitam di kanan bawah berpindah ke kiri bawah (Gambar C).',
      tip: 'Cermin vertikal (kiri/kanan): kiri-kanan tertukar, atas-bawah tetap. Cermin horizontal (atas/bawah): atas-bawah tertukar, kiri-kanan tetap.'
    }
  ];
})();
