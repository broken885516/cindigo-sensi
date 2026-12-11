// CINDIGO sensi + device search (single file)
// Device database. Tiers: l = low-end, m = mid-range, h = high-end.
// To add a device: put its model name in the right brand + tier list below.
const RAW = {
  Tecno: {
    l: ["Spark 2", "Spark 3", "Spark 4", "Spark 4 Lite", "Spark 5", "Spark 5 Air", "Spark 5 Pro", "Spark 6 Go", "Spark 6 Air", "Spark 7", "Spark 7T", "Spark 8C", "Spark Go 2020", "Spark Go 2022", "Spark Go 2023", "Spark Go 2024", "Spark Go 1", "Pop 2", "Pop 3", "Pop 4", "Pop 5", "Pop 5 LTE", "Pop 6", "Pop 7", "Pop 7 Pro", "Pop 8", "Camon 12", "Camon 15", "Camon 15 Air"],
    m: ["Spark 7 Pro", "Spark 8", "Spark 8P", "Spark 8T", "Spark 9", "Spark 9T", "Spark 10", "Spark 10C", "Spark 20", "Spark 20C", "Spark 30C", "Camon 16", "Camon 16 Premier", "Camon 17", "Camon 17 Pro", "Camon 18", "Camon 18T", "Camon 19 Neo", "Pova", "Pova 2", "Pova 3", "Pova Neo", "Pova Neo 2", "Pova Neo 3"],
    h: ["Spark 10 Pro", "Spark 20 Pro", "Spark 20 Pro Plus", "Spark 30", "Spark 30 Pro", "Camon 18 Premier", "Camon 19", "Camon 19 Pro", "Camon 20", "Camon 20 Pro", "Camon 20 Premier", "Camon 30", "Camon 30 Pro", "Camon 30 Premier", "Pova 4", "Pova 4 Pro", "Pova 5", "Pova 5 Pro", "Pova 6", "Pova 6 Pro", "Phantom X", "Phantom X2", "Phantom V Fold"],
  },
  Infinix: {
    l: ["Smart 2", "Smart 3", "Smart 3 Plus", "Smart 4", "Smart 4C", "Smart 5", "Smart 6", "Smart 6 Plus", "Smart 7", "Smart 7 HD", "Smart 8", "Smart 8 HD", "Smart 8 Plus", "Smart 9", "Hot 6", "Hot 7", "Hot 8", "Hot 9", "Hot 9 Play", "Hot 10 Play", "Hot 11 Play", "Hot 12 Play", "Hot 20 Play", "Hot 30 Play", "Hot 50i"],
    m: ["Hot 9 Pro", "Hot 10", "Hot 10S", "Hot 10T", "Hot 10i", "Hot 11", "Hot 11S", "Hot 12", "Hot 12i", "Hot 20", "Hot 20i", "Hot 20S", "Hot 30", "Hot 30i", "Hot 40i", "Note 7", "Note 7 Lite", "Note 8", "Note 8i", "Note 10", "Note 11i", "Zero 8", "Zero 8i"],
    h: ["Hot 12 Pro", "Hot 30 5G", "Hot 40", "Hot 40 Pro", "Hot 50", "Note 10 Pro", "Note 11", "Note 11 Pro", "Note 12", "Note 12 Pro", "Note 12 G96", "Note 12 VIP", "Note 30", "Note 30 Pro", "Note 30 VIP", "Note 40", "Note 40 Pro", "Zero X", "Zero X Pro", "Zero 20", "Zero 30", "Zero Ultra", "Zero 5G"],
  },
  Itel: {
    l: ["A16", "A25", "A26", "A27", "A33", "A37", "A48", "A49", "A50", "A55", "A56", "A57", "A58", "A58 Pro", "A60", "A60s", "A62", "A63", "A70", "P17", "P32", "P33", "P36", "P37", "P38", "P40", "P41", "P42", "S17", "S18", "S21", "S22", "S23", "S24", "Vision 1", "Vision 1 Pro", "Vision 2", "Vision 2S", "Vision 3", "Vision 3 Plus", "Vision 5", "Super 26"],
    m: ["P55", "P55 Plus", "S23 Plus", "RS4", "P65"],
    h: [],
  },
  Samsung: {
    l: ["Galaxy A02", "Galaxy A02s", "Galaxy A03", "Galaxy A03 Core", "Galaxy A03s", "Galaxy A04", "Galaxy A04e", "Galaxy A04s", "Galaxy A05", "Galaxy A05s", "Galaxy A06", "Galaxy A10", "Galaxy A10s", "Galaxy A11", "Galaxy A12", "Galaxy M04", "Galaxy M05", "Galaxy M11", "Galaxy J2", "Galaxy J4", "Galaxy J5", "Galaxy J7", "Galaxy J7 Prime"],
    m: ["Galaxy A13", "Galaxy A14", "Galaxy A15", "Galaxy A16", "Galaxy A20", "Galaxy A20s", "Galaxy A21s", "Galaxy A22", "Galaxy A23", "Galaxy A24", "Galaxy A30", "Galaxy A30s", "Galaxy A31", "Galaxy A32", "Galaxy A33", "Galaxy M12", "Galaxy M13", "Galaxy M14", "Galaxy M15", "Galaxy M21", "Galaxy M31", "Galaxy M32", "Galaxy M33", "Galaxy F13"],
    h: ["Galaxy A34", "Galaxy A35", "Galaxy A50", "Galaxy A51", "Galaxy A52", "Galaxy A53", "Galaxy A54", "Galaxy A55", "Galaxy A15 5G", "Galaxy S9", "Galaxy S10", "Galaxy S20", "Galaxy S21", "Galaxy S22", "Galaxy S23", "Galaxy S24", "Galaxy Note 9", "Galaxy Note 10", "Galaxy Note 20", "Galaxy Z Flip 4"],
  },
  iPhone: {
    l: ["6", "6S", "7", "8"],
    m: ["6S Plus", "7 Plus", "8 Plus", "X", "XR", "XS", "XS Max", "SE 2020", "11"],
    h: ["11 Pro", "11 Pro Max", "12", "12 Pro", "13", "13 Pro", "14", "14 Pro", "14 Pro Max", "15", "15 Pro", "15 Pro Max"],
  },
  Redmi: {
    l: ["6A", "7A", "8A", "9A", "9C", "10A", "12C", "13C", "A1", "A2", "A3", "A5"],
    m: ["9", "9T", "10", "10C", "12", "Note 7", "Note 8", "Note 9", "Note 10", "Note 10S", "Note 11", "Note 11S", "Note 12", "Note 12S", "Note 13"],
    h: ["Note 10 Pro", "Note 11 Pro", "Note 12 Pro", "Note 13 Pro", "K40", "K50"],
  },
  Poco: {
    l: ["C40", "C55", "C65"],
    m: ["M3", "M4 Pro", "M5", "M6 Pro", "X3", "X4 Pro", "X6 Neo"],
    h: ["X3 Pro", "X5 Pro", "X6 Pro", "F3", "F4 GT", "F5", "F6"],
  },
  Xiaomi: { l: ["Mi A2"], m: ["Mi 10T Lite", "11 Lite", "13 Lite"], h: ["Mi 10", "Mi 11", "12T", "13T", "13T Pro", "14"] },
  Oppo: {
    l: ["A1k", "A3s", "A5s", "A15", "A16", "A17", "A18", "A31", "A38", "A53"],
    m: ["A54", "A57", "A58", "A60", "A74", "A77", "A78", "F19", "F21 Pro"],
    h: ["Reno 5", "Reno 6", "Reno 7", "Reno 8", "Reno 8T", "Reno 10", "Find X3 Pro"],
  },
  Vivo: {
    l: ["Y01", "Y02", "Y03", "Y11", "Y12", "Y15", "Y17", "Y18", "Y20", "Y21", "Y22"],
    m: ["Y27", "Y28", "Y33s", "Y36", "Y51", "Y53s", "Y100", "V20", "V21"],
    h: ["Y200", "V23", "V25", "V27", "V29", "X60", "X80"],
  },
  Realme: {
    l: ["C2", "C3", "C11", "C15", "C20", "C21Y", "C25", "C30", "C33", "C51", "C61", "C63"],
    m: ["C35", "C53", "C55", "Note 50", "Narzo 50", "Narzo 60x", "6", "7", "8", "9i", "11x"],
    h: ["9 Pro", "10 Pro", "11 Pro", "GT Neo 2", "GT Neo 3", "GT 2 Pro"],
  },
  Huawei: { l: ["Y5", "Y6", "Y7 Prime", "Y9 Prime"], m: ["Nova 5T", "Nova 7i", "P30 Lite"], h: ["P30", "P40", "Mate 30"] },
  Nokia: { l: ["C2", "C21", "C30", "C32", "G10", "G11"], m: ["G20", "G50"], h: [] },
  Motorola: { l: ["Moto E7", "Moto E13", "Moto E14", "Moto G Power"], m: ["Moto G14", "Moto G24", "Moto G30", "Moto G60", "Moto G73"], h: ["Edge 30", "Edge 40"] },
  OnePlus: { l: [], m: ["Nord N10", "Nord CE 3 Lite"], h: ["6", "7", "8", "9", "10 Pro", "11", "Nord 3"] },
  Google: { l: [], m: ["Pixel 3", "Pixel 4a"], h: ["Pixel 5", "Pixel 6", "Pixel 7", "Pixel 8"] },
  Asus: { l: [], m: ["Zenfone 8"], h: ["ROG Phone 5", "ROG Phone 6", "ROG Phone 7"] },
  Honor: { l: ["X5", "X5 Plus", "Play 40"], m: ["X6", "X6a", "X7", "X7a", "X7b"], h: ["X8", "70", "90"] },
};

// Shown when someone taps the empty phone box (popular in Nigeria)
const POPULAR = [
  "Tecno Spark Go 2024", "Tecno Spark 10", "Tecno Pop 8", "Tecno Camon 20", "Infinix Smart 8", "Infinix Hot 30",
  "Infinix Hot 40i", "Infinix Note 30", "Itel A60", "Itel S23", "Samsung Galaxy A15", "Redmi 12C",
];

const DEVICES = [];
const _seen = new Set();
for (const [brand, tiers] of Object.entries(RAW)) {
  for (const t of ["l", "m", "h"]) {
    for (const model of tiers[t]) {
      const name = `${brand} ${model}`;
      if (_seen.has(name)) continue;
      _seen.add(name);
      DEVICES.push({ name, tier: t });
    }
  }
}

const norm = (s) => String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const INDEX = DEVICES.map((d) => ({ ...d, n: norm(d.name) }));

function findDevice(name) {
  const n = norm(name);
  return INDEX.find((d) => d.n === n) || null;
}

function searchDevices(q, limit = 8) {
  const n = norm(q);
  if (n.length < 1) return [];
  const tokens = n.split(" ");
  const hits = INDEX.filter((d) => tokens.every((t) => d.n.includes(t)));
  hits.sort((a, b) => {
    const as = a.n.startsWith(n) ? 0 : 1;
    const bs = b.n.startsWith(n) ? 0 : 1;
    return as - bs || a.n.length - b.n.length || a.n.localeCompare(b.n);
  });
  return hits.slice(0, limit).map((d) => d.name);
}


export const config = { path: ["/api/devices", "/api/sensi"] };

const STORAGES = ["16GB", "32GB", "64GB", "128GB", "256GB", "512GB", "1TB"];

const RANGES = {
  //        general      red dot      2x scope     4x scope     sniper       free look   dpi
  l: { g: [128, 158], r: [118, 148], x2: [112, 142], x4: [98, 128], sn: [88, 112], fl: [8, 30], dpi: [400, 420], fb: [48, 58] },
  m: { g: [145, 172], r: [135, 165], x2: [128, 158], x4: [112, 145], sn: [100, 128], fl: [10, 32], dpi: [420, 450], fb: [52, 64] },
  h: { g: [165, 195], r: [155, 188], x2: [145, 180], x4: [128, 165], sn: [112, 148], fl: [12, 35], dpi: [450, 490], fb: [55, 68] },
};

function hash32(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
function rng(seed) {
  let a = seed;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const pick = (r, [lo, hi]) => lo + Math.floor(r() * (hi - lo + 1));
const clamp = (n, max = 200) => Math.max(0, Math.min(max, Math.round(n)));

function makeSensi(device, storage, age) {
  const R = RANGES[device.tier];
  const r = rng(hash32(`${device.name}|${storage}|${age}`));
  const big = ["256GB", "512GB", "1TB"].includes(storage) ? 1 : 0;
  const young = age <= 13 ? -2 : age >= 30 ? -1 : 0;
  const v = (k, extra = 0) => clamp(pick(r, R[k]) + big * 2 + young * 2 + extra);
  return {
    device: device.name,
    storage,
    age,
    values: [
      { k: "General", v: v("g") },
      { k: "Red Dot", v: v("r") },
      { k: "2x Scope", v: v("x2") },
      { k: "4x Scope", v: v("x4") },
      { k: "Sniper Scope", v: v("sn") },
      { k: "Free Look", v: clamp(pick(r, R.fl) + young, 100) },
    ],
    dpi: R.dpi[0] + 10 * Math.floor(r() * ((R.dpi[1] - R.dpi[0]) / 10 + 1)),
    fireButton: pick(r, R.fb),
  };
}

const json = (obj, status = 200) =>
  new Response(JSON.stringify(obj), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });

export default async (req) => {
  const url = new URL(req.url);

  if (url.pathname === "/api/devices") {
    if (url.searchParams.get("popular")) return json({ results: POPULAR, exact: null });
    const q = (url.searchParams.get("q") || "").slice(0, 60);
    const results = searchDevices(q, 8);
    const exact = findDevice(q);
    return json({ results, exact: exact ? exact.name : null });
  }

  if (url.pathname === "/api/sensi") {
    if (req.method !== "POST") return json({ error: "POST only" }, 405);
    let body;
    try { body = await req.json(); } catch { return json({ error: "Bad JSON" }, 400); }
    const device = findDevice(body.device);
    const age = parseInt(body.age, 10);
    if (!device) return json({ error: "Device not found" }, 404);
    if (!STORAGES.includes(body.storage)) return json({ error: "Bad storage" }, 400);
    if (!(age >= 5 && age <= 70)) return json({ error: "Bad age" }, 400);
    return json(makeSensi(device, body.storage, age));
  }

  return json({ error: "Not found" }, 404);
};
