// Fuzzy Mamdani untuk kebutuhan ideal pakan kambing, lalu konversi dosis berbasis bahan kering.

const FRAKSI_BK = {
  silase: 0.38,
  konsentrat: 0.88,
  hijauan: 0.25,
};

const NAMA_PAKAN = {
  silase: "Silase",
  konsentrat: "Konsentrat",
  hijauan: "Hijauan segar",
};

// --- Fungsi keanggotaan ---------------------------------------------------

function segitiga(x, a, b, c) {
  if (x <= a || x >= c) return 0;
  if (x === b) return 1;
  return x < b ? (x - a) / (b - a) : (c - x) / (c - b);
}

function trapesium(x, a, b, c, d) {
  if (x <= a || x >= d) return 0;
  if (x >= b && x <= c) return 1;
  return x < b ? (x - a) / (b - a) : (d - x) / (d - c);
}

// --- Fuzzifikasi ----------------------------------------------------------

const UMUR = {
  muda: (x) => trapesium(x, 0, 0, 6, 12),
  dewasa: (x) => segitiga(x, 6, 14, 24),
  tua: (x) => trapesium(x, 18, 24, 40, 40),
};

const BERAT = {
  ringan: (x) => trapesium(x, 0, 0, 15, 25),
  sedang: (x) => segitiga(x, 15, 30, 50),
  berat: (x) => trapesium(x, 40, 55, 100, 100),
};

function fuzzifikasiUmur(umur) {
  return {
    muda: UMUR.muda(umur),
    dewasa: UMUR.dewasa(umur),
    tua: UMUR.tua(umur),
  };
}

function fuzzifikasiBerat(berat) {
  return {
    ringan: BERAT.ringan(berat),
    sedang: BERAT.sedang(berat),
    berat: BERAT.berat(berat),
  };
}

// --- Semesta output (BK, kg/hari) ----------------------------------------

const SEMESTA = { min: 0, max: 2, langkah: 0.01 };

const OUTPUT_BK = {
  silase: {
    sedikit: (x) => trapesium(x, 0, 0, 0.1, 0.2),
    sedang: (x) => segitiga(x, 0.1, 0.25, 0.4),
    banyak: (x) => trapesium(x, 0.3, 0.45, 1, 1),
  },
  konsentrat: {
    sedikit: (x) => trapesium(x, 0, 0, 0.04, 0.12),
    sedang: (x) => segitiga(x, 0.06, 0.2, 0.34),
    banyak: (x) => trapesium(x, 0.25, 0.35, 1, 1),
  },
  hijauan: {
    sedikit: (x) => trapesium(x, 0, 0, 0.2, 0.4),
    sedang: (x) => segitiga(x, 0.25, 0.5, 0.8),
    banyak: (x) => trapesium(x, 0.6, 0.8, 1, 1),
  },
};

// --- Rule base ------------------------------------------------------------
// Tiap rule: kondisi umur/berat/jenis -> output linguistik tiap pakan.

const RULES = [
  {
    umur: "muda",
    berat: "ringan",
    jenis: "PE",
    silase: "sedang",
    konsentrat: "banyak",
    hijauan: "sedang",
  },
  {
    umur: "muda",
    berat: "sedang",
    jenis: "PE",
    silase: "sedang",
    konsentrat: "sedang",
    hijauan: "sedang",
  },
  {
    umur: "muda",
    berat: "berat",
    jenis: "PE",
    silase: "banyak",
    konsentrat: "sedang",
    hijauan: "banyak",
  },
  {
    umur: "dewasa",
    berat: "ringan",
    jenis: "PE",
    silase: "sedang",
    konsentrat: "sedang",
    hijauan: "sedang",
  },
  {
    umur: "dewasa",
    berat: "sedang",
    jenis: "PE",
    silase: "sedang",
    konsentrat: "sedang",
    hijauan: "banyak",
  },
  {
    umur: "dewasa",
    berat: "berat",
    jenis: "PE",
    silase: "banyak",
    konsentrat: "sedang",
    hijauan: "banyak",
  },
  {
    umur: "tua",
    berat: "ringan",
    jenis: "PE",
    silase: "sedang",
    konsentrat: "sedikit",
    hijauan: "sedang",
  },
  {
    umur: "tua",
    berat: "sedang",
    jenis: "PE",
    silase: "sedang",
    konsentrat: "sedang",
    hijauan: "banyak",
  },
  {
    umur: "tua",
    berat: "berat",
    jenis: "PE",
    silase: "banyak",
    konsentrat: "sedang",
    hijauan: "banyak",
  },

  {
    umur: "muda",
    berat: "ringan",
    jenis: "Boerawa",
    silase: "sedang",
    konsentrat: "sedang",
    hijauan: "sedang",
  },
  {
    umur: "muda",
    berat: "sedang",
    jenis: "Boerawa",
    silase: "sedang",
    konsentrat: "sedang",
    hijauan: "banyak",
  },
  {
    umur: "muda",
    berat: "berat",
    jenis: "Boerawa",
    silase: "banyak",
    konsentrat: "sedang",
    hijauan: "banyak",
  },
  {
    umur: "dewasa",
    berat: "ringan",
    jenis: "Boerawa",
    silase: "sedang",
    konsentrat: "sedang",
    hijauan: "sedang",
  },
  {
    umur: "dewasa",
    berat: "sedang",
    jenis: "Boerawa",
    silase: "sedang",
    konsentrat: "sedang",
    hijauan: "banyak",
  },
  {
    umur: "dewasa",
    berat: "berat",
    jenis: "Boerawa",
    silase: "banyak",
    konsentrat: "sedang",
    hijauan: "banyak",
  },
  {
    umur: "tua",
    berat: "ringan",
    jenis: "Boerawa",
    silase: "sedang",
    konsentrat: "sedikit",
    hijauan: "sedang",
  },
  {
    umur: "tua",
    berat: "sedang",
    jenis: "Boerawa",
    silase: "sedang",
    konsentrat: "sedang",
    hijauan: "banyak",
  },
  {
    umur: "tua",
    berat: "berat",
    jenis: "Boerawa",
    silase: "banyak",
    konsentrat: "sedang",
    hijauan: "banyak",
  },

  {
    umur: "muda",
    berat: "ringan",
    jenis: "Jawa Randu",
    silase: "sedikit",
    konsentrat: "sedang",
    hijauan: "sedang",
  },
  {
    umur: "muda",
    berat: "sedang",
    jenis: "Jawa Randu",
    silase: "sedang",
    konsentrat: "sedang",
    hijauan: "sedang",
  },
  {
    umur: "muda",
    berat: "berat",
    jenis: "Jawa Randu",
    silase: "sedang",
    konsentrat: "sedang",
    hijauan: "banyak",
  },
  {
    umur: "dewasa",
    berat: "ringan",
    jenis: "Jawa Randu",
    silase: "sedang",
    konsentrat: "sedang",
    hijauan: "sedang",
  },
  {
    umur: "dewasa",
    berat: "sedang",
    jenis: "Jawa Randu",
    silase: "sedang",
    konsentrat: "sedang",
    hijauan: "banyak",
  },
  {
    umur: "dewasa",
    berat: "berat",
    jenis: "Jawa Randu",
    silase: "banyak",
    konsentrat: "sedang",
    hijauan: "banyak",
  },
  {
    umur: "tua",
    berat: "ringan",
    jenis: "Jawa Randu",
    silase: "sedang",
    konsentrat: "sedikit",
    hijauan: "sedang",
  },
  {
    umur: "tua",
    berat: "sedang",
    jenis: "Jawa Randu",
    silase: "sedang",
    konsentrat: "sedang",
    hijauan: "banyak",
  },
  {
    umur: "tua",
    berat: "berat",
    jenis: "Jawa Randu",
    silase: "sedang",
    konsentrat: "sedang",
    hijauan: "banyak",
  },
];

// --- Inferensi Mamdani ----------------------------------------------------

function inferensi(fuzzUmur, fuzzBerat, jenis) {
  const aktif = [];

  for (const rule of RULES) {
    if (rule.jenis !== jenis) continue;
    const derajat = Math.min(
      fuzzUmur[rule.umur] || 0,
      fuzzBerat[rule.berat] || 0,
    );
    if (derajat > 0) aktif.push({ ...rule, derajat });
  }

  return aktif;
}

// Agregasi max lalu centroid, dihitung per pakan. Hasilnya skor 0..1
// yang menyatakan proporsi relatif pakan terhadap total kebutuhan.
function defuzzifikasi(aktif, pakan) {
  const fungsi = OUTPUT_BK[pakan];
  let num = 0;
  let den = 0;

  for (let x = SEMESTA.min; x <= SEMESTA.max; x += SEMESTA.langkah) {
    let mu = 0;
    for (const rule of aktif) {
      const muRule = Math.min(rule.derajat, fungsi[rule[pakan]](x));
      if (muRule > mu) mu = muRule;
    }
    num += x * mu;
    den += mu;
  }

  return den === 0 ? 0 : num / den;
}

// --- Alur hitung ideal ----------------------------------------------------

// Total BK harian mengikuti bobot badan, lalu proporsi tiap pakan berasal dari
// skor fuzzy. Skor dinormalisasi agar ketiganya berjumlah 1.
function hitungIdeal(umur, berat, jenis) {
  const fuzzUmur = fuzzifikasiUmur(umur);
  const fuzzBerat = fuzzifikasiBerat(berat);
  const aktif = inferensi(fuzzUmur, fuzzBerat, jenis);

  const skor = {
    silase: defuzzifikasi(aktif, "silase"),
    konsentrat: defuzzifikasi(aktif, "konsentrat"),
    hijauan: defuzzifikasi(aktif, "hijauan"),
  };

  const totalSkor = skor.silase + skor.konsentrat + skor.hijauan || 1;
  const bkTotal = berat * 0.025;

  const bk = {
    silase: bkTotal * (skor.silase / totalSkor),
    konsentrat: bkTotal * (skor.konsentrat / totalSkor),
    hijauan: bkTotal * (skor.hijauan / totalSkor),
  };

  const segar = {
    silase: bk.silase / FRAKSI_BK.silase,
    konsentrat: bk.konsentrat / FRAKSI_BK.konsentrat,
    hijauan: bk.hijauan / FRAKSI_BK.hijauan,
  };

  return { bk, segar, skor };
}

// --- Konversi dosis (di luar fuzzy) --------------------------------------
// Satu baris: pindahkan dosis pakan sumber ke pakan tujuan, setara bahan kering.

function terapkanKonversi(segarAwal, baris) {
  const hasil = { ...segarAwal };
  const pesan = [];

  for (const b of baris) {
    const jumlah = b.jumlah;
    if (jumlah <= 0) {
      pesan.push("Jumlah konversi harus lebih besar dari 0.");
      continue;
    }
    if (b.dari === b.ke) {
      pesan.push("Pakan sumber dan tujuan tidak boleh sama.");
      continue;
    }
    if (jumlah > hasil[b.dari] + 1e-9) {
      pesan.push(
        `Jumlah konversi melebihi dosis ideal ${NAMA_PAKAN[b.dari]} (${hasil[b.dari].toFixed(2)} kg).`,
      );
      continue;
    }

    const bkPindah = jumlah * FRAKSI_BK[b.dari];
    const tambah = bkPindah / FRAKSI_BK[b.ke];

    hasil[b.dari] -= jumlah;
    hasil[b.ke] += tambah;

    const kelasDari = b.dari === "konsentrat" ? "konsentrat" : "hijauan";
    const kelasKe = b.ke === "konsentrat" ? "konsentrat" : "hijauan";
    if (kelasDari !== kelasKe) {
      pesan.push(
        "Konversi lintas kelas mengubah rasio hijauan dan konsentrat dari kondisi ideal.",
      );
    }
  }

  return { hasil, pesan };
}

// --- Tampilan -------------------------------------------------------------

const el = {
  umur: document.getElementById("umur"),
  berat: document.getElementById("berat"),
  jenis: document.getElementById("jenis"),
  tombolHitung: document.getElementById("tombol-hitung"),
  tombolReset: document.getElementById("tombol-reset"),
  hasilSilase: document.getElementById("hasil-silase"),
  hasilKonsentrat: document.getElementById("hasil-konsentrat"),
  hasilHijauan: document.getElementById("hasil-hijauan"),
  // tombolKonversi: document.getElementById("tombol-konversi"),
  // panelKonversi: document.getElementById("panel-konversi"),
  // barisKonversi: document.getElementById("baris-konversi"),
  // tombolTambahBaris: document.getElementById("tombol-tambah-baris"),
  // tombolTerapkan: document.getElementById("tombol-terapkan"),
  // pesanKonversi: document.getElementById("pesan-konversi"),
  // subjudulKonversi: document.getElementById("subjudul-konversi"),
  // hasilKonversi: document.getElementById("hasil-konversi"),
  // hasilKonversiSilase: document.getElementById("hasil-konversi-silase"),
  // hasilKonversiKonsentrat: document.getElementById("hasil-konversi-konsentrat"),
  // hasilKonversiHijauan: document.getElementById("hasil-konversi-hijauan"),
  gambarKambing: document.getElementById("gambar-kambing"),
};

if (el.umur && el.berat) {
  el.umur.addEventListener("keydown", function (event) {
    if (["e", "E", "+", "-", ".", ","].includes(event.key)) {
      event.preventDefault();
    }
  });

  el.umur.addEventListener("input", function () {
    el.umur.value = el.umur.value.replace(/[^0-9]/g, "");
  });

  el.berat.addEventListener("keydown", function (event) {
    if (["e", "E", "+", "-"].includes(event.key)) {
      event.preventDefault();
    }
  });

  el.berat.addEventListener("input", function () {
    el.berat.value = el.berat.value.replace(/[^0-9.,]/g, "");
  });
}

let idealTerakhir = null;

const GAMBAR_KAMBING = {
  "": "assets/goat.webp",
  PE: "assets/goat-pe.webp",
  Boerawa: "assets/goat-boerawa.webp",
  "Jawa Randu": "assets/goat-jawardu.webp",
};

function formatKg(x) {
  return x.toFixed(2).replace(".", ",") + " kg/hari";
}

function renderHasilKonversi(segar) {
  el.hasilKonversi.hidden = false;
  el.hasilKonversiSilase.textContent = formatKg(segar.silase);
  el.hasilKonversiKonsentrat.textContent = formatKg(segar.konsentrat);
  el.hasilKonversiHijauan.textContent = formatKg(segar.hijauan);
}

function renderIdeal(segar) {
  el.hasilSilase.textContent = formatKg(segar.silase);
  el.hasilKonsentrat.textContent = formatKg(segar.konsentrat);
  el.hasilHijauan.textContent = formatKg(segar.hijauan);
}

function buatDropdownJenis() {
  const dropdown = document.querySelector("[data-dropdown]");
  if (!dropdown) return;

  const trigger = dropdown.querySelector("[data-dropdown-trigger]");
  const menu = dropdown.querySelector("[data-dropdown-menu]");
  const label = dropdown.querySelector("[data-dropdown-label]");
  const nilai = dropdown.querySelector("#jenis");
  const ikon = dropdown.querySelector("[data-dropdown-icon]");

  const tutup = () => {
    trigger.setAttribute("aria-expanded", "false");
    menu.classList.add("hidden");
    ikon.setAttribute("icon", "lucide:chevron-down");
  };

  trigger.addEventListener("click", () => {
    const terbuka = trigger.getAttribute("aria-expanded") === "true";
    trigger.setAttribute("aria-expanded", String(!terbuka));
    menu.classList.toggle("hidden", terbuka);
    ikon.setAttribute(
      "icon",
      terbuka ? "lucide:chevron-down" : "lucide:chevron-up",
    );
  });

  menu.querySelectorAll('[role="option"]').forEach((option) => {
    option.addEventListener("click", () => {
      nilai.value = option.dataset.value;
      label.textContent = option.textContent.trim();
      label.classList.remove("text-black/50");
      label.classList.add("text-black");
      tutup();
      nilai.dispatchEvent(new Event("change", { bubbles: true }));
    });
  });

  document.addEventListener("click", (event) => {
    if (!dropdown.contains(event.target)) tutup();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") tutup();
  });
}

buatDropdownJenis();

if (el.tombolHitung && el.umur && el.berat && el.jenis) {
  el.tombolHitung.addEventListener("click", function () {
    const umur = Number(el.umur.value);
    const berat = Number(el.berat.value.trim().replace(",", "."));
    const jenis = el.jenis.value;

    if (el.umur.value.trim() === "") {
      el.umur.setCustomValidity("Silakan isi umur terlebih dahulu.");
      el.umur.reportValidity();
      return;
    }

    if (!Number.isInteger(umur) || umur < 1 || umur > 40) {
      el.umur.setCustomValidity("Umur harus bilangan bulat 1 sampai 40 bulan.");
      el.umur.reportValidity();
      return;
    }

    el.umur.setCustomValidity("");

    if (el.berat.value.trim() === "") {
      el.berat.setCustomValidity("Silakan isi berat badan terlebih dahulu.");
      el.berat.reportValidity();
      return;
    }

    if (!Number.isFinite(berat) || berat < 0.1 || berat > 100) {
      el.berat.setCustomValidity("Berat badan harus antara 0,1 sampai 100 kg.");
      el.berat.reportValidity();
      return;
    }

    el.berat.setCustomValidity("");

    if (!jenis) {
      el.jenis.setCustomValidity(
        "Silakan pilih jenis kambing terlebih dahulu.",
      );
      el.jenis.reportValidity();
      return;
    }

    el.jenis.setCustomValidity("");

    const ideal = hitungIdeal(umur, berat, jenis);
    localStorage.setItem(
      "dataKambing",
      JSON.stringify({ umur, berat, jenis, ideal }),
    );
    window.location.href = "hitung.html";
  });
}

if (el.tombolReset && el.umur && el.berat && el.jenis) {
  el.tombolReset.addEventListener("click", function () {
    el.umur.value = "";
    el.berat.value = "";
    el.jenis.value = "";
    const labelJenis = document.querySelector("[data-dropdown-label]");
    if (labelJenis) {
      labelJenis.textContent = "Jenis Kambing";
      labelJenis.classList.remove("text-black");
      labelJenis.classList.add("text-black/50");
    }
    el.umur.setCustomValidity("");
    el.berat.setCustomValidity("");
    el.jenis.setCustomValidity("");
    if (el.gambarKambing) el.gambarKambing.src = GAMBAR_KAMBING[""];
    idealTerakhir = null;
  });
}

if (el.jenis && el.gambarKambing) {
  el.jenis.addEventListener("change", function () {
    const src = GAMBAR_KAMBING[el.jenis.value];
    if (src) el.gambarKambing.src = src;
    el.jenis.classList.toggle("text-black/50", el.jenis.value === "");
  });
  el.jenis.dispatchEvent(new Event("change"));
}

// --- Panel konversi dosis -------------------------------------------------

function opsiPakan(terpilih) {
  return Object.entries(NAMA_PAKAN)
    .map(
      ([k, v]) =>
        `<option value="${k}"${k === terpilih ? " selected" : ""}>${v}</option>`,
    )
    .join("");
}

function tambahBaris() {
  const jumlahBaris = el.barisKonversi.children.length;
  if (jumlahBaris >= MAKS_BARIS) {
    el.pesanKonversi.textContent = "Maksimal dua baris konversi.";
    return;
  }

  const dari = jumlahBaris === 0 ? "silase" : "hijauan";
  const ke = "konsentrat";

  const ikonTransfer = `<svg  viewBox="0 0 15 15" fill="none" aria-hidden="true">
    <path d="M2 5h9m0 0-2.5-2.5M11 5 8.5 7.5M13 10H4m0 0 2.5 2.5M4 10l2.5-2.5"
      stroke="#2563eb" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;

  const ikonDropdown = `<svg  viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="1.5"/>
  </svg>`;

  const baris = document.createElement("div");
  baris.className = "";
  baris.innerHTML = `
    <div >
      <label  for="dari-${jumlahBaris}">Dari pakan</label>
      <div >
        <select id="dari-${jumlahBaris}" data-peran="dari" >${opsiPakan(dari)}</select>
        ${ikonDropdown}
      </div>
    </div>

    <div >
      <label  for="jumlah-${jumlahBaris}">Jumlah</label>
      <div >
        <input id="jumlah-${jumlahBaris}" data-peran="jumlah" type="number" min="0" step="0.1" placeholder="0,5"  />
        <span >kg</span>
      </div>
    </div>

    <div >
      <span >Konversi ke</span>
      ${ikonTransfer}
    </div>

    <div >
      <label  for="ke-${jumlahBaris}">Ke pakan</label>
      <div >
        <select id="ke-${jumlahBaris}" data-peran="ke" >${opsiPakan(ke)}</select>
        ${ikonDropdown}
      </div>
    </div>
  `;

  el.barisKonversi.appendChild(baris);
  baris.querySelectorAll("select").forEach(buatDropdown);
}

function bacaBaris() {
  return [...el.barisKonversi.children].map((baris) => ({
    dari: baris.querySelector('[data-peran="dari"]').value,
    jumlah: Number(baris.querySelector('[data-peran="jumlah"]').value),
    ke: baris.querySelector('[data-peran="ke"]').value,
  }));
}

const IKON_PLUS = `<svg  viewBox="0 0 12 12" fill="none" aria-hidden="true">
  <path d="M6 2.5v7M2.5 6h7" stroke="white" stroke-width="2" stroke-linecap="round"/>
</svg>`;
const IKON_MINUS = `<svg  viewBox="0 0 12 12" fill="none" aria-hidden="true">
  <path d="M2.5 6h7" stroke="white" stroke-width="2" stroke-linecap="round"/>
</svg>`;

// el.tombolTambahBaris.addEventListener("click", function () {
//   tambahBaris();
//   el.tombolTambahBaris.parentElement.hidden =
//     el.barisKonversi.children.length >= MAKS_BARIS;
// });

// el.tombolTerapkan.addEventListener("click", function () {
//   if (!idealTerakhir) {
//     el.pesanKonversi.textContent = "Hitung kebutuhan ideal dulu.";
//     return;
//   }

//   const baris = bacaBaris().filter((b) => b.jumlah > 0);
//   if (baris.length === 0) {
//     renderIdeal(idealTerakhir.segar);
//     el.pesanKonversi.textContent = "";
//     el.hasilKonversi.hidden = true;
//     return;
//   }

//   const { hasil, pesan } = terapkanKonversi(idealTerakhir.segar, baris);
//   renderIdeal(hasil);
//   renderHasilKonversi(hasil);
//   el.pesanKonversi.textContent = pesan.join(" ");
// });

const tombolKonversi = document.getElementById("tombol-konversi");
const panelKonversi = document.getElementById("panel-konversi");

if (tombolKonversi && panelKonversi) {
  const teks = tombolKonversi.querySelector("span");
  const ikon = tombolKonversi.querySelector("iconify-icon");

  tombolKonversi.addEventListener("click", () => {
    const terbuka = panelKonversi.hidden;

    panelKonversi.hidden = !terbuka;
    teks.textContent = terbuka ? "Tutup" : "Buka";
    ikon.setAttribute(
      "icon",
      terbuka ? "akar-icons:circle-minus" : "biskit:collapse-bottom",
    );
  });
}
