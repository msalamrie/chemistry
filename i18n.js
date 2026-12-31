// Pilihan bahasa: Indonesia (bawaan) atau English
const LANG = localStorage.getItem('lang') === 'en' ? 'en' : 'id';
const T = (id, en) => LANG === 'en' ? en : id;
document.documentElement.lang = LANG;

// Urut sesuai nomor atom
const NAMA = 'Hidrogen Helium Litium Berilium Boron Karbon Nitrogen Oksigen Fluorin Neon Natrium Magnesium Aluminium Silikon Fosforus Belerang Klorin Argon Kalium Kalsium Skandium Titanium Vanadium Kromium Mangan Besi Kobalt Nikel Tembaga Seng Galium Germanium Arsenik Selenium Bromin Kripton Rubidium Stronsium Itrium Zirkonium Niobium Molibdenum Teknesium Rutenium Rodium Paladium Perak Kadmium Indium Timah Antimon Telurium Iodin Xenon Sesium Barium Lantanum Serium Praseodimium Neodimium Prometium Samarium Europium Gadolinium Terbium Disprosium Holmium Erbium Tulium Iterbium Lutesium Hafnium Tantalum Wolfram Renium Osmium Iridium Platina Emas Raksa Talium Timbal Bismut Polonium Astatin Radon Fransium Radium Aktinium Torium Protaktinium Uranium Neptunium Plutonium Amerisium Kurium Berkelium Kalifornium Einsteinium Fermium Mendelevium Nobelium Lawrensium Rutherfordium Dubnium Seaborgium Bohrium Hasium Meitnerium Darmstadtium Roentgenium Kopernisium Nihonium Flerovium Moskovium Livermorium Tenesin Oganeson Ununennium'.split(' ');
const localize = list => list.map(e => ({...e, en: e.name, name: LANG === 'en' ? e.name : NAMA[e.number - 1] || e.name}));

const KATEGORI = {
  'actinide':'aktinida', 'lanthanide':'lantanida', 'alkali metal':'logam alkali',
  'alkaline earth metal':'logam alkali tanah', 'diatomic nonmetal':'nonlogam diatomik',
  'polyatomic nonmetal':'nonlogam poliatomik', 'metalloid':'metaloid', 'noble gas':'gas mulia',
  'post transition metal':'logam pascatransisi', 'transition metal':'logam transisi',
  'unknown, but predicted to be an alkali metal':'belum diketahui, diperkirakan logam alkali',
  'unknown, predicted to be noble gas':'belum diketahui, diperkirakan gas mulia',
  'unknown, probably metalloid':'belum diketahui, mungkin metaloid',
  'unknown, probably post transition metal':'belum diketahui, mungkin logam pascatransisi',
  'unknown, probably transition metal':'belum diketahui, mungkin logam transisi'
};
const C = cat => {
  const key = (cat || '').toLowerCase().replace(/-/g, ' ').trim();
  return LANG === 'en' ? key : KATEGORI[key] || key;
};

// Teks tetap di HTML
const EN = {
  'Tabel Periodik Unsur':'Periodic Table of Elements', 'Bersihkan':'Clear', 'Mode Terang':'Light Mode',
  'Main Game':'Play Games', 'Tutup':'Close', 'Daftar Game Kimia':'Chemistry Games',
  'Kembali ke Tabel':'Back to Table', 'Kembali':'Back', 'Tebak Unsur':'Guess the Element',
  'Cocokkan Unsur':'Match the Elements', 'Quiz Cepat':'Speed Quiz', 'Tebak Kategori':'Guess the Category',
  'Susun Tabel Periodik':'Build the Periodic Table', 'Mainkan':'Play',
  'Jawab pertanyaan tentang simbol, nomor atom, dan nama unsur.':'Answer questions about symbols, atomic numbers, and element names.',
  'Cocokkan nama dan simbol unsur dengan benar!':'Match element names with their symbols!',
  'Jawab sebanyak mungkin pertanyaan dalam 60 detik!':'Answer as many questions as you can in 60 seconds!',
  'Pilih kategori yang benar untuk setiap unsur.':'Pick the right category for each element.',
  'Tempatkan unsur di posisi yang benar dalam tabel kosong.':'Place each element in the right spot on an empty table.',
  'Memuat soal...':'Loading question...', 'Periksa':'Check', 'Soal Berikutnya':'Next Question',
  'Skor:':'Score:', 'Skor':'Score', 'Waktu:':'Time:', 'Mulai':'Start', 'Mulai Ulang':'Restart',
  'Tekan “Mulai” untuk memulai!':'Press “Start” to begin!', 'Benar:':'Correct:', '| Salah:':'| Wrong:',
  '| Total:':'| Total:', 'Mode Mudah (10 Unsur)':'Easy Mode (10 Elements)', 'Mode Lengkap (118 Unsur)':'Full Mode (118 Elements)',
  'Seret simbol ke kotaknya, atau ketuk simbol lalu ketuk kotak.':'Drag a symbol to its box, or tap a symbol and then a box.'
};
if(LANG === 'en'){
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for(let node; (node = walk.nextNode());){
    const text = node.textContent.trim().replace(/^[^\p{L}|]+/u, '');
    if(EN[text]) node.textContent = node.textContent.replace(text, EN[text]);
  }
  const set = (sel, prop, value) => document.querySelectorAll(sel).forEach(el => el[prop] = value);
  set('#searchInput', 'placeholder', 'Search: H / Hydrogen / 1');
  set('#answerInput', 'placeholder', 'Type your answer...');
  set('.panel > p', 'innerHTML', 'Match each <b>element name</b> with its <b>symbol</b>!');
  set('.site-footer small', 'textContent', 'Interactive chemistry learning');
  set('footer.site-footer:not(:has(small))', 'textContent', '© 2025 Interactive Chemistry Games');
  document.title = 'Chemistry: ' + (document.querySelector('h1')?.textContent.trim() || '');
}

const langBtn = document.createElement('button');
langBtn.id = 'lang';
langBtn.textContent = T('🌐 English', '🌐 Indonesia');
langBtn.onclick = () => { localStorage.setItem('lang', T('en', 'id')); location.reload(); };
document.body.append(langBtn);
