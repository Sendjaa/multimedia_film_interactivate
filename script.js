/*
  SEKALI LAGI: mesin alur film interaktif.
  Data scene, decision, dan ending diambil dari NASKAH.docx.
  Pemetaan tombol mengikuti tabel akhir naskah:
  D1 A ke Ending 1, D1 B ke Ending 2, D2 A ke Ending 3, D2 B ke Ending 4,
  D2 C ke Ending 5, D3 A ke Ending 6, D3 B ke Ending 7,
  D4 A ke Ending 8, D4 B ke Ending 9.

  CARA MENAMBAH VIDEO: file hasil edit video cukup diletakkan di folder
  videos/ dengan nama file yang tertera pada tiap scene di bawah ini.
  Tidak perlu mengubah kode. Lihat videos/README.md.
*/
"use strict";

const VIDEO_BASE = "videos/";
const STORAGE_KEY = "sekali-lagi-ending-ditonton";

const SCENES = {
  scene01: {
    babak: "Babak 1 · Awal Mula", judul: "Scene 01 · Opening", lokasi: "Kampus",
    karakter: ["Arga", "Narator"], file: "scene-01-opening.mp4", next: { type: "decision", id: "D1" },
    teks: [
      "Narator: Setiap orang memiliki cerita tentang perjalanan hidupnya. Begitu juga dengan Arga, seorang mahasiswa yang menjalani kehidupan perkuliahan seperti kebanyakan mahasiswa lainnya.",
      "Narator: Awalnya, hidup Arga berjalan dengan baik. Ia memiliki sahabat yang selalu mendukungnya, kehidupan kampus yang menyenangkan, dan keluarga yang selalu memperhatikannya.",
      "Narator: Namun, terkadang sebuah keputusan kecil dapat membawa seseorang menuju jalan yang tidak pernah dibayangkan sebelumnya."
    ]
  },
  scene02: {
    babak: "Babak 1 · Awal Mula", judul: "Scene 02 · Kehidupan Kampus", lokasi: "Kantin kampus",
    karakter: ["Arga", "Rafi"], file: "scene-02-kehidupan-kampus.mp4", next: { type: "scene", id: "scene03" },
    teks: [
      "Rafi: Ga, tugas kita yang bagian pembahasan udah lo kerjain belum?",
      "Arga: Udah sebagian. Nanti malam gue lanjutin.",
      "Rafi: Jangan sampai mepet deadline lagi, ya. Gue nggak mau begadang gara-gara lo."
    ]
  },
  scene03: {
    babak: "Babak 1 · Awal Mula", judul: "Scene 03 · Ajakan Dimas", lokasi: "Kantin kampus",
    karakter: ["Arga", "Rafi", "Dimas"], file: "scene-03-ajakan-dimas.mp4", next: { type: "decision", id: "D1" },
    teks: [
      "Dimas menunjukkan layar ponselnya: Gue kemarin cuma modal sedikit, malah balik berkali-kali lipat.",
      "Rafi: Jangan percaya begitu aja, Ga. Yang dipamerin biasanya menangnya doang.",
      "Dimas: Ah, lo mah terlalu serius. Namanya juga usaha. Kalau nggak dicoba, mana tahu?",
      "Arga: Terus gimana cara mainnya? Kamera menyorot wajah Arga yang mulai penasaran."
    ]
  },
  scene04a: {
    babak: "Babak 2 · Decision 1", judul: "Scene 04A · Mencoba Judi Online", lokasi: "Kantin kampus",
    karakter: ["Arga", "Dimas"], file: "scene-04a-mencoba-judi-online.mp4", next: { type: "ending", id: 1 },
    teks: [
      "Dimas: Nah, gini dong. Gue bantu lo mulai.",
      "Arga mendapatkan kemenangan kecil: Eh, menang gue!",
      "Dimas: Makanya. Kalau udah ngerti, bisa jadi tambahan uang jajan.",
      "Monolog Arga: Kalau begini terus, mungkin gue bisa dapat uang lebih banyak."
    ]
  },
  ending01: {
    babak: "Babak 2 · Decision 1", judul: "Ending 1 · Awal Kehancuran", lokasi: "Kamar kos",
    karakter: ["Arga"], file: "ending-01-awal-kehancuran.mp4", ending: 1,
    teks: [
      "Arga: Awalnya cuma iseng. Tapi ternyata gue bisa menang.",
      "Arga melihat saldo rekeningnya: Loh, kok uang gue tinggal segini?",
      "Narator: Arga mengira kemenangan kecil adalah awal dari keberuntungan. Namun, tanpa disadari, keputusan tersebut menjadi awal dari kebiasaan yang perlahan menguasai hidupnya."
    ]
  },
  scene04b: {
    babak: "Babak 2 · Decision 1", judul: "Scene 04B · Menolak Ajakan", lokasi: "Kantin kampus",
    karakter: ["Arga", "Rafi", "Dimas"], file: "scene-04b-menolak-ajakan.mp4", next: { type: "ending", id: 2 },
    teks: [
      "Arga: Kayaknya gue nggak tertarik. Gue masih mau fokus kuliah.",
      "Dimas: Yah, lo mah terlalu takut. Padahal siapa tahu bisa dapat uang tambahan.",
      "Rafi: Nah, itu. Mending fokus sama tugas kita."
    ]
  },
  ending02: {
    babak: "Babak 2 · Decision 1", judul: "Ending 2 · Pilihan yang Tepat", lokasi: "Kampus dan kamar kos",
    karakter: ["Arga", "Rafi"], file: "ending-02-pilihan-yang-tepat.mp4", ending: 2,
    teks: [
      "Arga: Gue pikir-pikir, lebih baik gue gunakan waktu buat hal yang jelas hasilnya.",
      "Arga: Gue masih punya banyak hal yang harus gue kejar. Kuliah gue, keluarga gue, dan masa depan gue.",
      "Narator: Terkadang, keputusan terbaik bukanlah mencoba sesuatu yang terlihat menguntungkan, melainkan berani menolak sesuatu yang berpotensi merugikan."
    ]
  },
  scene05: {
    babak: "Babak 3 · Decision 2", judul: "Scene 05 · Uang dan Rasa Penasaran", lokasi: "Kamar kos",
    karakter: ["Arga"], file: "scene-05-uang-dan-rasa-penasaran.mp4", next: { type: "decision", id: "D2" },
    teks: [
      "Monolog Arga: Awalnya gue cuma iseng. Tapi waktu itu gue sempat menang.",
      "Arga: Kalau sekali lagi mungkin bisa dapat lebih banyak. Tapi kalau kalah, uang gue bisa habis juga.",
      "Narator: Arga mulai menyadari bahwa kebiasaannya dapat membawa kerugian. Namun, ia belum tahu keputusan apa yang harus diambil."
    ]
  },
  scene06a: {
    babak: "Babak 3 · Decision 2", judul: "Scene 06A · Mengejar Kekalahan", lokasi: "Kamar kos",
    karakter: ["Arga"], file: "scene-06a-mengejar-kekalahan.mp4", next: { type: "ending", id: 3 },
    teks: [
      "Arga: Dua ratus ribu aja. Kalau menang, lumayan buat tambahan uang.",
      "Arga: Loh, kok kalah? Sekali lagi. Gue harus balikin uang yang tadi.",
      "Arga: Serius? Habis lagi?"
    ]
  },
  ending03: {
    babak: "Babak 3 · Decision 2", judul: "Ending 3 · Terjebak Kekalahan", lokasi: "Kamar kos",
    karakter: ["Arga", "Rafi"], file: "ending-03-terjebak-kekalahan.mp4", ending: 3,
    teks: [
      "Arga: Gue udah kehilangan banyak uang. Tapi kalau berhenti sekarang, semuanya bakal sia-sia.",
      "Pesan Rafi: Ga, tugas kelompok kita gimana? Udah selesai belum? Arga membaca pesan itu, tetapi tidak membalas.",
      "Narator: Alih-alih berhenti, Arga justru semakin terjebak dalam keinginan mengejar kekalahan."
    ]
  },
  scene06b: {
    babak: "Babak 3 · Decision 2", judul: "Scene 06B · Mencoba Berhenti", lokasi: "Kamar kos",
    karakter: ["Arga"], file: "scene-06b-mencoba-berhenti.mp4", next: { type: "ending", id: 4 },
    teks: [
      "Arga menghapus aplikasi judi online: Udah. Gue harus berhenti.",
      "Arga membuka laptop untuk mengerjakan tugas, lalu kembali melihat ponselnya.",
      "Arga: Kenapa masih kepikiran, ya? Ia menarik napas dan mencoba kembali fokus."
    ]
  },
  ending04: {
    babak: "Babak 3 · Decision 2", judul: "Ending 4 · Berusaha Lepas", lokasi: "Kamar kos dan kampus",
    karakter: ["Arga", "Rafi"], file: "ending-04-berusaha-lepas.mp4", ending: 4,
    teks: [
      "Arga: Gue kemarin mutusin buat hapus aplikasi itu. Tapi jujur, masih ada keinginan buat buka lagi.",
      "Rafi: Namanya juga proses. Yang penting lo jangan balik lagi ke kebiasaan itu.",
      "Narator: Berhenti dari kebiasaan buruk tidak selalu mudah. Namun, keberanian untuk memulai adalah langkah pertama menuju perubahan."
    ]
  },
  scene06c: {
    babak: "Babak 3 · Decision 2", judul: "Scene 06C · Mencari Bantuan", lokasi: "Kampus",
    karakter: ["Arga", "Rafi"], file: "scene-06c-mencari-bantuan.mp4", next: { type: "ending", id: 5 },
    teks: [
      "Arga: Raf, gue mau cerita sesuatu. Gue sempat main judi online. Awalnya cuma coba-coba, tapi sekarang gue mulai kepikiran terus.",
      "Arga: Iya. Awalnya gue menang, tapi belakangan gue malah kehilangan uang.",
      "Rafi: Ga, justru itu yang bahaya. Lo nggak bisa terus berharap menang buat nutupin kekalahan."
    ]
  },
  ending05: {
    babak: "Babak 3 · Decision 2", judul: "Ending 5 · Sahabat yang Peduli", lokasi: "Perpustakaan kampus",
    karakter: ["Arga", "Rafi"], file: "ending-05-sahabat-yang-peduli.mp4", ending: 5,
    teks: [
      "Arga: Gue sadar uang itu nggak bisa langsung balik. Gue harus belajar bertanggung jawab atas kesalahan gue sendiri.",
      "Rafi: Namanya juga teman. Tapi ingat, gue bisa mendukung lo, bukan mengambil keputusan buat lo.",
      "Narator: Kadang, seseorang hanya membutuhkan seseorang yang mau mendengarkan dan membantunya menemukan jalan keluar."
    ]
  },
  scene07: {
    babak: "Babak 4 · Decision 3", judul: "Scene 07 · Titik Terendah", lokasi: "Kamar kos",
    karakter: ["Arga"], file: "scene-07-titik-terendah.mp4", next: { type: "decision", id: "D3" },
    teks: [
      "Arga melihat saldo yang hampir habis: Astaga, tinggal segini? Tugas kuliah juga belum selesai.",
      "Monolog Arga: Kenapa gue terus ngelakuin ini? Awalnya cuma pengen dapat uang tambahan, tapi sekarang semuanya malah berantakan.",
      "Pesan Ayah Arga: Nak, bagaimana kabarmu? Sudah makan? Jangan lupa jaga kesehatan dan kuliahnya."
    ]
  },
  scene08a: {
    babak: "Babak 4 · Decision 3", judul: "Scene 08A · Mengisolasi Diri", lokasi: "Kamar kos",
    karakter: ["Arga"], file: "scene-08a-mengisolasi-diri.mp4", next: { type: "ending", id: 6 },
    teks: [
      "Arga mematikan layar ponselnya: Gue belum siap cerita ke siapa-siapa.",
      "Panggilan dari Rafi ditolak Arga.",
      "Monolog Arga: Gue nggak tahu harus cerita apa. Gue takut semuanya bakal kecewa sama gue."
    ]
  },
  ending06: {
    babak: "Babak 4 · Decision 3", judul: "Ending 6 · Kesendirian", lokasi: "Kamar kos",
    karakter: ["Arga"], file: "ending-06-kesendirian.mp4", ending: 6,
    teks: [
      "Pesan Rafi dan Ayah Arga masuk, tetapi tidak dibalas Arga.",
      "Arga: Gue malu. Gue nggak tahu harus ngomong apa.",
      "Narator: Rasa malu dan ketakutan membuat Arga menjauh dari orang-orang yang sebenarnya ingin membantunya."
    ]
  },
  scene08b: {
    babak: "Babak 4 · Decision 3", judul: "Scene 08B · Mencari Dukungan Keluarga", lokasi: "Kamar kos dan rumah",
    karakter: ["Arga", "Ayah Arga"], file: "scene-08b-mencari-dukungan-keluarga.mp4", next: { type: "ending", id: 7 },
    teks: [
      "Arga: Yah, Arga mau cerita sesuatu. Arga sempat main judi online, tapi sekarang uang Arga hampir habis.",
      "Ayah Arga: Ayah memang kecewa karena kamu melakukan itu. Tapi Ayah lebih ingin kamu jujur dan mau memperbaiki keadaan.",
      "Ayah Arga: Jangan hadapi semuanya sendirian. Kita hadapi sama-sama."
    ]
  },
  ending07: {
    babak: "Babak 4 · Decision 3", judul: "Ending 7 · Dukungan Keluarga", lokasi: "Ruang keluarga",
    karakter: ["Arga", "Ayah Arga"], file: "ending-07-dukungan-keluarga.mp4", ending: 7,
    teks: [
      "Arga: Arga sudah menghapus aplikasi itu dan mulai menghindari hal-hal yang bisa membuat Arga kembali bermain.",
      "Ayah Arga: Ayah tidak meminta kamu langsung menjadi sempurna. Ayah hanya ingin kamu terus berusaha.",
      "Narator: Keluarga bukan hanya tempat untuk berbagi kebahagiaan, tetapi juga tempat untuk mencari kekuatan ketika menghadapi kesulitan."
    ]
  },
  scene09: {
    babak: "Babak 5 · Decision 4", judul: "Scene 09 · Godaan Terakhir", lokasi: "Kamar kos",
    karakter: ["Arga", "Dimas"], file: "scene-09-godaan-terakhir.mp4", next: { type: "decision", id: "D4" },
    teks: [
      "Pesan Dimas: Ga, kesempatan terakhir nih. Kalau lo ikut, siapa tahu uang lo bisa balik.",
      "Monolog Arga: Kalau gue main lagi, mungkin uang gue bisa balik.",
      "Arga teringat pesan Rafi dan Ayahnya: Gue harus berhenti. Tapi apa gue benar-benar bisa?"
    ]
  },
  scene10a: {
    babak: "Babak 5 · Decision 4", judul: "Scene 10A · Memilih Berubah", lokasi: "Kamar kos",
    karakter: ["Arga", "Dimas", "Rafi"], file: "scene-10a-memilih-berubah.mp4", next: { type: "ending", id: 8 },
    teks: [
      "Arga mengetik pesan untuk Dimas: Mas, gue udah nggak mau main lagi. Gue udah cukup.",
      "Arga memblokir kontak Dimas, lalu menghubungi Rafi: Gue benar-benar mau berhenti dari judi online.",
      "Rafi: Gue dukung lo, Ga. Kita mulai pelan-pelan. Kalau memang susah, kita cari bantuan yang tepat."
    ]
  },
  ending08: {
    babak: "Babak 5 · Decision 4", judul: "Ending 8 · Memulai Kembali", lokasi: "Kampus dan rumah",
    karakter: ["Arga", "Rafi", "Ayah Arga"], file: "ending-08-memulai-kembali.mp4", ending: 8,
    teks: [
      "Arga dan Rafi menyelesaikan tugas kuliah. Arga berkata: Gue nggak mau ngulangin kesalahan yang sama lagi.",
      "Arga melakukan panggilan video dengan Ayahnya dan berkata sudah mulai fokus kuliah lagi.",
      "Narator: Kesalahan bukanlah akhir dari segalanya. Selama seseorang memiliki keberanian untuk berubah dan mau menerima bantuan, selalu ada jalan untuk memulai kembali."
    ]
  },
  scene10b: {
    babak: "Babak 5 · Decision 4", judul: "Scene 10B · Menolak Bantuan", lokasi: "Kamar kos",
    karakter: ["Arga"], file: "scene-10b-menolak-bantuan.mp4", next: { type: "ending", id: 9 },
    teks: [
      "Monolog Arga: Gue masih bisa ngatur semuanya sendiri.",
      "Arga membuka kembali situs judi online: Kalau sekali lagi mungkin semuanya bisa balik.",
      "Arga: Enggak, kalah lagi? Kenapa gue nggak bisa berhenti?"
    ]
  },
  ending09: {
    babak: "Babak 5 · Decision 4", judul: "Ending 9 · Kehilangan Masa Depan", lokasi: "Kamar kos",
    karakter: ["Arga", "Rafi"], file: "ending-09-kehilangan-masa-depan.mp4", ending: 9,
    teks: [
      "Arga: Gue tahu. Tapi gue selalu mikir kalau sekali lagi, semuanya bisa balik.",
      "Monolog Arga: Gue kehilangan uang, waktu, kepercayaan orang-orang, bahkan kesempatan yang dulu gue punya.",
      "Narator: Arga terus menunda kesempatan untuk berubah. Setiap keputusan yang salah membawa konsekuensi yang semakin besar."
    ]
  },
  penutup: {
    babak: "Babak 6 · Penutup Film", judul: "Penutup", lokasi: "Layar hitam",
    karakter: ["Narator"], file: "babak-6-penutup.mp4", next: { type: "closing" },
    teks: [
      "Narator: Judi online bukan jalan pintas untuk mendapatkan uang.",
      "Narator: Satu keputusan kecil dapat membawa konsekuensi yang panjang. Jangan sampai keinginan mendapatkan kemenangan justru membuat kita kehilangan masa depan.",
      "Narator: Namun, pada akhirnya, perubahan selalu dimulai dari keputusan diri sendiri."
    ]
  }
};

const DECISIONS = {
  D1: {
    nomor: 1, babak: "Babak 2", judul: "Apa yang dipilih Arga?", kicker: "Decision 1 · Apa yang dipilih Arga?",
    narator: "Dimas mengajak Arga mencoba judi online dan bilang ia bisa dapat uang dengan cepat.",
    scenePemantik: "scene01", sceneMulai: "scene01",
    pilihan: [
      { key: "A", label: "Menerima ajakan Dimas.", scene: "scene04a" },
      { key: "B", label: "Menolak ajakan Dimas.", scene: "scene04b" }
    ]
  },
  D2: {
    nomor: 2, babak: "Babak 3", judul: "Apa yang dilakukan Arga?", kicker: "Decision 2 · Apa yang dilakukan Arga?",
    narator: "Arga mulai menyadari bahwa kebiasaannya dapat membawa kerugian. Namun, ia belum tahu keputusan apa yang harus diambil.",
    scenePemantik: "scene05", sceneMulai: "scene05",
    pilihan: [
      { key: "A", label: "Deposit lagi dan bermain kembali.", scene: "scene06a" },
      { key: "B", label: "Berhenti dan menghapus aplikasi.", scene: "scene06b" },
      { key: "C", label: "Menceritakan masalah kepada Rafi.", scene: "scene06c" }
    ]
  },
  D3: {
    nomor: 3, babak: "Babak 4", judul: "Apa yang dilakukan Arga?", kicker: "Decision 3 · Apa yang dilakukan Arga?",
    narator: "Ketika masalah semakin besar, Arga bisa menghadapi semuanya sendiri atau mulai terbuka kepada orang yang selama ini selalu memperhatikannya.",
    scenePemantik: "scene07", sceneMulai: "scene07",
    pilihan: [
      { key: "A", label: "Mengurung diri dan mengabaikan pesan.", scene: "scene08a" },
      { key: "B", label: "Menghubungi Ayah dan menceritakan masalah.", scene: "scene08b" }
    ]
  },
  D4: {
    nomor: 4, babak: "Babak 5", judul: "Apa keputusan terakhir Arga?", kicker: "Decision 4 · Apa keputusan terakhir Arga?",
    narator: "Ini adalah keputusan terakhir Arga. Apakah ia akan menerima bantuan dan mulai memperbaiki hidupnya, atau kembali terjebak dalam harapan mendapatkan kemenangan?",
    scenePemantik: "scene09", sceneMulai: "scene09",
    pilihan: [
      { key: "A", label: "Meminta bantuan dan berkomitmen berhenti.", scene: "scene10a" },
      { key: "B", label: "Merasa masih bisa mengendalikan semuanya sendiri.", scene: "scene10b" }
    ]
  }
};

const ENDINGS = {
  1: { judul: "Awal Kehancuran", decision: "D1", pilihan: "A",
       narator: "Arga mengira kemenangan kecil adalah awal dari keberuntungan. Namun, tanpa disadari, keputusan tersebut menjadi awal dari kebiasaan yang perlahan menguasai hidupnya.",
       kutipan: "Jangan biarkan rasa penasaran menjadi awal dari kehancuran." },
  2: { judul: "Pilihan yang Tepat", decision: "D1", pilihan: "B",
       narator: "Terkadang, keputusan terbaik bukanlah mencoba sesuatu yang terlihat menguntungkan, melainkan berani menolak sesuatu yang berpotensi merugikan.",
       kutipan: "Berani menolak adalah salah satu bentuk menjaga masa depan." },
  3: { judul: "Terjebak Kekalahan", decision: "D2", pilihan: "A",
       narator: "Alih-alih berhenti, Arga justru semakin terjebak dalam keinginan mengejar kekalahan. Semakin besar kerugiannya, semakin sulit baginya untuk melepaskan diri.",
       kutipan: "Mengejar kekalahan hanya membuat kerugian semakin besar." },
  4: { judul: "Berusaha Lepas", decision: "D2", pilihan: "B",
       narator: "Berhenti dari kebiasaan buruk tidak selalu mudah. Namun, keberanian untuk memulai adalah langkah pertama menuju perubahan.",
       kutipan: "Perubahan dimulai ketika kita berani berhenti." },
  5: { judul: "Sahabat yang Peduli", decision: "D2", pilihan: "C",
       narator: "Kadang, seseorang tidak membutuhkan seseorang yang menyelesaikan semua masalahnya. Ia hanya membutuhkan seseorang yang mau mendengarkan dan membantunya menemukan jalan keluar.",
       kutipan: "Jangan takut bercerita. Meminta bantuan bukan tanda kelemahan." },
  6: { judul: "Kesendirian", decision: "D3", pilihan: "A",
       narator: "Rasa malu dan ketakutan membuat Arga memilih untuk menjauh dari orang-orang yang sebenarnya ingin membantunya. Masalah yang seharusnya bisa dihadapi bersama justru semakin berat ketika dipendam sendirian.",
       kutipan: "Memendam masalah tidak selalu membuatnya menghilang." },
  7: { judul: "Dukungan Keluarga", decision: "D3", pilihan: "B",
       narator: "Keluarga bukan hanya tempat untuk berbagi kebahagiaan, tetapi juga tempat untuk mencari kekuatan ketika menghadapi kesulitan.",
       kutipan: "Jangan takut meminta dukungan dari keluarga." },
  8: { judul: "Memulai Kembali", decision: "D4", pilihan: "A",
       narator: "Kesalahan bukanlah akhir dari segalanya. Selama seseorang memiliki keberanian untuk berubah dan mau menerima bantuan, selalu ada jalan untuk memulai kembali.",
       kutipan: "Meminta bantuan bukan tanda kelemahan. Berhenti adalah bentuk keberanian." },
  9: { judul: "Kehilangan Masa Depan", decision: "D4", pilihan: "B",
       narator: "Arga terus menunda kesempatan untuk berubah. Ia mengira masih memiliki banyak waktu untuk memperbaiki semuanya. Namun, setiap keputusan yang salah membawa konsekuensi yang semakin besar.",
       kutipan: "Jangan menunggu kehilangan segalanya untuk menyadari bahwa kamu harus berhenti." }
};

const DECISION_LANJUTAN = { D1: "scene05", D2: "scene07", D3: "scene09", D4: "penutup" };
const LABEL_LANJUTAN = {
  D1: "Lanjut ke Decision 2", D2: "Lanjut ke Decision 3",
  D3: "Lanjut ke Decision 4", D4: "Putar Babak 6 · Penutup"
};

/* ---------- Elemen ---------- */
const $ = (id) => document.getElementById(id);
const video = $("videoPlayer"), videoSource = $("videoSource");
const els = {
  home: $("homeView"), player: $("playerView"), trail: $("trail"),
  babak: $("sceneBabak"), judul: $("sceneTitle"), meta: $("sceneMeta"),
  lines: $("sceneLines"), missing: $("videoMissing"), missingPath: $("videoMissingPath"),
  decision: $("decisionPanel"), ending: $("endingPanel"), closing: $("closingPanel"),
  btnLewati: $("btnLewati"), btnKembali: $("btnKembaliPilihan"),
  progress: $("playerProgress"), count: $("endingCount")
};

/* ---------- State ---------- */
let state = { sceneId: null, mode: "scene", decisionId: null, endingId: null, pilihanTerakhir: null };
let trailItems = [];
let videoOverride = {}; // sceneId ke object URL dari file pilihan pengguna, hanya untuk sesi ini
let endingsWatched = loadWatched();

function loadWatched() {
  try { return new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]")); }
  catch (e) { return new Set(); }
}
function saveWatched() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify([...endingsWatched])); } catch (e) { /* mode privat */ }
}

/* ---------- Tampilan umum ---------- */
function showPlayer() {
  els.home.hidden = true;
  els.player.hidden = false;
  window.scrollTo({ top: 0, behavior: "auto" });
}
function showHome(scrollToEnding) {
  const dariDecision = els.decision.open;
  video.pause();
  sembunyikanPanel();
  els.player.hidden = true;
  els.home.hidden = false;
  renderGallery();
  if (scrollToEnding) $("daftar-ending").scrollIntoView();
  else window.scrollTo({ top: 0 });
  if (dariDecision) $("btnMulaiHero").focus({ preventScroll: true });
}
function tambahTrail(teks, sorot) {
  trailItems.push({ teks, sorot: !!sorot });
  els.trail.innerHTML = trailItems
    .map((t) => "<li>" + (t.sorot ? "<strong>" + t.teks + "</strong>" : t.teks) + "</li>")
    .join("");
}
function sembunyikanPanel() {
  els.decision.close();
  els.ending.hidden = true;
  els.closing.hidden = true;
}
function updateCount() {
  els.count.textContent = "Ending ditonton: " + endingsWatched.size + " dari 9";
}

/* ---------- Pemutar scene ---------- */
function muatScene(sceneId, putarOtomatis) {
  const s = SCENES[sceneId];
  if (!s) return;
  state.sceneId = sceneId;
  state.mode = "scene";
  sembunyikanPanel();
  els.babak.textContent = s.babak;
  els.judul.textContent = s.judul;
  els.meta.innerHTML =
    "Lokasi: <strong>" + s.lokasi + "</strong> · Karakter: " +
    s.karakter.map((k) => '<span class="chip">' + k + "</span>").join("");
  els.lines.innerHTML = s.teks.map((t) => "<li>" + t + "</li>").join("");
  els.progress.textContent = s.babak + " · " + endingsWatched.size + " dari 9 ending ditonton";
  els.missing.hidden = true;
  els.missingPath.textContent = "File yang diharapkan: videos/" + s.file;
  els.btnLewati.hidden = false;
  els.btnLewati.textContent = s.next && s.next.type === "decision" ? "Lewati ke Pilihan" : "Lewati Video";
  els.btnKembali.hidden = !(state.pilihanTerakhir && s.ending === undefined && state.pilihanTerakhir.scene === sceneId);

  const src = videoOverride[sceneId] || VIDEO_BASE + s.file;
  videoSource.src = src;
  video.load();
  if (putarOtomatis) {
    const p = video.play();
    if (p && p.catch) p.catch(() => { /* browser meminta penonton menekan play */ });
  }
}

function mulaiFilm() {
  trailItems = [];
  state.pilihanTerakhir = null;
  showPlayer();
  tambahTrail("Opening · Kampus");
  muatScene("scene01", true);
  els.judul.focus({ preventScroll: true });
}

function mulaiDariDecision(decisionId) {
  trailItems = [];
  state.pilihanTerakhir = null;
  showPlayer();
  tambahTrail(DECISIONS[decisionId].babak + " · " + DECISIONS[decisionId].kicker.split("·")[0].trim());
  muatScene(DECISIONS[decisionId].sceneMulai, true);
  els.judul.focus({ preventScroll: true });
}

/* Lanjut otomatis: judul dipakai bersama oleh tombol Lewati dan event ended */
function lanjutScene() {
  if (state.mode !== "scene") return;
  const s = SCENES[state.sceneId];
  if (!s) return;
  if (s.ending !== undefined) { tampilkanEnding(s.ending); return; }
  const next = s.next;
  if (!next) return;
  if (next.type === "scene") muatScene(next.id, true);
  else if (next.type === "decision") tampilkanDecision(next.id, state.sceneId);
  else if (next.type === "ending") muatScene("ending0" + next.id, true);
  else if (next.type === "closing") tampilkanPenutup();
}

function tampilkanDecision(decisionId, scenePemantikId) {
  const d = DECISIONS[decisionId];
  if (scenePemantikId && scenePemantikId !== state.sceneId) muatScene(scenePemantikId, false);
  video.pause();
  sembunyikanPanel();
  state.mode = "decision";
  state.decisionId = decisionId;
  els.missing.hidden = true;
  els.btnLewati.hidden = true;
  els.btnKembali.hidden = true;
  $("decisionKicker").textContent = "Decision " + d.nomor;
  $("decisionTitle").textContent = d.judul;
  $("decisionNarator").textContent = d.narator;

  const list = $("choiceList");
  list.innerHTML = "";
  d.pilihan.forEach((p) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "choice-btn";
    b.innerHTML = '<span class="choice-key" aria-hidden="true">' + p.key + "</span><span>" + p.label + "</span>";
    b.addEventListener("click", () => pilihKeputusan(decisionId, p));
    list.appendChild(b);
  });
  els.decision.showModal();
}

function pilihKeputusan(decisionId, pilihan) {
  state.pilihanTerakhir = { decisionId, key: pilihan.key, label: pilihan.label, scene: pilihan.scene };
  tambahTrail("Decision " + DECISIONS[decisionId].nomor + " · Pilihan " + pilihan.key + ": " + pilihan.label, true);
  muatScene(pilihan.scene, true);
  els.judul.focus({ preventScroll: true });
}

function tampilkanEnding(nomor) {
  const e = ENDINGS[nomor];
  const sAkhir = Object.keys(SCENES).find((k) => SCENES[k].ending === nomor);
  state.mode = "ending";
  state.endingId = nomor;
  video.pause();
  sembunyikanPanel();
  els.ending.hidden = false;
  $("endingKicker").textContent =
    "Ending " + nomor + " dari 9 · Decision " + DECISIONS[e.decision].nomor + " pilihan " + e.pilihan;
  $("endingTitle").textContent = "Ending " + nomor + " · " + e.judul;
  $("endingNarator").textContent = e.narator;
  $("endingQuote").textContent = "“" + e.kutipan + "”";
  els.btnLewati.hidden = true;
  els.btnKembali.hidden = true;

  if (!endingsWatched.has(nomor)) {
    endingsWatched.add(nomor);
    saveWatched();
    updateCount();
    renderGallery();
  }
  tambahTrail("Ending " + nomor + " · " + e.judul, true);

  const box = $("endingActions");
  box.innerHTML = "";
  const buat = (label, kelas, aksi) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "btn " + kelas;
    b.textContent = label;
    b.addEventListener("click", aksi);
    box.appendChild(b);
    return b;
  };
  buat(LABEL_LANJUTAN[e.decision], "btn-primary", () => {
    tambahTrail(LABEL_LANJUTAN[e.decision]);
    muatScene(DECISION_LANJUTAN[e.decision], true);
  });
  buat("Kembali ke Decision " + DECISIONS[e.decision].nomor + " · Coba Pilihan Lain", "btn-ghost", () => {
    tampilkanDecision(e.decision, DECISIONS[e.decision].scenePemantik);
  });
  buat("Putar Ulang Scene Ending Ini", "btn-ghost", () => {
    els.ending.hidden = true;
    els.btnLewati.hidden = false;
    state.mode = "scene";
    video.currentTime = 0;
    video.play().catch(() => {});
  });
  buat("Menu dan Daftar Ending", "btn-ghost", () => showHome(true));
  box.querySelector("button").focus({ preventScroll: false });
}

function tampilkanPenutup() {
  state.mode = "closing";
  video.pause();
  sembunyikanPanel();
  els.closing.hidden = false;
  els.btnLewati.hidden = true;
  els.btnKembali.hidden = true;
  tambahTrail("Babak 6 · Penutup", true);
  updateCount();
  $("btnMainLagi").focus({ preventScroll: false });
}

/* ---------- Daftar ending di halaman depan ---------- */
function renderGallery() {
  const grid = $("endingGrid");
  grid.innerHTML = "";
  Object.keys(ENDINGS).forEach((k) => {
    const n = Number(k);
    const e = ENDINGS[n];
    const d = DECISIONS[e.decision];
    const li = document.createElement("li");
    li.className = "ending-card" + (endingsWatched.has(n) ? " unlocked" : "");
    li.innerHTML =
      '<p class="ec-kicker">Ending ' + n + ' · Decision ' + d.nomor + ' pilihan ' + e.pilihan + "</p>" +
      "<h3>" + e.judul + "</h3>" +
      '<p class="ec-quote">“' + e.kutipan + "”</p>" +
      '<p class="ec-status">' + (endingsWatched.has(n) ? "Sudah ditonton" : "Belum ditonton") + "</p>";
    const b = document.createElement("button");
    b.type = "button";
    b.className = "btn btn-ghost";
    b.textContent = endingsWatched.has(n) ? "Tonton Lagi dari Decision " + d.nomor : "Mulai dari Decision " + d.nomor;
    b.addEventListener("click", () => mulaiDariDecision(e.decision));
    li.appendChild(b);
    grid.appendChild(li);
  });
}

/* ---------- Event ---------- */
video.addEventListener("ended", lanjutScene);
videoSource.addEventListener("error", () => {
  if (state.mode === "scene") els.missing.hidden = false;
});
video.addEventListener("error", () => {
  if (state.mode === "scene") els.missing.hidden = false;
});

els.btnLewati.addEventListener("click", lanjutScene);
$("btnLewatiDariPesan").addEventListener("click", lanjutScene);
els.btnKembali.addEventListener("click", () => {
  if (state.mode === "decision" && state.decisionId) {
    tampilkanDecision(state.decisionId, DECISIONS[state.decisionId].scenePemantik);
  } else if (state.pilihanTerakhir) {
    tampilkanDecision(state.pilihanTerakhir.decisionId, DECISIONS[state.pilihanTerakhir.decisionId].scenePemantik);
  }
});
$("videoFileInput").addEventListener("change", (ev) => {
  const file = ev.target.files && ev.target.files[0];
  if (!file || !state.sceneId) return;
  videoOverride[state.sceneId] = URL.createObjectURL(file);
  els.missing.hidden = true;
  muatScene(state.sceneId, true);
});
document.addEventListener("keydown", (ev) => {
  if (!els.decision.open) return;
  const d = DECISIONS[state.decisionId];
  const idx = ["1", "2", "3"].indexOf(ev.key);
  if (idx >= 0 && d.pilihan[idx]) {
    ev.preventDefault();
    pilihKeputusan(state.decisionId, d.pilihan[idx]);
  }
});

els.decision.addEventListener("cancel", (ev) => {
  ev.preventDefault();
  showHome(false);
});
$("btnMenuDecision").addEventListener("click", () => showHome(false));
$("btnMulaiHero").addEventListener("click", mulaiFilm);
$("navMulai").addEventListener("click", mulaiFilm);
$("btnKeMenu").addEventListener("click", () => showHome(false));
$("brandLink").addEventListener("click", (ev) => { ev.preventDefault(); showHome(false); });
$("btnMainLagi").addEventListener("click", mulaiFilm);
$("btnKeDaftarEnding").addEventListener("click", () => showHome(true));

const dialog = $("caraDialog");
const bukaCara = () => { if (typeof dialog.showModal === "function") dialog.showModal(); };
$("btnCaraHero").addEventListener("click", bukaCara);
$("navCara").addEventListener("click", bukaCara);

updateCount();
renderGallery();
