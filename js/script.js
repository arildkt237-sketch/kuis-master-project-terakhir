// ===================== BANK SOAL (125 soal) =====================
const BANK = [
  // --- Pendidikan Indonesia ---
  ["Pendidikan", "Siapa tokoh yang dijuluki Bapak Pendidikan Nasional Indonesia?", "Ki Hajar Dewantara", "R.A. Kartini", "Dewi Sartika", "Moh. Hatta"],
  ["Pendidikan", "Hari Pendidikan Nasional diperingati setiap tanggal...", "2 Mei", "20 Mei", "28 Oktober", "17 Agustus"],
  ["Pendidikan", "Semboyan \"Tut Wuri Handayani\" berarti...", "Di belakang memberi dorongan", "Di depan memberi teladan", "Di tengah membangun semangat", "Di samping memberi hukuman"],
  ["Pendidikan", "Perguruan Taman Siswa didirikan pada tahun...", "1922", "1908", "1928", "1945"],
  ["Pendidikan", "Hari Kartini diperingati setiap tanggal...", "21 April", "22 Desember", "10 November", "1 Juni"],
  ["Pendidikan", "Sekolah khusus perempuan yang didirikan Dewi Sartika bernama...", "Sakola Istri", "Taman Siswa", "Sekolah Rakyat", "Sekolah Pamong"],
  ["Pendidikan", "Siapa Menteri Pendidikan (Pengajaran) pertama Republik Indonesia?", "Ki Hajar Dewantara", "Moh. Yamin", "Mohammad Natsir", "Soepomo"],
  ["Pendidikan", "Hak setiap warga negara untuk mendapat pendidikan diatur dalam UUD 1945 pasal...", "Pasal 31", "Pasal 33", "Pasal 27", "Pasal 28"],
  ["Pendidikan", "Jenjang pendidikan formal setelah SMP adalah...", "SMA/SMK/MA", "SD", "TK", "Perguruan tinggi"],
  ["Pendidikan", "Kurikulum yang diterapkan secara nasional sejak 2024 menggantikan Kurikulum 2013 adalah...", "Kurikulum Merdeka", "KTSP", "KBK", "Kurikulum 1994"],
  ["Pendidikan", "KKN di perguruan tinggi merupakan singkatan dari...", "Kuliah Kerja Nyata", "Kerja Kuliah Nasional", "Kuliah Kerja Nasional", "Kegiatan Kerja Nyata"],
  ["Pendidikan", "Tri Dharma Perguruan Tinggi terdiri dari pendidikan, penelitian, dan...", "Pengabdian kepada masyarakat", "Perdagangan", "Pariwisata", "Pertanian"],
  ["Pendidikan", "Pendiri organisasi Muhammadiyah yang juga mendirikan banyak sekolah adalah...", "KH Ahmad Dahlan", "KH Hasyim Asy'ari", "Ki Hajar Dewantara", "HOS Tjokroaminoto"],
  ["Pendidikan", "Pesantren Tebuireng didirikan oleh...", "KH Hasyim Asy'ari", "KH Ahmad Dahlan", "Sunan Giri", "KH Wahid Hasyim"],
  ["Pendidikan", "Sumpah Pemuda diikrarkan pada tahun...", "1928", "1945", "1908", "1930"],
  ["Pendidikan", "Dalam Taksonomi Bloom yang direvisi, tingkat berpikir tertinggi adalah...", "Mencipta", "Mengingat", "Memahami", "Menerapkan"],
  ["Pendidikan", "Jenjang pendidikan yang umumnya diikuti anak usia 4-6 tahun adalah...", "Taman Kanak-kanak (TK)", "SD", "SMP", "SMA"],
  ["Pendidikan", "Hari Guru Nasional diperingati setiap tanggal...", "25 November", "2 Mei", "10 November", "1 Desember"],
  ["Pendidikan", "Hari Aksara Internasional diperingati setiap tanggal...", "8 September", "21 Februari", "22 April", "5 Juni"],

  // --- Matematika ---
  ["Matematika", "Hasil dari 12 × 8 adalah...", "96", "86", "108", "98"],
  ["Matematika", "Akar kuadrat dari 144 adalah...", "12", "14", "11", "13"],
  ["Matematika", "Keliling persegi dengan sisi 7 cm adalah...", "28 cm", "49 cm", "14 cm", "21 cm"],
  ["Matematika", "Rumus luas lingkaran adalah...", "π × r²", "2 × π × r", "π × d²", "½ × a × t"],
  ["Matematika", "Hasil dari 3/4 + 1/4 adalah...", "1", "4/8", "3/8", "1/2"],
  ["Matematika", "Jumlah besar sudut dalam sebuah segitiga adalah...", "180°", "90°", "360°", "270°"],
  ["Matematika", "Bilangan prima terkecil adalah...", "2", "1", "3", "0"],
  ["Matematika", "15% dari 200 adalah...", "30", "15", "20", "35"],
  ["Matematika", "Hasil dari 2⁵ adalah...", "32", "25", "10", "16"],
  ["Matematika", "Faktor Persekutuan Terbesar (FPB) dari 12 dan 18 adalah...", "6", "3", "36", "9"],
  ["Matematika", "Kelipatan Persekutuan Terkecil (KPK) dari 4 dan 6 adalah...", "12", "24", "10", "2"],
  ["Matematika", "Volume kubus dengan panjang rusuk 3 cm adalah...", "27 cm³", "9 cm³", "18 cm³", "36 cm³"],
  ["Matematika", "Nilai pendekatan π adalah...", "3,14", "2,14", "3,41", "4,13"],
  ["Matematika", "Rata-rata (mean) dari 4, 6, 8, 10, 12 adalah...", "8", "6", "10", "9"],
  ["Matematika", "Sisa pembagian 17 : 5 adalah...", "2", "3", "1", "4"],
  ["Matematika", "Jika x + 7 = 15, maka nilai x adalah...", "8", "7", "22", "9"],
  ["Matematika", "Hasil dari (-5) + (-3) adalah...", "-8", "8", "-2", "2"],
  ["Matematika", "Banyak sisi pada kubus adalah...", "6", "8", "12", "4"],

  // --- IPA ---
  ["IPA", "Planet yang paling dekat dengan Matahari adalah...", "Merkurius", "Venus", "Mars", "Bumi"],
  ["IPA", "Rumus kimia air adalah...", "H₂O", "CO₂", "O₂", "NaCl"],
  ["IPA", "Gas yang diserap tumbuhan untuk fotosintesis adalah...", "Karbon dioksida", "Oksigen", "Nitrogen", "Hidrogen"],
  ["IPA", "Organ tubuh yang memompa darah ke seluruh tubuh adalah...", "Jantung", "Paru-paru", "Hati", "Ginjal"],
  ["IPA", "Satuan gaya dalam SI adalah...", "Newton", "Joule", "Watt", "Pascal"],
  ["IPA", "Hewan pemakan tumbuhan disebut...", "Herbivora", "Karnivora", "Omnivora", "Insektivora"],
  ["IPA", "Zat hijau daun yang berperan dalam fotosintesis disebut...", "Klorofil", "Xilem", "Stomata", "Floem"],
  ["IPA", "Perubahan wujud dari cair menjadi gas disebut...", "Menguap", "Membeku", "Mencair", "Menyublim"],
  ["IPA", "Planet yang dikenal sebagai Planet Merah adalah...", "Mars", "Jupiter", "Saturnus", "Venus"],
  ["IPA", "Jumlah tulang pada manusia dewasa adalah...", "206", "300", "150", "256"],
  ["IPA", "Alat untuk mengukur suhu adalah...", "Termometer", "Barometer", "Higrometer", "Speedometer"],
  ["IPA", "Lapisan atmosfer tempat terjadinya cuaca dan tempat kita hidup adalah...", "Troposfer", "Stratosfer", "Mesosfer", "Termosfer"],
  ["IPA", "Kecepatan cahaya di ruang hampa sekitar...", "300.000 km/detik", "3.000 km/detik", "30.000 km/detik", "340 m/detik"],
  ["IPA", "Vitamin yang dibentuk tubuh dengan bantuan sinar matahari adalah...", "Vitamin D", "Vitamin A", "Vitamin C", "Vitamin K"],
  ["IPA", "Mamalia yang berkembang biak dengan bertelur adalah...", "Platipus", "Paus", "Kelelawar", "Lumba-lumba"],
  ["IPA", "Sel darah yang bertugas mengangkut oksigen adalah...", "Sel darah merah", "Sel darah putih", "Keping darah", "Plasma darah"],
  ["IPA", "Peredaran Bumi mengelilingi Matahari disebut...", "Revolusi", "Rotasi", "Gravitasi", "Erosi"],
  ["IPA", "Lambang unsur Fe adalah untuk unsur...", "Besi", "Emas", "Perak", "Fluorin"],

  // --- IPS ---
  ["IPS", "Ibu kota negara Jepang adalah...", "Tokyo", "Seoul", "Beijing", "Osaka"],
  ["IPS", "Proklamasi kemerdekaan Indonesia dibacakan pada...", "17 Agustus 1945", "1 Juni 1945", "28 Oktober 1928", "10 November 1945"],
  ["IPS", "Presiden pertama Republik Indonesia adalah...", "Ir. Soekarno", "Soeharto", "Moh. Hatta", "B.J. Habibie"],
  ["IPS", "Benua terluas di dunia adalah...", "Asia", "Afrika", "Eropa", "Amerika Utara"],
  ["IPS", "Samudra terluas di dunia adalah...", "Samudra Pasifik", "Samudra Atlantik", "Samudra Hindia", "Samudra Arktik"],
  ["IPS", "Sungai terpanjang di Indonesia adalah...", "Sungai Kapuas", "Sungai Mahakam", "Sungai Musi", "Bengawan Solo"],
  ["IPS", "Gunung tertinggi di Indonesia adalah...", "Puncak Jaya", "Gunung Semeru", "Gunung Rinjani", "Gunung Kerinci"],
  ["IPS", "Lambang sila pertama Pancasila adalah...", "Bintang", "Rantai", "Pohon beringin", "Kepala banteng"],
  ["IPS", "Pencipta lagu kebangsaan Indonesia Raya adalah...", "W.R. Supratman", "Ismail Marzuki", "C. Simanjuntak", "Ibu Sud"],
  ["IPS", "Mata uang negara Jepang adalah...", "Yen", "Won", "Yuan", "Ringgit"],
  ["IPS", "Pertempuran 10 November 1945 terjadi di kota...", "Surabaya", "Bandung", "Semarang", "Medan"],
  ["IPS", "Kegiatan tukar-menukar barang tanpa menggunakan uang disebut...", "Barter", "Jual beli", "Investasi", "Menabung"],
  ["IPS", "Candi Buddha terbesar di dunia yang terletak di Magelang adalah...", "Candi Borobudur", "Candi Prambanan", "Candi Mendut", "Candi Sewu"],
  ["IPS", "Negara berikut yang BUKAN anggota ASEAN adalah...", "Jepang", "Thailand", "Vietnam", "Filipina"],
  ["IPS", "Garis lintang 0° disebut juga...", "Khatulistiwa", "Meridian utama", "Garis tanggal internasional", "Garis balik utara"],
  ["IPS", "Organisasi PBB yang bergerak di bidang pendidikan, ilmu pengetahuan, dan budaya adalah...", "UNESCO", "UNICEF", "WHO", "FAO"],
  ["IPS", "Kerajaan Hindu tertua di Indonesia adalah...", "Kutai", "Majapahit", "Sriwijaya", "Mataram"],

  // --- Bahasa Indonesia ---
  ["B. Indonesia", "Antonim (lawan kata) dari \"rajin\" adalah...", "Malas", "Giat", "Tekun", "Ulet"],
  ["B. Indonesia", "Sinonim (persamaan kata) dari \"pandai\" adalah...", "Cerdas", "Bodoh", "Malas", "Lambat"],
  ["B. Indonesia", "Kalimat tanya diakhiri dengan tanda...", "Tanda tanya (?)", "Titik (.)", "Seru (!)", "Koma (,)"],
  ["B. Indonesia", "Penulisan kata baku yang benar adalah...", "Apotek", "Apotik", "Apotk", "Appotek"],
  ["B. Indonesia", "Penulisan kata baku yang benar adalah...", "Analisis", "Analisa", "Analisys", "Anallisis"],
  ["B. Indonesia", "Majas yang membandingkan dua hal dengan kata \"seperti\" atau \"bagai\" disebut majas...", "Perumpamaan", "Hiperbola", "Personifikasi", "Ironi"],
  ["B. Indonesia", "Kata ulang \"buku-buku\" menyatakan makna...", "Jamak (banyak)", "Saling", "Pura-pura", "Menyerupai"],
  ["B. Indonesia", "Jumlah huruf vokal dalam abjad bahasa Indonesia adalah...", "5", "4", "6", "7"],
  ["B. Indonesia", "Novel \"Laskar Pelangi\" ditulis oleh...", "Andrea Hirata", "Tere Liye", "Habiburrahman El Shirazy", "Pramoedya Ananta Toer"],
  ["B. Indonesia", "Novel \"Bumi Manusia\" ditulis oleh...", "Pramoedya Ananta Toer", "Chairil Anwar", "Ahmad Tohari", "Buya Hamka"],
  ["B. Indonesia", "Puisi terkenal \"Aku\" (\"Aku ini binatang jalang\") ditulis oleh...", "Chairil Anwar", "W.S. Rendra", "Sapardi Djoko Damono", "Taufiq Ismail"],
  ["B. Indonesia", "Berikut yang termasuk unsur intrinsik cerita adalah...", "Tema", "Kondisi sosial pengarang", "Biografi penulis", "Situasi penerbitan"],
  ["B. Indonesia", "Ciri kalimat efektif adalah...", "Singkat, jelas, dan tidak bertele-tele", "Panjang dan berulang-ulang", "Banyak kata mubazir", "Berbelit-belit"],
  ["B. Indonesia", "Kata \"baca\" jika diberi awalan me- menjadi...", "Membaca", "Mebaca", "Mengbaca", "Menbaca"],

  // --- Bahasa Inggris ---
  ["B. Inggris", "Arti kata \"library\" dalam bahasa Indonesia adalah...", "Perpustakaan", "Toko buku", "Laboratorium", "Kantin"],
  ["B. Inggris", "Bentuk lampau (past tense) dari \"go\" adalah...", "Went", "Goed", "Gone", "Going"],
  ["B. Inggris", "Bentuk jamak (plural) dari \"child\" adalah...", "Children", "Childs", "Childes", "Childrens"],
  ["B. Inggris", "Lawan kata dari \"hot\" adalah...", "Cold", "Burning", "Spicy", "Sunny"],
  ["B. Inggris", "Lengkapi: \"I ___ a student.\"", "am", "is", "are", "be"],
  ["B. Inggris", "Arti kata \"teacher\" adalah...", "Guru", "Dokter", "Petani", "Polisi"],
  ["B. Inggris", "Lengkapi: \"She ___ to school every day.\"", "goes", "go", "going", "gone"],
  ["B. Inggris", "Past participle dari kata \"eat\" adalah...", "Eaten", "Ate", "Eated", "Eating"],
  ["B. Inggris", "Jawaban yang tepat untuk \"Thank you\" adalah...", "You're welcome", "Good night", "See you", "I'm sorry"],
  ["B. Inggris", "Arti kata \"homework\" adalah...", "Pekerjaan rumah (PR)", "Pekerjaan kantor", "Rumah sakit", "Buku tulis"],
  ["B. Inggris", "Kata berikut yang merupakan kata benda (noun) adalah...", "School", "Quickly", "Beautiful", "Slowly"],
  ["B. Inggris", "Lengkapi: \"There ___ many books on the table.\"", "are", "is", "am", "be"],
  ["B. Inggris", "Arti kata \"knowledge\" adalah...", "Pengetahuan", "Pengalaman", "Pendidikan", "Penelitian"],
  ["B. Inggris", "Angka \"twelve\" berarti...", "12", "2", "20", "21"],

  // --- TIK / Pemrograman ---
  ["TIK", "HTML adalah singkatan dari...", "HyperText Markup Language", "HighText Machine Language", "HyperTool Multi Language", "Home Text Markup Language"],
  ["TIK", "Fungsi utama CSS dalam web adalah...", "Mengatur tampilan halaman web", "Menyimpan data pengguna", "Membuat logika program", "Menghubungkan ke internet"],
  ["TIK", "JavaScript digunakan untuk...", "Membuat halaman web interaktif", "Hanya memberi warna", "Menyimpan database fisik", "Mencetak dokumen"],
  ["TIK", "Tag HTML untuk judul dengan ukuran terbesar adalah...", "<h1>", "<h6>", "<p>", "<title>"],
  ["TIK", "Ekstensi file halaman web adalah...", ".html", ".exe", ".jpg", ".docx"],
  ["TIK", "CPU adalah singkatan dari...", "Central Processing Unit", "Central Program Utility", "Computer Power Unit", "Core Processing Unit"],
  ["TIK", "Berikut yang termasuk perangkat input adalah...", "Keyboard", "Monitor", "Printer", "Speaker"],
  ["TIK", "Berikut yang termasuk perangkat output adalah...", "Printer", "Mouse", "Scanner", "Keyboard"],
  ["TIK", "Contoh web browser adalah...", "Google Chrome", "Microsoft Word", "Windows", "Adobe Reader"],
  ["TIK", "Kata kunci modern untuk membuat variabel di JavaScript adalah...", "let", "integer", "dim", "declare"],
  ["TIK", "Struktur perulangan di JavaScript adalah...", "for", "if", "else", "return"],
  ["TIK", "Penulisan komentar satu baris di JavaScript menggunakan...", "//", "<!-- -->", "#", "--"],
  ["TIK", "Satu byte sama dengan...", "8 bit", "4 bit", "16 bit", "2 bit"],
  ["TIK", "WWW adalah singkatan dari...", "World Wide Web", "World Web Wire", "Wide World Web", "Web Wide World"],
  ["TIK", "Event \"onclick\" pada JavaScript berjalan ketika...", "Elemen diklik", "Halaman ditutup", "Mouse keluar dari elemen", "Dokumen dicetak"],

  // --- Wawasan Umum & Belajar ---
  ["Wawasan", "Penemu lampu pijar adalah...", "Thomas Alva Edison", "Nikola Tesla", "Isaac Newton", "Albert Einstein"],
  ["Wawasan", "Ilmuwan yang terkenal dengan hukum gravitasi dan hukum gerak adalah...", "Isaac Newton", "Albert Einstein", "Galileo Galilei", "Archimedes"],
  ["Wawasan", "Penemu telepon adalah...", "Alexander Graham Bell", "Thomas Edison", "Samuel Morse", "Guglielmo Marconi"],
  ["Wawasan", "Gaya belajar yang paling mudah menyerap informasi lewat gambar dan warna disebut gaya belajar...", "Visual", "Auditori", "Kinestetik", "Reflektif"],
  ["Wawasan", "Langkah pertama dalam metode ilmiah adalah...", "Merumuskan masalah", "Menarik kesimpulan", "Melakukan eksperimen", "Menyusun laporan"],
  ["Wawasan", "Teknik belajar Pomodoro biasanya menggunakan sesi fokus selama...", "25 menit", "60 menit", "10 menit", "90 menit"],
  ["Wawasan", "Penemu mesin cetak modern dengan huruf lepas adalah...", "Johannes Gutenberg", "Leonardo da Vinci", "Galileo Galilei", "Isaac Newton"],
  ["Wawasan", "Penilaian pendidikan internasional PISA diselenggarakan oleh...", "OECD", "UNESCO", "WHO", "Bank Dunia"],
  ["Wawasan", "Bahasa berikut yang BUKAN bahasa resmi PBB adalah...", "Indonesia", "Inggris", "Prancis", "Spanyol"],
  ["Wawasan", "Teori relativitas dikemukakan oleh...", "Albert Einstein", "Isaac Newton", "Stephen Hawking", "Marie Curie"]
];

// ===================== PENGATURAN =====================
const WAKTU_PER_SOAL = 20;
const POIN_BENAR = 10;

// ===================== VARIABEL STATUS =====================
let soalGame = [];
let idx = 0;
let skor = 0;
let jmlBenar = 0;
let jmlSalah = 0;
let sisaWaktu = WAKTU_PER_SOAL;
let timer = null;
let terkunci = false;
let bantuanTersedia = true;
let riwayat = [];
let suaraAktif = true;
let audioCtx = null;

const $ = (id) => document.getElementById(id);

// ===================== FUNGSI BANTU =====================
function tampilLayar(id) {
  document.querySelectorAll(".layar").forEach((l) => l.classList.remove("aktif"));
  $(id).classList.add("aktif");
}

function acak(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function bunyi(frekuensi, durasi) {
  if (!suaraAktif) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.frequency.value = frekuensi;
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + durasi);
    osc.start();
    osc.stop(audioCtx.currentTime + durasi);
  } catch (e) { /* suara tidak didukung */ }
}

function ambilSkorTerbaik() {
  return parseInt(localStorage.getItem("kuisMasterTerbaik") || "0", 10);
}

// ===================== LOGIKA GAME =====================
function mulaiGame() {
  const jumlah = Math.min(parseInt($("jumlah").value, 10), BANK.length);
  soalGame = acak(BANK).slice(0, jumlah).map((s) => ({
    kategori: s[0],
    tanya: s[1],
    jawaban: s[2],
    opsi: acak(s.slice(2)) // jawaban benar + 3 pengecoh, lalu diacak
  }));
  idx = 0;
  skor = 0;
  jmlBenar = 0;
  jmlSalah = 0;
  bantuanTersedia = true;
  riwayat = [];
  $("skor").textContent = "0";
  mulaiMusik();
  tampilLayar("layar-game");
  tampilSoal();
}

function tampilSoal() {
  terkunci = false;
  const s = soalGame[idx];

  $("nomor").textContent = `${idx + 1}/${soalGame.length}`;
  $("kategori").textContent = s.kategori;
  $("tanya").textContent = s.tanya;
  $("progres").style.width = (idx / soalGame.length) * 100 + "%";
  $("umpan").textContent = "";
  $("umpan").className = "umpan";
  $("btn-lanjut").classList.add("sembunyi");
  $("btn-bantuan").disabled = !bantuanTersedia;

  const kotak = $("pilihan");
  kotak.innerHTML = "";
  s.opsi.forEach((teks, i) => {
    const tombol = document.createElement("button");
    tombol.className = "opsi";
    tombol.textContent = `${i + 1}. ${teks}`;
    tombol.dataset.nilai = teks;
    tombol.addEventListener("click", () => jawab(tombol, teks));
    kotak.appendChild(tombol);
  });

  mulaiWaktu();
}

function mulaiWaktu() {
  clearInterval(timer);
  sisaWaktu = WAKTU_PER_SOAL;
  perbaruiWaktu();
  timer = setInterval(() => {
    sisaWaktu--;
    perbaruiWaktu();
    if (sisaWaktu <= 5 && sisaWaktu > 0) bunyi(440, 0.08);
    if (sisaWaktu <= 0) {
      clearInterval(timer);
      jawab(null, null); // waktu habis dianggap salah
    }
  }, 1000);
}

function perbaruiWaktu() {
  $("waktu").textContent = sisaWaktu;
  $("waktu-bar").style.width = (sisaWaktu / WAKTU_PER_SOAL) * 100 + "%";
  $("waktu-bar").classList.toggle("merah-bar", sisaWaktu <= 5);
  $("chip-waktu").classList.toggle("bahaya", sisaWaktu <= 5);
}

function jawab(tombolDipilih, nilai) {
  if (terkunci) return;
  terkunci = true;
  clearInterval(timer);

  const s = soalGame[idx];
  const benar = nilai === s.jawaban;
  let perolehan = 0;

  if (benar) {
    const bonus = Math.floor(sisaWaktu / 4); // bonus kecepatan maksimal +5
    perolehan = POIN_BENAR + bonus;
    skor += perolehan;
    jmlBenar++;
    bunyi(660, 0.15);
    setTimeout(() => bunyi(880, 0.2), 150);
    $("umpan").textContent = `✅ Benar! +${perolehan} poin`;
    $("umpan").className = "umpan ok";
  } else {
    jmlSalah++;
    bunyi(200, 0.35);
    $("umpan").textContent = nilai === null
      ? `⏰ Waktu habis! Jawaban: ${s.jawaban}`
      : `❌ Salah! Jawaban: ${s.jawaban}`;
    $("umpan").className = "umpan no";
  }

  // tandai tombol
  document.querySelectorAll(".opsi").forEach((b) => {
    b.disabled = true;
    if (b.dataset.nilai === s.jawaban) b.classList.add("benar");
    else if (b === tombolDipilih) b.classList.add("salah");
  });

  riwayat.push({ tanya: s.tanya, jawaban: s.jawaban, dipilih: nilai, benar });
  $("skor").textContent = skor;
  $("btn-bantuan").disabled = true;

  const terakhir = idx === soalGame.length - 1;
  $("btn-lanjut").textContent = terakhir ? "Lihat Hasil 🏆" : "Soal berikutnya ➡";
  $("btn-lanjut").classList.remove("sembunyi");
}

function lanjut() {
  idx++;
  if (idx >= soalGame.length) tampilHasil();
  else tampilSoal();
}

function pakaiBantuan() {
  if (!bantuanTersedia || terkunci) return;
  bantuanTersedia = false;
  $("btn-bantuan").disabled = true;
  const s = soalGame[idx];
  const salahan = [...document.querySelectorAll(".opsi")].filter((b) => b.dataset.nilai !== s.jawaban);
  acak(salahan).slice(0, 2).forEach((b) => {
    b.classList.add("hilang");
    b.disabled = true;
  });
  bunyi(520, 0.12);
}

function tampilHasil() {
  hentikanMusik();
  const total = soalGame.length;
  const persen = Math.round((jmlBenar / total) * 100);

  let predikat = "Terus Semangat Belajar!";
  let emoji = "📚";
  if (persen >= 90) { predikat = "Kuis Master Sejati!"; emoji = "🏆"; }
  else if (persen >= 75) { predikat = "Hebat, Pintar Sekali!"; emoji = "🌟"; }
  else if (persen >= 60) { predikat = "Bagus, Tingkatkan Lagi!"; emoji = "👍"; }
  else if (persen >= 40) { predikat = "Lumayan, Ayo Belajar Lagi!"; emoji = "💪"; }

  $("emoji-hasil").textContent = emoji;
  $("predikat").textContent = predikat;
  $("skor-akhir").textContent = skor;
  $("jml-benar").textContent = jmlBenar;
  $("jml-salah").textContent = jmlSalah;
  $("persen").textContent = persen + "%";
  $("progres").style.width = "100%";

  const terbaikLama = ambilSkorTerbaik();
  if (skor > terbaikLama) {
    localStorage.setItem("kuisMasterTerbaik", skor);
    $("rekor").textContent = "🎉 Rekor baru!";
  } else {
    $("rekor").textContent = `Skor terbaik kamu: ${terbaikLama}`;
  }

  const daftar = $("daftar-tinjau");
  daftar.innerHTML = "";
  riwayat.forEach((r, i) => {
    const div = document.createElement("div");
    div.className = "item-tinjau" + (r.benar ? "" : " x");
    const judul = document.createElement("b");
    judul.textContent = `${i + 1}. ${r.tanya}`;
    const isi = document.createElement("span");
    isi.textContent = r.benar
      ? `✅ ${r.jawaban}`
      : `❌ Jawabanmu: ${r.dipilih === null ? "(waktu habis)" : r.dipilih} | Benar: ${r.jawaban}`;
    div.append(judul, isi);
    daftar.appendChild(div);
  });

  bunyi(784, 0.2);
  setTimeout(() => bunyi(988, 0.3), 200);
  tampilLayar("layar-hasil");
}

function keMenu() {
  hentikanMusik();
  clearInterval(timer);
  $("skor-terbaik").textContent = ambilSkorTerbaik();
  tampilLayar("layar-utama");
}

// ===================== MUSIK LATAR =====================
let musikAktif = true;
let musikTimer = null;
let langkahMusik = 0;
const MELODI = [523, 659, 784, 659, 587, 698, 880, 698, 523, 659, 784, 1047, 988, 784, 659, 587];
const BAS = [131, 147, 131, 196];

function notaMusik(frek, durasi, tipe, vol) {
  audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = tipe;
  osc.frequency.value = frek;
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  gain.gain.setValueAtTime(vol, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + durasi);
  osc.start();
  osc.stop(audioCtx.currentTime + durasi);
}

function mulaiMusik() {
  if (!musikAktif || musikTimer) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
  } catch (e) { return; }
  langkahMusik = 0;
  musikTimer = setInterval(() => {
    try {
      notaMusik(MELODI[langkahMusik % MELODI.length], 0.25, "triangle", 0.05);
      if (langkahMusik % 4 === 0) {
        notaMusik(BAS[(langkahMusik / 4) % BAS.length], 0.5, "sine", 0.06);
      }
    } catch (e) { /* abaikan */ }
    langkahMusik++;
  }, 300);
}

function hentikanMusik() {
  clearInterval(musikTimer);
  musikTimer = null;
}

// ===================== EVENT =====================
$("btn-mulai").addEventListener("click", mulaiGame);
$("btn-aturan").addEventListener("click", () => tampilLayar("layar-aturan"));
$("btn-kembali").addEventListener("click", keMenu);
$("btn-lanjut").addEventListener("click", lanjut);
$("btn-bantuan").addEventListener("click", pakaiBantuan);
$("btn-ulang").addEventListener("click", mulaiGame);
$("btn-menu").addEventListener("click", keMenu);
$("btn-suara").addEventListener("click", () => {
  suaraAktif = !suaraAktif;
  $("btn-suara").textContent = suaraAktif ? "🔊" : "🔇";
});
$("btn-musik").addEventListener("click", () => {
  musikAktif = !musikAktif;
  $("btn-musik").textContent = musikAktif ? "🎵" : "🔕";
  if (musikAktif && $("layar-game").classList.contains("aktif")) mulaiMusik();
  else hentikanMusik();
});

// jawab dengan keyboard (1-4) dan Enter untuk lanjut
document.addEventListener("keydown", (e) => {
  if (!$("layar-game").classList.contains("aktif")) return;
  if (e.key >= "1" && e.key <= "4" && !terkunci) {
    const tombol = document.querySelectorAll(".opsi")[parseInt(e.key, 10) - 1];
    if (tombol && !tombol.classList.contains("hilang")) tombol.click();
  } else if (e.key === "Enter" && terkunci) {
    lanjut();
  }
});

// ===================== INISIALISASI =====================
$("total-soal").textContent = BANK.length;
$("skor-terbaik").textContent = ambilSkorTerbaik();