// --- 1. DATA LAYER (Konten Global) ---

window.CHAPTERS = [
  { id: '1.1', title: 'Pengenalan Sains', number: '1.1', locked: true },
  { id: '1.2', title: 'Makmal Sains dan Langkah Keselamatan', number: '1.2', locked: false }, // Satu-satunya yang aktif
  { id: '1.3', title: 'Kuantiti Fizik & Unit', number: '1.3', locked: true },
  { id: '1.4', title: 'Alat Pengukur', number: '1.4', locked: true },
  { id: '1.5', title: 'Ketumpatan', number: '1.5', locked: true },
  { id: '1.6', title: 'Langkah Penyiasatan', number: '1.6', locked: true },
  { id: '1.7', title: 'Sikap Saintifik', number: '1.7', locked: true },
];

window.LEVEL_1_CHAPTERS = [
  { id: '1.0', title: 'Bab 1: Pengenalan kepada Penyiasatan Saintifik', active: true },
  { id: '2.0', title: 'Bab 2: Sel Sebagai Unit Asas Hidupan', active: false },
  { id: '3.0', title: 'Bab 3: Koordinasi dan Gerak Balas', active: false }
];

window.LEVEL_2_SUBCHAPTERS = [
  { id: '1.1', parentId: '1.0', title: 'Sains adalah Sebahagian daripada Kehidupan Harian' },
  { id: '1.2', parentId: '1.0', title: 'Makmal Sains Anda' },
  { id: '1.3', parentId: '1.0', title: 'Kuantiti Fizik dan Unitnya' },
  { id: '1.4', parentId: '1.0', title: 'Penggunaan Alat Pengukur' },
  { id: '1.5', parentId: '1.0', title: 'Ketumpatan' },
  { id: '1.6', parentId: '1.0', title: 'Langkah dalam Penyiasatan Saintifik' },
  { id: '1.7', parentId: '1.0', title: 'Sikap Saintifik dan Nilai Murni' }
];

window.LEVEL_3_TOPICS = [
  {
    id: '1.2.1',
    parentId: '1.2',
    number: '1.2.1',
    title: 'Peraturan Makmal',
    desc: 'Kenal Pasti Peraturan Keselamatan di Makmal Sains',
    transcript: "Makmal sains ialah tempat murid menjalankan eksperimen dan penyiasatan saintifik. Oleh itu, setiap murid perlu mematuhi peraturan dan langkah keselamatan bagi mengelakkan kemalangan serta memastikan aktiviti makmal dijalankan dengan selamat dan teratur.",
    contentPages: [
      {
        type: 'video',
        title: 'Pengenalan Peraturan Keselamatan',
        content: 'Video pengenalan tentang peraturan asas makmal.',
        videoSrc: './src/video/video2.mp4',
        description: 'Penerangan awal tentang kepentingan keselamatan dan tanggungjawab murid di dalam makmal sains.'
      },
      {
        type: 'interactive',
        title: 'Situasi Keselamatan di Makmal',
        component: 'InteractiveImage121',
        content: 'Kenal pasti situasi bahaya dalam gambar ini.',
        audioSrc: './src/audio/audio1.wav',
        description: 'Aktiviti interaktif untuk mengenal pasti situasi selamat dan tidak selamat di dalam makmal sains.'
      },
    ]
  },
  {
    id: '1.2.2',
    parentId: '1.2',
    number: '1.2.2',
    title: 'Peralatan Keselamatan',
    desc: 'Menyenaraikan peralatan keselamatan di dalam makmal sains',
    transcript: "Makmal sains dilengkapi dengan pelbagai peralatan keselamatan untuk melindungi murid semasa menjalankan eksperimen. Peralatan ini disediakan sebagai langkah pencegahan bagi mengurangkan risiko dan memastikan persekitaran makmal sentiasa selamat.",
    contentPages: [
      {
        type: 'video',
        title: 'Peralatan Keselamatan di Makmal Sains',
        content: 'Video tentang PPE (Personal Protective Equipment).',
        videoSrc: './src/video/video3.mp4',
        description: 'Pengenalan kepada peralatan keselamatan dan kepentingannya dalam melindungi murid sebelum dan semasa aktiviti makmal.'
      },
      {
        type: 'iframe',
        title: 'Peralatan Keselamatan di dalam Makmal Sains',
        iframeSrc: './articulate-content/Content-1.2.2/index.html',
        audioSrc: './src/audio/audio2.wav',
        description: 'Makmal sains dilengkapi dengan peralatan keselamatan bagi memastikan aktiviti dijalankan dengan selamat.',
        // instruction: 'Klik pada butang untuk meneroka peralatan keselamatan'
      }
    ]
  },
  {
    id: '1.2.3',
    parentId: '1.2',
    number: '1.2.3',
    title: 'Fungsi Radas',
    desc: 'Mengenal pasti dan menyatakan fungsi radas',
    transcript: "Radas makmal ialah alat yang digunakan untuk membantu menjalankan eksperimen sains. Setiap radas mempunyai bentuk dan fungsi yang tersendiri, bergantung kepada tujuan penggunaannya semasa eksperimen dijalankan.",
    contentPages: [
      {
        type: 'video',
        title: 'Pengenalan Radas Makmal',
        content: 'Video pengenalan radas kaca dan radas pemanas.',
        videoSrc: './src/video/video4.mp4',
        description: 'Pemerhatian terhadap pelbagai radas makmal serta fungsi asas setiap radas dalam eksperimen sains.'
      },
      {
        type: 'iframe',
        title: 'Radas Makmal dan Fungsinya',
        iframeSrc: './articulate-content/Content-1.2.3/index.html',
        audioSrc: './src/audio/audio3.wav',
        description: 'Pengenalan kepada radas makmal serta fungsi asas setiap radas dalam eksperimen sains.',
        // instruction: 'Gerakkan slider untuk melihat fungsi radas'
      }
    ]
  },
  {
    id: '1.2.4',
    parentId: '1.2',
    number: '1.2.4',
    title: 'Lukisan Saintifik',
    desc: 'Melukis, melabel serta menamakan radas dan rajah saintifiknya',
    transcript: "Simbol amaran bahaya digunakan di dalam makmal sains untuk memberi maklumat tentang risiko yang mungkin wujud. Simbol ini membantu murid mengenal pasti jenis bahaya sesuatu bahan atau situasi sebelum sebarang tindakan dilakukan.",
    contentPages: [
      {
        type: 'video',
        title: 'Simbol Amaran Bahaya',
        content: 'Cara melukis radas dengan betul (2D).',
        videoSrc: './src/video/video5.mp4',
        description: 'Pemerhatian terhadap simbol amaran yang terdapat pada bahan dan radas bagi membantu murid memahami risiko dan bertindak dengan lebih selamat di dalam makmal.'
      },
      {
        type: 'iframe',
        title: 'Lukisan Saintifik Radas',
        iframeSrc: './articulate-content/Content-1.2.4/index.html',
        audioSrc: './src/audio/audio4.wav',
        description: 'Latihan interaktif untuk memantapkan kemahiran melukis dan melabel radas saintifik.',
        // instruction: 'Ikuti langkah melukis radas pada skrin'
      }
    ]
  },
  {
    id: '1.2.5',
    parentId: '1.2',
    number: '1.2.5',
    title: 'Simbol Amaran',
    desc: 'Mengenal pasti simbol amaran bahaya di dalam makmal sains dan contohnya',
    transcript: "Di dalam makmal sains, simbol digunakan untuk memberi amaran tentang bahaya.",
    contentPages: [
      {
        type: 'video',
        title: 'Simbol Bahaya',
        content: 'Kenali simbol bahan beracun, mudah terbakar, dll.',
        videoSrc: './src/video/video6.mp4',
        description: 'Pengenalan kepada simbol-simbol amaran bahaya pada bahan kimia dan langkah berjaga-jaga.'
      },
      {
        type: 'iframe',
        title: 'Simbol Amaran Bahaya',
        iframeSrc: './articulate-content/Content-1.2.5/index.html',
        audioSrc: './src/audio/audio5.wav',
        description: 'Uji pengetahuan anda mengenai maksud simbol amaran bahaya dan contoh bahan yang berkaitan.',
        // instruction: 'Klik pada simbol untuk mengetahui maklumat lanjut'
      }
    ]
  }
];

window.OBJECTIVES_LIST = [
  "Mengenal pasti dan menyatakan fungsi radas yang digunakan di dalam makmal sains.",
  "Mengenal pasti simbol amaran bahaya serta contoh bahan berbahaya di dalam makmal.",
  "Melukis dan melabel radas yang biasa digunakan di dalam makmal serta mengelaskan radas berdasarkan kegunaannya.",
  "Menjustifikasikan peraturan dan langkah keselamatan di dalam makmal sains."
];

window.ACTIVITY_DATA = [
  {
    id: 1,
    question: "Seorang murid menjalankan eksperimen untuk mengukur isipadu cecair.",
    correct: true,
    feedback: "Betul. Makmal sains digunakan untuk menjalankan eksperimen."
  },
  {
    id: 2,
    question: "Seorang murid makan dan minum semasa berada di makmal sains.",
    correct: false,
    feedback: "Tidak. Makan dan minum tidak dibenarkan di dalam makmal sains."
  }
];

window.QUIZ_QUESTIONS = [
  {
    id: 1,
    question: "Antara berikut, yang manakah merupakan tindakan TIDAK selamat di dalam makmal sains?<br><br><span style='font-size: 0.9em;'>i. Memakai cermin mata keselamatan<br>ii. Berlari di dalam makmal<br>iii. Mengikut arahan guru</span>",
    options: [
      "i sahaja",
      "ii sahaja",
      "i dan iii",
      "ii dan iii"
    ],
    correctIndex: 1,
    explanation: "Berlari di dalam makmal boleh menyebabkan kemalangan dan kecederaan."
  },
  {
    id: 2,
    question: "Mengapakah peraturan keselamatan makmal perlu dipatuhi?",
    options: [
      " Supaya eksperimen siap dengan cepat",
      "Untuk mengelakkan hukuman",
      "Untuk mencegah kemalangan dan kecederaan",
      "Untuk menarik perhatian guru"
    ],
    correctIndex: 2
  },
  {
    id: 3,
    question: "Yang manakah merupakan peralatan perlindungan diri?<br><br><span style='font-size: 0.9em;'>i.Cermin mata keselamatan<br>ii.Kot makmal<br>iii. Termometer </span>",
    options: [
      " i dan ii sahaja",
      "ii dan iii sahaja",
      "i dan iii sahaja",
      "i, ii dan iii"
    ],
    correctIndex: 0
  },
  {
    id: 4,
    question: "Apakah peralatan yang digunakan untuk membilas mata jika terkena bahan kimia?",
    options: [
      "Alat pemadam api",
      "Peti pertolongan cemas",
      "Stesen basuhan mata",
      "Kebuk wasap"
    ],
    correctIndex: 2
  },
  {
    id: 5,
    question: "Apakah fungsi silinder penyukat?",
    options: [
      "Mengukur jisim",
      "Mengukur suhu",
      "Mengukur isipadu cecair",
      "Memanaskan bahan"
    ],
    correctIndex: 2
  },
  {
    id: 6,
    type: 'matching',
    question: "Pilih fungsi yang betul bagi setiap radas makmal berikut.",
    rows: [
      "Silinder penyukat",
      "Penunu Bunsen",
      "Bikar"
    ],
    columns: [
      "Mengukur isipadu cecair",
      "Memanaskan bahan",
      "Menyimpan bahan"
    ],
    correctMapping: {
      0: 0, // Silinder -> Mengukur
      1: 1, // Bunsen -> Memanaskan
      2: 2  // Bikar -> Menyimpan
    }
  },
  {
    id: 7,
    question: "Yang manakah merupakan ciri lukisan saintifik yang betul?",
    options: [
      "Lukisan berbayang",
      "Garisan label melengkung",
      "Garisan jelas dan berterusan",
      "Lukisan berbentuk 3D"
    ],
    correctIndex: 2
  },
  {
    id: 8,
    question: "Pernyataan manakah yang BETUL tentang pelabelan rajah saintifik?<br><br><span style='font-size: 0.9em;'>i.Garis label mestilah lurus<br>ii. Garis label tidak boleh bersilang<br> iii.Label ditulis dengan kemas </span>",
    options: [
      "i dan iii sahaja",
      "ii dan iii sahaja",
      " i dan ii sahaja",
      "i, ii dan iii"
    ],
    correctIndex: 3
  },
  {
    id: 9,
    question: "Simbol manakah menunjukkan bahan mudah terbakar?",
    options: [
      "Simbol tengkorak",
      "Simbol api",
      "Simbol radioaktif",
      "Simbol biohazard"
    ],
    correctIndex: 1
  },
  {
    id: 10,
    question: "Antara berikut, yang manakah merupakan simbol amaran bahaya di dalam makmal?<br><br><span style='font-size: 0.9em;'>i.Bahan bertoksik<br> ii.Bahan radioaktif<br> iii.Bahan kitar semula </span>",
    options: [
      "i dan ii sahaja",
      "ii dan iii sahaja",
      "i dan iii sahaja",
      "i, ii dan iii"
    ],
    correctIndex: 0
  }
];
