export const services = [
  {
    slug: 'rawatan-umum',
    name: 'Rawatan Umum & Kronik',
    emoji: '🩺',
    shortDesc: 'Rawatan komprehensif penyakit biasa serta pemantauan teliti penyakit kronik.',
    category: 'Rawatan Umum',
    categoryColor: 'from-primary-700 to-primary-500',
    hero: 'bg-gradient-to-br from-[#0F4C81] to-[#0c3d69]',
    for: 'Semua peringkat umur',
    price: 'Dari RM 35',
    duration: '15 – 30 minit',
    description: `Rawatan Umum & Pencegahan di Klinik Medic Prime Seksyen 15 Shah Alam diuruskan oleh pengamal perubatan berpengalaman. Kami membekalkan penilaian teliti simptom kesihatan harian serta pengurusan berkualiti tinggi penyakit kronik untuk memastikan kesejahteraan berpanjangan anda.`,
    conditions: [
      'Konsultasi Perubatan Umum (General Consultation)',
      'Perubatan Keluarga (Family Medicine)',
      'Pemantauan Diabetes & Gula Darah',
      'Pengurusan Hipertensi (Tekanan Darah Tinggi)',
      'Kawalan Kolesterol & Gout',
      'Rawatan Nebulizer Batuk & Lelah',
      'Konsultasi Penyakit Kulit & Dermatologi Asas'
    ],
    benefits: [
      'Diagnosis klinikal teliti & sistematik',
      'Ubat-ubatan berkualiti berdaftar KKM',
      'Penyediaan kad rekod susulan berkala',
      'Kaunseling gaya hidup dan pemakanan sihat',
      'Rujukan pakar hospital jika kritikal'
    ],
    steps: [
      { title: 'Daftar Kesihatan', desc: 'Pendaftaran pesakit di kaunter utama' },
      { title: 'Pemeriksaan Tanda Vital', desc: 'Timbang berat, tekanan darah & nadi oleh jururawat' },
      { title: 'Konsultasi Doktor', desc: 'Rundingan dwi-hala bersama doktor perubatan' },
      { title: 'Farmasi & Kaunter', desc: 'Pengambilan ubat terpilih beserta taklimat dos' }
    ]
  },
  {
    slug: 'saringan-pekerjaan',
    name: 'Saringan & Kesihatan Pekerjaan',
    emoji: '🏢',
    shortDesc: 'Laporan perubatan korporat, pendaftaran rasmi FOMEMA, dan kesihatan industri.',
    category: 'Kesihatan Pekerjaan',
    categoryColor: 'from-primary-900 to-secondary-500',
    hero: 'bg-gradient-to-br from-[#0F4C81] to-[#00A6A6]',
    for: 'Pekerja industri, syarikat, ekspatriat & majikan',
    price: 'Hubungi Sebut Harga',
    duration: '30 – 60 minit',
    description: `Sebagai pembekal Kesihatan Pekerjaan bertauliah di Shah Alam, Klinik Medic Prime menyediakan saringan perubatan komprehensif untuk menyokong pematuhan majikan serta memelihara produktiviti warga kerja.`,
    conditions: [
      'Pendaftaran & Saringan Rasmi FOMEMA (Foreign Workers)',
      'Pemeriksaan Perubatan Sebelum Bekerja (Pre-Employment)',
      'Saringan Kesihatan Korporat Berkumpulan',
      'Employment Medical Examination & Report',
      'Foreign Worker Annual Medical Check-Up',
      'Saringan Kesihatan Kemasukan Universiti / Kolej',
      'Laporan Doktor Berdaftar (MMC)'
    ],
    benefits: [
      'Bertauliah menjalankan saringan FOMEMA secara sah',
      'Keputusan saringan dan laporan pantas & dipercayai',
      'Pakej korporat khas untuk pendaftaran berkumpulan',
      'Analisis lengkap in-house',
      'Urusetia mesra & sistem pendaftaran sistematik'
    ],
    steps: [
      { title: 'Daftar Syarikat/Individu', desc: 'Pengesahan dokumen ID, borang skim, atau nombor FOMEMA' },
      { title: 'Saringan Makmal', desc: 'Ujian urin, penentuan jenis darah, atau ujian kehamilan jika berkaitan' },
      { title: 'Saringan Fizikal', desc: 'Pemeriksaan fizikal organ, pendengaran, penglihatan & keadaan tubuh' },
      { title: 'Pengesahan Keputusan', desc: 'Laporan ditandatangani oleh Doktor Bertauliah (MMC)' }
    ]
  },
  {
    slug: 'diagnostik',
    name: 'Diagnostik & X-Ray / ECG',
    emoji: '⚡',
    shortDesc: 'Kemudahan diagnostik in-house bagi pengimejan X-Ray dan saringan jantung ECG.',
    category: 'Diagnostik',
    categoryColor: 'from-secondary-600 to-primary-600',
    hero: 'bg-gradient-to-br from-[#00A6A6] to-[#0F4C81]',
    for: 'Semua pesakit yang memerlukan pengimejan & saringan jantung',
    price: 'Dari RM 45',
    duration: '15 – 30 minit',
    description: `Dengan peralatan diagnostik moden di dalam klinik, kami memastikan pengimejan X-Ray dada untuk saringan pekerjaan atau FOMEMA, serta ECG jantung dapat dilakukan dengan segera tanpa perlu merujuk ke luar.`,
    conditions: [
      'Ujian Kardiologi ECG (Saringan Jantung)',
      'Pengimejan Unsur X-Ray Dada (Chest X-Ray)',
      'Saringan X-Ray FOMEMA Syarat Sah KKM',
      'Pemeriksaan Imbasan Ultrasound Kandungan',
      'Saringan Keadaan Abdomen & Organ Dalaman',
      'Analisis Keputusan Pengimejan Segera'
    ],
    benefits: [
      'Kelengkapan bilik sinar X-Ray bertauliah & selamat',
      'Mesin ECG berketepatan tinggi untuk mengesan ritma jantung',
      'Keputusan & cetakan saringan dikeluarkan segera',
      'Laporan ditafsirkan langsung oleh doktor bertauliah',
      'Tiada rujukan di luar — semua selesai di bawah satu bumbung'
    ],
    steps: [
      { title: 'Rujukan Diagnostik', desc: 'Doktor mengesahkan keperluan jenis saringan (ECG/X-Ray)' },
      { title: 'Penyediaan Pesakit', desc: 'Penukaran pakaian khas di bilik diagnostik' },
      { title: 'Prosedur Saringan', desc: 'Imbasan sinar atau pemasangan sensor ECG (tidak menyakitkan)' },
      { title: 'Ulasan Doktor', desc: 'Tafsiran laporan diagnostik lisan & bertulis serta merta' }
    ]
  },
  {
    slug: 'vaksinasi',
    name: 'Suntikan Vaksinasi & Pencegahan',
    emoji: '💉',
    shortDesc: 'Vaksinasi Typhoid untuk pengendali makanan, Tetanus, dan Influenza.',
    category: 'Pencegahan',
    categoryColor: 'from-emerald-500 to-secondary-500',
    hero: 'bg-gradient-to-br from-emerald-600 to-[#00A6A6]',
    for: 'Pengendali makanan, pelancong, ibu bapa & pekerja korporat',
    price: 'Dari RM 50',
    duration: '10 – 20 minit',
    description: `Pencegahan penyakit melalui suntikan imunisasi bertauliah. Kami membekalkan suntikan Typhoid wajib bagi pekerja kedai makan, suntikan anti-Tetanus kes kecederaan, dan Influenza tahunan.`,
    conditions: [
      'Suntikan Vaksin Typhoid (Wajib Pengendali Makanan)',
      'Vaksinasi Influenza (Selsema Bermusim)',
      'Suntikan Tetanus (Kancing Gigi)',
      'Imunisasi Am & Vaksinasi Pekerja Industri',
      'Penyediaan Kad Suntikan Rasmi'
    ],
    benefits: [
      'Vaksin disimpan dalam peti peti sejuk kawalan suhu ketat',
      'Pengeluaran kad pengendali makanan yang diiktiraf Majlis Perbandaran',
      'Standard kebersihan prosedur suntikan yang selamat',
      'Kesan sampingan minima dengan teknik profesional',
      'Pakej korporat suntikan beramai-ramai di premis'
    ],
    steps: [
      { title: 'Saringan Alergi', desc: 'Doktor memeriksa sejarah kesihatan dan alahan suntikan' },
      { title: 'Rundingan Jenis Vaksin', desc: 'Sesuaikan pilihan vaksin mengikut keperluan pekerjaan/gaya hidup' },
      { title: 'Aplikasi Suntikan', desc: 'Prosedur suntikan pantas menggunakan jarum mikro' },
      { title: 'Pemantauan Rehat', desc: 'Rehat 10 minit di ruang menunggu untuk memastikan tiada anomali' }
    ]
  },
  {
    slug: 'kesihatan-keluarga',
    name: 'Keluarga & Kesihatan Ibu / Anak',
    emoji: '🤱',
    shortDesc: 'Penjagaan kesihatan kanak-kanak, antenatal care untuk ibu mengandung, dan scan ultrasound.',
    category: 'Keluarga',
    categoryColor: 'from-[#0F4C81] to-emerald-500',
    hero: 'bg-gradient-to-br from-[#0F4C81] to-emerald-600',
    for: 'Ibu hamil, bayi, kanak-kanak & wanita',
    price: 'Dari RM 70',
    duration: '20 – 40 minit',
    description: `Klinik Medic Prime mengekalkan persekitaran yang selesa serta bilik penyusuan yang bersih bagi memudahkan lawatan kesihatan keluarga. Kami menyediakan jagaan antenatal rutin dan rawatan pesakit luar kanak-kanak.`,
    conditions: [
      'Antenatal Care (Rundingan Pra-Natal Ibu Mengandung)',
      'Kesihatan Paediatrik (Rawatan Bayi & Kanak-kanak)',
      'Imbasan Ultrasound Kehamilan',
      'Prosedur Berkhatan / Sunat (Circumcision)',
      'Pemantauan Tumbesaran Kanak-kanak',
      'Khidmat Perancang Keluarga'
    ],
    benefits: [
      'Persekitaran mesra keluarga & bilik penyusuan yang selesa',
      'Doktor berpengalaman yang prihatin & lemah lembut dengan kanak-kanak',
      'Ultrasound beresolusi tinggi dengan penerangan terperinci janin',
      'Prosedur steril dan pematuhan kawalan jangkitan tinggi',
      'Khidmat perancang yang komprehensif'
    ],
    steps: [
      { title: 'Ukur Vital Asas', desc: 'Timbang berat janin/ibu, saringan kuantitatif urin jika perlu' },
      { title: 'Pemeriksaan Klinikal', desc: 'Pemeriksaan fizikal abdomen atau saringan sistemik menyeluruh' },
      { title: 'Imbasan Pengimejan', desc: 'Proses scan perkembangan janin di bilik imbasan khas' },
      { title: 'Bimbingan Suplemen', desc: 'Takat kuantiti vitamin, asid folik, atau zat besi mengikut dos tepat' }
    ]
  },
  {
    slug: 'prosedur-khas',
    name: 'Prosedur Khas & Pemeriksaan',
    emoji: '🩹',
    shortDesc: 'Pemeriksaan Kesihatan PSV, GDL, Methadone, dan tatacara minor.',
    category: 'Prosedur Khas',
    categoryColor: 'from-slate-700 to-primary-800',
    hero: 'bg-gradient-to-br from-slate-800 to-[#0F4C81]',
    for: 'Pemandu komersial, pesakit rawatan terapi & prosedur luar',
    price: 'Dari RM 40',
    duration: '20 – 40 minit',
    description: `Kami menyediakan perkhidmatan pemeriksaan berlesen bagi pemandu pengangkutan awam atau barangan (GDL / PSV), rawatan khusus terapi gantian, serta pembedahan kecil rawatan luka ringan dengan kemudahan yang steril.`,
    conditions: [
      'Pemeriksaan Perubatan GDL (Goods Driving License)',
      'Pemeriksaan Perubatan PSV (Public Service Vehicle)',
      'Rawatan Terapi Gantian Methadone (Berdaftar)',
      'Pembedahan Minor (Suturing / Jahitan Luka Ringan)',
      'Cuci Luka, Saliran Absces & Balutan Luka Kecemasan',
      'Ujian Air Kencing Kehamilan & Dadah'
    ],
    benefits: [
      'Pemeriksaan borang lesen GDL/PSV yang cekap & sah mengikut undang-undang JPJ',
      'Klinik berlesen membekalkan rawatan terapi Methadone secara sah',
      'Bilik prosedur steril bagi meminimakan jangkitan silang',
      'Doktor berpengalaman luas dalam prosedur surgeri minor',
      'Bekalan ubat bius tempatan yang selamat'
    ],
    steps: [
      { title: 'Garis Panduan Borang', desc: 'Penyerahan borang rasmi JPJ kepunyaan pemandu atau pendaftaran kad rawatan' },
      { title: 'Ujian Tapisan Fizikal', desc: 'Ujian penglihatan warna (Ishihara), ketajaman mata & saringan tekanan darah' },
      { title: 'Laluan Prosedur', desc: 'Tatacara mencuci, menjahit, atau rawatan ubat dilakukan' },
      { title: 'Pengesahan Lesen', desc: 'Menandatangani borang jaminan kesihatan pemandu oleh doktor bertauliah' }
    ]
  }
]
