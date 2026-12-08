const $ = (id) => document.getElementById(id);
const som = (n) =>
  `${Number(n).toLocaleString("ru-RU").replace(/,/g, " ")} so‘m`;
const svg = (d) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">${d}</svg>`;
const KEY = "kitobxon_store_v4";

const MOTIFS = [
  '<circle cx="12" cy="12" r="9"/><path d="M12 3v18M3 12h18M6.5 6.5l11 11"/>',
  '<path d="M20 4c-6 1-11 6-13 13l-3 3M9 15l5-5M14 5l5 5"/>',
  '<path d="M4 20h16M6 20V11a6 6 0 0 1 12 0v9M12 5V2"/>',
  '<circle cx="12" cy="12" r="8"/><path d="M12 4l2.5 5.5L20 12l-5.5 2.5L12 20l-2.5-5.5L4 12l5.5-2.5z"/>',
  '<path d="M4 19h16M7 19V9l5-5 5 5v10M10 19v-5h4v5"/>',
  '<path d="M12 21c4.5-3 7-7 7-11a7 7 0 1 0-14 0c0 4 2.5 8 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 12h16M12 4v16"/>',
  '<path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/>',
  '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1"/>',
  '<path d="M6 3h12v18l-6-4-6 4V3z"/><path d="M9 8h6M9 12h4"/>',
];
const mkPages = (t, a, g) => [
  [
    `«${t}» asarining ilk bobida ${a} o‘quvchini ${g.toLowerCase()} olamidagi nozik ruhiy izlanishlar, qadimiy xotiralar va hayotiy savollar qarshisiga olib chiqadi.`,
    `Har bir sahifa sokin ohangda, ortiqcha bezaklarsiz, faqat jonli manzara va aniq fikrlar orqali ochilib boradi.`,
  ],
  [
    `Ikkinchi bo‘limda voqealar rivoji kutilmagan burilish oladi: qahramonlar tanlov oldida turib, o‘z davrining vijdon mezoni bilan yuzma-yuz kelishadi.`,
    `Kitobning ushbu nashri 90 grammli krem ofset qog‘oziga tushirilgan bo‘lib, uzoq mutolaada ko‘zni toliqtirmaydi.`,
  ],
  [
    `Xotima qismida barcha tarqoq satrlar yagona mazmun tuguniga yig‘iladi va kitobxonda uzoq vaqt o‘ylab yuradigan teran taassurot qoldiradi.`,
    `Nashr so‘ngida muallif izohlari, tarixiy sanalar va qo‘shimcha adabiyotlar ro‘yxati ilova qilingan.`,
  ],
];

const BOOKS = [
  {
    id: "bk1",
    genre: "O‘zbek Nasri",
    title: "Samarqand Soylari",
    author: "Abdulla Qahhorov",
    pages: 344,
    year: 2026,
    isbn: "978-9943-812-01",
    hardPrice: 125000,
    spine: "#6D141F",
    why: "XX asr boshidagi uyg‘onish ruhi va insoniy matonat haqidagi teran nasr.",
    quote: "«Kitob — avlodlar bir-biriga qoldiradigan eng sodiq chiroqdir.»",
    img: "images/book_cover_jadid_prose_1796487136404.jpg",
    pagesText: [
      [
        "Tong saharda Zarafshon bo‘yidagi tolzorlar orasidan ko‘tarilgan salqin tuman eski g‘ishtin devorlar ustiga ohista yoyilar edi. Mahalla boshidagi choyxonada samovar hali qaynamagan, faqat mis choynaklar yonida taxlangan gazetalar shamolda shitirlardi.",
        "Mirzo Bobur ko‘chasidagi bosmaxona eshigi ochilganda ichkaridan yangi bosma siyoh va quruq qog‘ozning tanish hidi taraldi.",
      ],
      [
        "Bosma mashinasining birinchi varag‘i chiqqanda ustoz Qo‘chqorov ko‘zoynagini artib, harflarning qirrasini sinchiklab ko‘zdan kechirdi. Har bir nuqta va vergul o‘z o‘rnida, qog‘oz tolasiga aniq botgan edi.",
        "Tashqarida esa aravakashlar va talabalar yangi kitob chiqishini sabrsizlik bilan kutib turishardi.",
      ],
      [
        "Kechga yaqin shahar bog‘idagi chinorlar tagida odamlar qo‘lma-qo‘l o‘qiyotgan ilk nusxalar ko‘rina boshladi. Bu shunchaki hikoyalar to‘plami emas, balki butun bir avlodning xotirasi va uyg‘onish sahifasi edi.",
        "Har bir satr ortida Samarqandning qadimiy sukunati va ertangi kun umidi yashirin edi.",
      ],
    ],
  },
  {
    id: "bk2",
    genre: "Tarix va Meros",
    title: "Karvon Yo‘llari Xaritasi",
    author: "Akmal Saidov",
    pages: 480,
    year: 2025,
    isbn: "978-9943-812-14",
    hardPrice: 165000,
    spine: "#262422",
    why: "14 ta ilk bor nashr qilingan arxiv xaritalari va karvonsaroy kundaliklari.",
    quote: "«Tarix sanalar jadvali emas, qumga yozilgan karvon izlaridir.»",
    img: "images/book_cover_silk_road_history_1796487136939.jpg",
  },
  {
    id: "bk3",
    genre: "Dizayn va Fikr",
    title: "Matn va Bo‘shliq Arxitekturasi",
    author: "Kamola Nurmatova",
    pages: 276,
    year: 2026,
    isbn: "978-9943-812-28",
    hardPrice: 140000,
    spine: "#7C542B",
    why: "Sharq xattotligi nisbatlari va zamonaviy sahifa dizayni haqida qo‘llanma.",
    quote: "«Oq bo‘shliq — fikr nafas oladigan me’moriy maydondir.»",
    img: "images/book_cover_architecture_essays_1796487136899.jpg",
  },
  {
    id: "bk4",
    genre: "She’riyat",
    title: "Tungi Bog‘lar Devoni",
    author: "Mohira Yunusova",
    pages: 218,
    year: 2025,
    isbn: "978-9943-812-35",
    hardPrice: 110000,
    spine: "#1B2D44",
    why: "Oltin hoshiyali muqova va ipak xatcho‘pli lirik she’rlar to‘plami.",
    quote:
      "«So‘z yurakdagi eng nozik rishta — uni chin dildan o‘qigan anglar.»",
    img: "images/book_cover_night_poetry_1796487137634.jpg",
  },
  {
    id: "bk5",
    genre: "Tarix va Meros",
    title: "Zumrad Sahro Karvonlari",
    author: "Dilshod Karimiy",
    pages: 412,
    year: 2026,
    isbn: "978-9943-812-41",
    hardPrice: 178000,
    spine: "#184A3B",
    why: "Markaziy Osiyo savdo yo‘llari va qadimiy rabotlar tarixi.",
    quote: "«Har bir karvon o‘zi bilan shaharlar madaniyatini olib yurgan.»",
    img: "images/book_cover_jade_desert_history_1796574002179.jpg",
  },
  {
    id: "bk6",
    genre: "O‘zbek Nasri",
    title: "Sokin To‘lqin Qissasi",
    author: "Nodira Hamidova",
    pages: 294,
    year: 2026,
    isbn: "978-9943-812-49",
    hardPrice: 118000,
    spine: "#9A462B",
    why: "Daryo bo‘yidagi kichik qishloq va unutilmas muhabbat qissasi.",
    quote: "«Sokin suvlar ostida ham ulkan oqimlar yashirin bo‘ladi.»",
    img: "images/book_cover_terracotta_novel_1796574002310.jpg",
  },
  {
    id: "bk7",
    genre: "Tarix va Meros",
    title: "Samo Xaritalari Atlasi",
    author: "Ulug‘bek Mirzayev",
    pages: 520,
    year: 2025,
    isbn: "978-9943-812-52",
    hardPrice: 195000,
    spine: "#16386E",
    why: "Samarqand rasadxonasi jadvallari va yulduzlar ilmi merosi.",
    quote: "«Osmon sirini o‘qigan inson yerda adashmaydi.»",
    img: "images/book_cover_cobalt_astronomy_1796574004094.jpg",
  },
  {
    id: "bk8",
    genre: "Dizayn va Fikr",
    title: "Me’moriy Shakl va Chiziq",
    author: "Timur Alimov",
    pages: 310,
    year: 2026,
    isbn: "978-9943-812-63",
    hardPrice: 154000,
    spine: "#57524A",
    why: "Geometrik naqshlar, proporsiyalar va zamonaviy fazo falsafasi.",
    quote: "«Chiziq — fikrning qog‘ozdagi eng halol izidir.»",
    img: "images/book_cover_ivory_calligraphy_1796574004307.jpg",
  },
  {
    id: "bk9",
    genre: "She’riyat",
    title: "Binafsha Shamdon G‘azallari",
    author: "Zulfiya Raufova",
    pages: 240,
    year: 2026,
    isbn: "978-9943-812-70",
    hardPrice: 129000,
    spine: "#421A3C",
    why: "Sham yorug‘ida yozilgan mumtoz ohangdagi she’riy turkum.",
    quote: "«Sham so‘nsa ham, uning nurida bitilgan bayt o‘chmaydi.»",
    img: "images/book_cover_plum_ghazals_1796574003889.jpg",
  },
  {
    id: "bk10",
    genre: "Dizayn va Fikr",
    title: "Aql va Mezon Hoshiyalari",
    author: "Sardor Bobojonov",
    pages: 288,
    year: 2025,
    isbn: "978-9943-812-77",
    hardPrice: 132000,
    spine: "#A66E23",
    why: "Mantiq, tanqidiy tafakkur va ijodiy qarorlar haqida esselar.",
    quote: "«Mezon yo‘q joyda eng baland bino ham omonat turadi.»",
    img: "images/book_cover_saffron_essays_1796574004785.jpg",
  },
  {
    id: "bk11",
    genre: "O‘zbek Nasri",
    title: "Chinor Ostidagi Maktublar",
    author: "Otabek Sulaymonov",
    pages: 262,
    year: 2025,
    isbn: "978-9943-812-81",
    hardPrice: 96000,
    spine: "#1B3B2B",
    motif: 1,
    why: "Yillar o‘tib topilgan xatlar orqali ochiladigan oilaviy solnoma.",
    quote: "«Yozilgan har bir maktub — vaqtdan saqlab qolingan ovozdir.»",
  },
  {
    id: "bk12",
    genre: "O‘zbek Nasri",
    title: "Qizil Anor Hidi",
    author: "Malika Toshmatova",
    pages: 308,
    year: 2026,
    isbn: "978-9943-812-84",
    hardPrice: 108000,
    spine: "#7A1C24",
    motif: 5,
    why: "Farg‘ona bog‘lari va bolalik xotiralari haqida iliq roman.",
    quote: "«Vatan eng avvalo bolalikdagi bog‘ va non hididan boshlanadi.»",
  },
  {
    id: "bk13",
    genre: "O‘zbek Nasri",
    title: "Toshkent Tonglari",
    author: "Rustam Ismoilov",
    pages: 356,
    year: 2024,
    isbn: "978-9943-812-88",
    hardPrice: 115000,
    spine: "#2D2926",
    motif: 2,
    why: "Eski shahar mahallalari va zamonaviy taqdirlar kesishgan hikoyalar.",
    quote: "«Har bir tor ko‘cha ortida butun bir roman yashaydi.»",
  },
  {
    id: "bk14",
    genre: "Tarix va Meros",
    title: "Buxoro Gumbazlari Sirlari",
    author: "Javohir Murodov",
    pages: 448,
    year: 2026,
    isbn: "978-9943-812-90",
    hardPrice: 185000,
    spine: "#222B4A",
    motif: 4,
    why: "Qadimiy madrasalar, g‘isht terish san’ati va me’morlar risolalari.",
    quote: "«Tosh va g‘ishtga ko‘chgan duo asrlar osha sukut saqlaydi.»",
  },
  {
    id: "bk15",
    genre: "Tarix va Meros",
    title: "Xiva Minorasi Yilnomasi",
    author: "Gulnora Azizova",
    pages: 390,
    year: 2025,
    isbn: "978-9943-812-92",
    hardPrice: 160000,
    spine: "#6E4B23",
    motif: 0,
    why: "Ichan Qal’a qo‘lyozmalari va Xorazm xonligi kutubxona tarixi.",
    quote: "«Minora soyasi tushgan joyda tarixning jonli sahifasi boshlanadi.»",
  },
  {
    id: "bk16",
    genre: "Dizayn va Fikr",
    title: "Xattotlik va Qalam Ritmi",
    author: "Farhod Zokirov",
    pages: 232,
    year: 2026,
    isbn: "978-9943-812-94",
    hardPrice: 146000,
    spine: "#2B3942",
    motif: 9,
    why: "Suls va nasta’liq xatlari hamda qamish qalam kesish sirlari.",
    quote: "«Qalam uchi egilmasa, harfning qaddi ham tik chiqmaydi.»",
  },
  {
    id: "bk17",
    genre: "Dizayn va Fikr",
    title: "Shahar va Sukunat Makoni",
    author: "Saida Qosimova",
    pages: 268,
    year: 2025,
    isbn: "978-9943-812-96",
    hardPrice: 138000,
    spine: "#7C3A28",
    motif: 6,
    why: "Zamonaviy shaharsozlikda hovli, soya va sokin kutubxona dizayni.",
    quote:
      "«Haqiqiy shahar shovqini bilan emas, sukunat maskani bilan go‘zal.»",
  },
  {
    id: "bk18",
    genre: "She’riyat",
    title: "Kuzgi Barglar Ruboiylari",
    author: "Behzod Xolmatov",
    pages: 184,
    year: 2024,
    isbn: "978-9943-812-97",
    hardPrice: 92000,
    spine: "#3C462A",
    motif: 7,
    why: "Kuz fasli, umr falsafasi va qisqa lo‘nda ruboiylar majmuasi.",
    quote: "«To‘rt qatorga sig‘gan hikmat ba’zan ming sahifadan og‘ir keladi.»",
  },
  {
    id: "bk19",
    genre: "She’riyat",
    title: "Yulduzli Hovuz Navolari",
    author: "Sevara Nazarova",
    pages: 204,
    year: 2026,
    isbn: "978-9943-812-98",
    hardPrice: 104000,
    spine: "#16243B",
    motif: 3,
    why: "Musiqiy vazn va nozik tuyg‘ularga boy zamonaviy she’riyat.",
    quote: "«Qalb torini chertgan har bitta misra qo‘shiqqa aylanadi.»",
  },
  {
    id: "bk20",
    genre: "She’riyat",
    title: "Oqshom Quyoshi Qasidasi",
    author: "Azizbek Rahmonov",
    pages: 226,
    year: 2026,
    isbn: "978-9943-812-99",
    hardPrice: 112000,
    spine: "#46223C",
    motif: 8,
    why: "Umid, vaqt qadri va nur haqidagi falsafiy doston hamda she’rlar.",
    quote: "«Botayotgan quyosh ham ertangi tongning ilk va’dasidir.»",
  },
].map((b) => ({
  ...b,
  pagesText: b.pagesText || mkPages(b.title, b.author, b.genre),
}));
const MOODS = [
  {
    id: "bk1",
    label: "Chuqur tafakkur",
    ico: '<path d="M12 2a7 7 0 0 1 7 7c0 2.5-1.3 4.6-3 6v3H8v-3c-1.7-1.4-3-3.5-3-6a7 7 0 0 1 7-7z"/><path d="M9 21h6"/>',
  },
  {
    id: "bk5",
    label: "Tarixiy sayohat",
    ico: '<circle cx="12" cy="12" r="9"/><path d="M16.2 7.8l-2.4 6.4-6.4 2.4 2.4-6.4 6.4-2.4z"/>',
  },
  {
    id: "bk8",
    label: "Estetik ilhom",
    ico: '<path d="M3 21h18M5 21V7l7-4 7 4v14"/>',
  },
  {
    id: "bk9",
    label: "Sokin oqshom",
    ico: '<path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/>',
  },
];
const saved = (() => {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "null");
  } catch {
    return null;
  }
})();
const validId = (id) => BOOKS.some((b) => b.id === id);
const state = {
  deckIdx: 0,
  moodBook: "bk1",
  genre: "Barchasi",
  search: "",
  sort: "featured",
  activeBook: "bk1",
  page: 0,
  fontSize: 17,
  rTheme: "paper",
  promo: "",
  sec: 0,
  timer: null,
  bookmarks: Array.isArray(saved?.bookmarks)
    ? saved.bookmarks.filter(validId)
    : ["bk1"],
  cart: Array.isArray(saved?.cart)
    ? saved.cart
        .filter((c) => validId(c?.id))
        .map((c) => ({ id: c.id, qty: Math.max(1, Number(c.qty) || 1) }))
    : [{ id: "bk1", qty: 1 }],
};
const save = () => {
  try {
    localStorage.setItem(
      KEY,
      JSON.stringify({ bookmarks: state.bookmarks, cart: state.cart }),
    );
  } catch {
    return;
  }
};
const toast = (m) => {
  const el = $("toastMsg");
  el.textContent = m;
  el.classList.remove("hidden");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.add("hidden"), 2400);
};
const coverVisual = (b) =>
  b.img
    ? `<img src="${b.img}" referrerpolicy="no-referrer" alt="${b.title}" />`
    : `<div class="cloth-cover" style="background:${b.spine};"><div class="cloth-frame"><span class="font-mono" style="font-size:10px;color:#FDE68A;">${b.year}</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" class="cloth-svg">${MOTIFS[b.motif || 0]}</svg><div><div class="font-display cloth-title">${b.title}</div><div class="cloth-author">${b.author}</div></div></div></div>`;
let actx = null;
const chime = (f = 540, d = 0.06) => {
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    if (actx.state === "suspended") actx.resume();
    const o = actx.createOscillator(),
      g = actx.createGain();
    o.frequency.value = f;
    g.gain.setValueAtTime(0.04, actx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, actx.currentTime + d);
    o.connect(g);
    g.connect(actx.destination);
    o.start();
    o.stop(actx.currentTime + d);
  } catch {
    return;
  }
};

function runLoader() {
  const el = $("loader"),
    dur = 3400,
    t0 = performance.now();
  el.classList.remove("hidden", "is-done");
  document.body.style.overflow = "hidden";
  let done = false;
  const finish = () => {
    if (done) return;
    done = true;
    $("loaderBar").style.width = "100%";
    $("loaderPct").textContent = "100%";
    $("loaderArc").style.strokeDashoffset = "0";
    setTimeout(() => {
      el.classList.add("is-done");
      document.body.style.overflow = "";
      setTimeout(() => {
        if (el.classList.contains("is-done")) el.classList.add("hidden");
      }, 1050);
    }, 280);
  };
  $("skipLoaderBtn").onclick = () => {
    done = true;
    el.classList.add("is-done", "hidden");
    document.body.style.overflow = "";
  };
  setTimeout(finish, dur + 400);
  const step = (now) => {
    if (done) return;
    const raw = Math.min(1, (now - t0) / dur),
      eased = 1 - Math.pow(1 - raw, 2.2),
      p = Math.round(eased * 100);
    $("loaderBar").style.width = `${p}%`;
    $("loaderPct").textContent = `${p}%`;
    $("loaderArc").style.strokeDashoffset = String(
      Math.round(603 * (1 - eased)),
    );
    if (p < 28)
      $("loaderStage").textContent = "01. Qo‘lyozma va shrift tanlanmoqda...";
    else if (p < 58)
      $("loaderStage").textContent = "02. Qog‘oz tolasiga siyoh singmoqda...";
    else if (p < 88)
      $("loaderStage").textContent = "03. Qattiq muqova va oltin zarhal...";
    else $("loaderStage").textContent = "04. Mutolaa zali ochilmoqda...";
    if (raw < 1) requestAnimationFrame(step);
    else finish();
  };
  requestAnimationFrame(step);
}
function renderDeck() {
  const deck = BOOKS.slice(0, 4),
    n = deck.length;
  $("heroDeck").innerHTML = deck
    .map(
      (b, i) =>
        `<div class="deck-card" data-pos="${(i - state.deckIdx + n) % n}" data-di="${i}"><img src="${b.img}" referrerpolicy="no-referrer" alt="${b.title}" /></div>`,
    )
    .join("");
  const cur = deck[state.deckIdx % n];
  $("deckGenre").textContent = `${cur.genre} · ${som(cur.hardPrice)}`;
  $("deckTitle").textContent = cur.title;
  $("deckBuyBtn").onclick = () => {
    changeBag(cur.id, 1);
    $("cartDrawer").classList.remove("hidden");
  };
  $("heroDeck")
    .querySelectorAll("[data-di]")
    .forEach((c) => {
      c.onclick = () => {
        state.deckIdx = Number(c.dataset.di);
        chime(460, 0.05);
        renderDeck();
      };
    });
}
function renderShelfMood() {
  $("moodButtons").innerHTML = MOODS.map(
    (m) =>
      `<button type="button" class="mood-btn ${state.moodBook === m.id ? "active" : ""}" data-md="${m.id}">${svg(m.ico)}<span>${m.label}</span></button>`,
  ).join("");
  $("moodButtons")
    .querySelectorAll("[data-md]")
    .forEach((b) => {
      b.onclick = () => {
        state.moodBook = b.dataset.md;
        chime(520, 0.06);
        renderShelfMood();
      };
    });
  const rec = BOOKS.find((x) => x.id === state.moodBook) || BOOKS[0];
  $("moodRecommendation").innerHTML =
    `<div><span class="font-mono" style="font-size:11px;color:var(--burgundy);">Tavsiya · ${rec.genre}</span><strong class="font-display" style="display:block;font-size:22px;line-height:1.1;margin-top:2px;">${rec.title}</strong><p style="font-size:13px;color:var(--muted);margin-top:4px;">${rec.why}</p></div><button type="button" id="moodReadBtn" class="btn-burgundy" style="min-height:40px;padding:0 16px;font-size:13px;">O‘qib ko‘rish</button>`;
  $("moodReadBtn").onclick = () => {
    state.activeBook = rec.id;
    state.page = 0;
    renderReader(true);
    $("mutolaa").scrollIntoView({ behavior: "smooth" });
  };
  $("shelfSpines").innerHTML = BOOKS.map(
    (b) =>
      `<button type="button" class="spine-vol ${b.id === state.moodBook ? "is-picked" : ""}" data-sp="${b.id}" style="width:${Math.max(36, Math.round(b.pages / 9))}px;background:${b.spine};"><span class="spine-band"></span><span class="font-display spine-title">${b.title}</span><span class="font-mono spine-yr">${b.year}</span></button>`,
  ).join("");
  $("shelfSpines")
    .querySelectorAll("[data-sp]")
    .forEach((s) => {
      s.onclick = () => {
        state.moodBook = s.dataset.sp;
        state.activeBook = s.dataset.sp;
        state.page = 0;
        chime(500, 0.05);
        renderShelfMood();
        renderReader(true);
      };
    });
}
function renderCatalog() {
  const genres = [
    "Barchasi",
    "O‘zbek Nasri",
    "Tarix va Meros",
    "Dizayn va Fikr",
    "She’riyat",
  ];
  $("genreTabs").innerHTML = genres
    .map(
      (g) =>
        `<button type="button" class="tab-btn ${state.genre === g ? "active" : ""}" data-g="${g}">${g} (${g === "Barchasi" ? BOOKS.length : BOOKS.filter((b) => b.genre === g).length})</button>`,
    )
    .join("");
  $("genreTabs")
    .querySelectorAll("[data-g]")
    .forEach((b) => {
      b.onclick = () => {
        state.genre = b.dataset.g;
        renderCatalog();
      };
    });
  let list = BOOKS.filter(
    (b) =>
      (state.genre === "Barchasi" || b.genre === state.genre) &&
      `${b.title} ${b.author} ${b.isbn}`
        .toLowerCase()
        .includes(state.search.trim().toLowerCase()),
  );
  if (state.sort === "price-asc")
    list = [...list].sort((a, b) => a.hardPrice - b.hardPrice);
  if (state.sort === "price-desc")
    list = [...list].sort((a, b) => b.hardPrice - a.hardPrice);
  $("booksGrid").innerHTML = list.length
    ? list
        .map((b) => {
          const savedBm = state.bookmarks.includes(b.id),
            inBag = state.cart.find((c) => c.id === b.id);
          return `<article class="book-card"><div class="book-cover-box">${coverVisual(b)}<button type="button" class="bookmark-fab ${savedBm ? "is-saved" : ""}" data-bm="${b.id}" aria-label="Xatcho‘pga saqlash">${svg('<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>')}</button></div><div class="book-info"><div class="book-meta">${b.genre} · <span class="font-mono">${b.pages} bet</span></div><h3 class="font-display book-title">${b.title}</h3><p class="book-author">${b.author}</p><div class="book-foot"><strong class="font-mono book-price">${som(b.hardPrice)}</strong><div class="book-actions-inline"><button type="button" class="excerpt-icon-btn" data-rd="${b.id}" aria-label="Parcha o‘qish">${svg('<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>')}</button>${inBag ? `<div class="qty-box"><button type="button" data-d="${b.id}">-</button><span class="font-mono">${inBag.qty}</span><button type="button" data-i="${b.id}">+</button></div>` : `<button type="button" class="btn-burgundy" data-add="${b.id}" style="min-height:38px;padding:6px 12px;font-size:12px;">Olish</button>`}</div></div></div></article>`;
        })
        .join("")
    : '<div style="grid-column:1/-1;padding:36px;text-align:center;color:var(--muted);">Qidiruv bo‘yicha kitob topilmadi.</div>';
  $("booksGrid")
    .querySelectorAll(".book-card")
    .forEach((card) => {
      const cov = card.querySelector(".book-cover-box");
      card.onmousemove = (e) => {
        const r = cov.getBoundingClientRect(),
          x = (e.clientX - r.left) / r.width,
          y = (e.clientY - r.top) / r.height;
        cov.style.setProperty("--rx", `${(0.5 - y) * 9}deg`);
        cov.style.setProperty("--ry", `${(x - 0.5) * 11}deg`);
        cov.style.setProperty("--gx", `${x * 100}%`);
        cov.style.setProperty("--gy", `${y * 100}%`);
      };
      card.onmouseleave = () => {
        cov.style.setProperty("--rx", "0deg");
        cov.style.setProperty("--ry", "0deg");
      };
    });
  $("booksGrid")
    .querySelectorAll("[data-bm]")
    .forEach((b) => {
      b.onclick = () => toggleBookmark(b.dataset.bm);
    });
  $("booksGrid")
    .querySelectorAll("[data-rd]")
    .forEach((b) => {
      b.onclick = () => {
        state.activeBook = b.dataset.rd;
        state.page = 0;
        renderReader(true);
        $("mutolaa").scrollIntoView({ behavior: "smooth" });
      };
    });
  $("booksGrid")
    .querySelectorAll("[data-add]")
    .forEach((b) => {
      b.onclick = () => changeBag(b.dataset.add, 1);
    });
  $("booksGrid")
    .querySelectorAll("[data-i]")
    .forEach((b) => {
      b.onclick = () => changeBag(b.dataset.i, 1);
    });
  $("booksGrid")
    .querySelectorAll("[data-d]")
    .forEach((b) => {
      b.onclick = () => changeBag(b.dataset.d, -1);
    });
}
function toggleBookmark(id) {
  const i = state.bookmarks.indexOf(id),
    bk = BOOKS.find((x) => x.id === id);
  if (i > -1) {
    state.bookmarks.splice(i, 1);
    toast(`${bk.title} xatcho‘pdan olindi`);
  } else {
    state.bookmarks.push(id);
    chime(660, 0.08);
    toast(`${bk.title} xatcho‘pga saqlandi`);
  }
  save();
  renderCatalog();
  renderBookmarks();
}
function changeBag(id, delta) {
  const bk = BOOKS.find((x) => x.id === id),
    idx = state.cart.findIndex((c) => c.id === id);
  if (idx === -1 && delta > 0) state.cart.push({ id, qty: 1 });
  else if (idx > -1) {
    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
  }
  save();
  renderCatalog();
  syncCart();
  if (delta > 0) {
    chime(600, 0.07);
    toast(`${bk.title} savatga qo‘shildi`);
  }
}
function renderReader(flip = false) {
  const bk = BOOKS.find((x) => x.id === state.activeBook) || BOOKS[0],
    totP = bk.pagesText.length;
  state.page = Math.max(0, Math.min(state.page, totP - 1));
  $("readerBookPicker").innerHTML = BOOKS.map(
    (b) =>
      `<button type="button" class="reader-pick-btn ${b.id === bk.id ? "active" : ""}" data-rb="${b.id}"><span>${b.genre}</span><strong>${b.title}</strong></button>`,
  ).join("");
  $("readerBookPicker")
    .querySelectorAll("[data-rb]")
    .forEach((b) => {
      b.onclick = () => {
        state.activeBook = b.dataset.rb;
        state.page = 0;
        chime(480, 0.05);
        renderReader(true);
      };
    });
  $("readerSpecsCard").innerHTML = [
    ["ISBN kodi", bk.isbn],
    ["Sahifalar", `${bk.pages} bet`],
    ["Nashr yili", `${bk.year}-yil`],
    ["Qog‘oz", "Krem ofset 90g"],
  ]
    .map(
      ([k, v]) =>
        `<div class="spec-cell"><span>${k}</span><strong class="font-mono">${v}</strong></div>`,
    )
    .join("");
  $("readerSheet").className = `open-book-spread theme-${state.rTheme}`;
  $("sheetGenre").textContent = `${bk.genre} · ${state.page + 1}-sahifa`;
  $("sheetTitle").textContent = bk.title;
  $("sheetAuthor").textContent = `Muallif: ${bk.author}`;
  $("sheetQuote").textContent = bk.quote;
  const ex = $("sheetExcerpt");
  ex.style.fontSize = `${state.fontSize}px`;
  ex.innerHTML = bk.pagesText[state.page].map((p) => `<p>${p}</p>`).join("");
  if (flip) {
    ex.classList.remove("is-flipping");
    void ex.offsetWidth;
    ex.classList.add("is-flipping");
  }
  $("pageIndicator").textContent = `${state.page + 1} / ${totP}-sahifa`;
  $("prevPageBtn").disabled = state.page === 0;
  $("nextPageBtn").disabled = state.page === totP - 1;
  $("copyQuoteBtn").onclick = () => {
    try {
      navigator.clipboard.writeText(`${bk.quote} — ${bk.title}`);
    } catch {}
    chime(700, 0.08);
    toast("Iqtibos nusxalandi");
  };
  $("sheetAddBtn").onclick = () => {
    changeBag(bk.id, 1);
    $("cartDrawer").classList.remove("hidden");
  };
}
function renderBookmarks() {
  $("heroSavedCount").textContent = `${state.bookmarks.length} ta xatcho‘p`;
  if (!state.bookmarks.length) {
    $("bookmarksWrap").innerHTML =
      '<div style="grid-column:1/-1;padding:30px;background:#fff;border:1px solid var(--border);border-radius:12px;color:var(--muted);">Hozircha xatcho‘pda kitob yo‘q.</div>';
    return;
  }
  $("bookmarksWrap").innerHTML = state.bookmarks
    .map((id) => {
      const b = BOOKS.find((x) => x.id === id);
      return `<div class="bm-card"><div><strong class="font-display" style="font-size:20px;">${b.title}</strong><span style="display:block;font-size:12px;color:var(--muted);">${b.author} · ${som(b.hardPrice)}</span></div><div style="display:flex;gap:6px;"><button type="button" class="btn-burgundy" data-ba="${b.id}" style="min-height:36px;padding:6px 12px;font-size:12px;">Savatga</button>`;
    })
    .join("");
  $("bookmarksWrap")
    .querySelectorAll("[data-ba]")
    .forEach((b) => {
      b.onclick = () => {
        changeBag(b.dataset.ba, 1);
        $("cartDrawer").classList.remove("hidden");
      };
    });
  $("bookmarksWrap")
    .querySelectorAll("[data-bd]")
    .forEach((b) => {
      b.onclick = () => toggleBookmark(b.dataset.bd);
    });
}
function syncCart() {
  $("cartBadge").textContent = String(
    state.cart.reduce((s, c) => s + c.qty, 0),
  );
  const sub = state.cart.reduce(
    (s, c) => s + BOOKS.find((x) => x.id === c.id).hardPrice * c.qty,
    0,
  );
  const disc = state.promo === "KITOB15" ? Math.round(sub * 0.15) : 0,
    net = sub - disc,
    pct = Math.min(100, Math.round((net / 300000) * 100));
  $("shipBarFill").style.width = `${pct}%`;
  $("shipBarLabel").textContent =
    net >= 300000
      ? "Bepul kuryer yetkazib berish faol!"
      : `Bepul yetkazishga yana ${som(300000 - net)} qoldi`;
  if (!state.cart.length) {
    $("cartItemsWrap").innerHTML =
      '<div style="text-align:center;padding:40px 14px;color:var(--muted);">Savatingiz bo‘sh. Katalogdan kitob tanlang.</div>';
    $("checkoutForm").classList.add("hidden");
    return;
  }
  $("checkoutForm").classList.remove("hidden");
  $("cartItemsWrap").innerHTML = state.cart
    .map((c, i) => {
      const b = BOOKS.find((x) => x.id === c.id),
        thumb = b.img
          ? `<img src="${b.img}" referrerpolicy="no-referrer" alt="${b.title}" />`
          : `<div class="cloth-mini" style="background:${b.spine};">${svg(MOTIFS[b.motif || 0])}</div>`;
      return `<div class="cart-book-row">${thumb}<div><strong style="font-size:14px;display:block;">${b.title}</strong><span style="font-size:12px;color:var(--muted);display:block;">${b.author}</span><span class="font-mono" style="font-size:13px;color:var(--burgundy);">${som(b.hardPrice * c.qty)}</span></div><div class="qty-box" style="height:34px;"><button type="button" data-cd="${i}">-</button><span class="font-mono">${c.qty}</span><button type="button" data-ci="${i}">+</button></div></div>`;
    })
    .join("");
  $("cartItemsWrap")
    .querySelectorAll("[data-ci]")
    .forEach((b) => {
      b.onclick = () => {
        state.cart[b.dataset.ci].qty += 1;
        save();
        syncCart();
        renderCatalog();
      };
    });
  $("cartItemsWrap")
    .querySelectorAll("[data-cd]")
    .forEach((b) => {
      b.onclick = () => {
        const i = Number(b.dataset.cd);
        if (--state.cart[i].qty <= 0) state.cart.splice(i, 1);
        save();
        syncCart();
        renderCatalog();
      };
    });
  const ship = net < 300000 ? 25000 : 0;
  $("cartTotalsBox").innerHTML =
    `<div class="tot-line"><span>Kitoblar:</span><span class="font-mono">${som(sub)}</span></div>${disc ? `<div class="tot-line" style="color:var(--burgundy);"><span>KITOB15 (-15%):</span><span class="font-mono">-${som(disc)}</span></div>` : ""}<div class="tot-line"><span>Yetkazib berish:</span><span class="font-mono">${ship ? som(ship) : "Bepul"}</span></div><div class="tot-line tot-main"><span>Jami to‘lov:</span><span class="font-mono">${som(net + ship)}</span></div>`;
}
function init() {
  runLoader();
  renderDeck();
  renderShelfMood();
  renderCatalog();
  renderReader();
  renderBookmarks();
  syncCart();
  const obs = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add("is-visible");
      }),
    { rootMargin: "80px" },
  );
  document
    .querySelectorAll(
      "main section .sec-head, .shelf-studio-grid, .open-book-spread",
    )
    .forEach((el) => {
      el.classList.add("reveal-ready");
      obs.observe(el);
    });
  window.addEventListener("scroll", () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    $("scrollTrack").style.width =
      h > 0 ? `${(window.scrollY / h) * 100}%` : "0%";
  });
  $("deckPrevBtn").onclick = () => {
    state.deckIdx = (state.deckIdx - 1 + 4) % 4;
    chime(430, 0.05);
    renderDeck();
  };
  $("deckNextBtn").onclick = () => {
    state.deckIdx = (state.deckIdx + 1) % 4;
    chime(500, 0.05);
    renderDeck();
  };
  $("bookSearchInput").oninput = (e) => {
    state.search = e.target.value;
    renderCatalog();
  };
  $("bookSortSelect").onchange = (e) => {
    state.sort = e.target.value;
    renderCatalog();
  };
  document.querySelectorAll("[data-fs]").forEach((b) => {
    b.onclick = () => {
      state.fontSize = Number(b.dataset.fs);
      document
        .querySelectorAll("[data-fs]")
        .forEach((x) => x.classList.toggle("active", x === b));
      renderReader();
    };
  });
  document.querySelectorAll("[data-rtheme]").forEach((b) => {
    b.onclick = () => {
      state.rTheme = b.dataset.rtheme;
      document
        .querySelectorAll("[data-rtheme]")
        .forEach((x) => x.classList.toggle("active", x === b));
      renderReader();
    };
  });
  $("prevPageBtn").onclick = () => {
    if (state.page > 0) {
      state.page -= 1;
      chime(420, 0.05);
      renderReader(true);
    }
  };
  $("nextPageBtn").onclick = () => {
    if (state.page < 2) {
      state.page += 1;
      chime(520, 0.05);
      renderReader(true);
    }
  };
  $("readTimerBtn").onclick = () => {
    if (state.timer) {
      clearInterval(state.timer);
      state.timer = null;
      $("readTimerVal").textContent =
        `${String(Math.floor(state.sec / 60)).padStart(2, "0")}:${String(state.sec % 60).padStart(2, "0")} · Davom`;
    } else {
      state.timer = setInterval(() => {
        state.sec += 1;
        $("readTimerVal").textContent =
          `${String(Math.floor(state.sec / 60)).padStart(2, "0")}:${String(state.sec % 60).padStart(2, "0")} · Faol`;
      }, 1000);
    }
  };
  $("openCartBtn").onclick = () => {
    syncCart();
    $("cartDrawer").classList.remove("hidden");
  };
  $("closeCartBtn").onclick = () => $("cartDrawer").classList.add("hidden");
  $("cartDrawer").onclick = (e) => {
    if (e.target.id === "cartDrawer") $("cartDrawer").classList.add("hidden");
  };
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") $("cartDrawer").classList.add("hidden");
  });
  $("applyPromoBtn").onclick = () => {
    state.promo = $("promoInput").value.trim().toUpperCase();
    syncCart();
    toast(
      state.promo === "KITOB15" ? "KITOB15 (-15%) faol" : "Promo-kod topilmadi",
    );
  };
  $("checkoutForm").onsubmit = (e) => {
    e.preventDefault();
    const nm = $("ordName").value.trim(),
      code = `KTB-${Math.floor(1000 + Math.random() * 8999)}`;
    state.cart = [];
    save();
    syncCart();
    renderCatalog();
    chime(740, 0.14);
    $("cartItemsWrap").innerHTML =
      `<div style="padding:24px;border:1px solid var(--burgundy);border-radius:12px;background:#FDF2F4;text-align:center;"><strong class="font-mono" style="color:var(--burgundy);display:block;">Buyurtma #${code}</strong><p style="margin-top:8px;font-size:13px;">Rahmat, ${nm}! Kitoblaringiz qadoqlash bo‘limiga yuborildi.</p></div>`;
  };
  $("replayLoaderBtn").onclick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    runLoader();
  };
  $("scrollTopBtn").onclick = () =>
    window.scrollTo({ top: 0, behavior: "smooth" });
}
if (document.readyState === "loading")
  document.addEventListener("DOMContentLoaded", init);
else init();