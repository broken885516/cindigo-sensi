// CINDIGO referrals (single file)
import { Buffer } from "node:buffer";
// Local pool of referral codes (300). The first one is your example code.
// Codes are handed out in order to new visitors. If the pool runs out,
// the function falls back to generating a random code in the same format.
const PREFIX = "CINDIGO-CODE-INFO-";

function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rand = mulberry32(540464);
const seen = new Set(["540464"]);
const nums = ["540464"];
while (nums.length < 300) {
  const n = String(100000 + Math.floor(rand() * 900000));
  if (!seen.has(n)) { seen.add(n); nums.push(n); }
}

const POOL = nums.map((n) => PREFIX + n);
const CODE_RE = /^CINDIGO-CODE-INFO-\d{6}$/;
function randomCode() {
  return PREFIX + String(100000 + Math.floor(Math.random() * 900000));
}

// Tiny key-value store for referrals.
// 1) tries the @netlify/blobs library (works on Git deploys)
// 2) else talks to Netlify Blobs directly over HTTP (works on zip/drag-drop deploys)
// 3) else falls back to memory (NOT saved between visits)
// Every backend must pass a write/read self-test before it is trusted.

const NAME = "cindigo-referrals";
const mem = new Map();
let backend = null;
let persistent = false;
let mode = "memory";

function readCtx() {
  try {
    const raw = process.env.NETLIFY_BLOBS_CONTEXT || globalThis.netlifyBlobsContext;
    if (!raw) return null;
    return JSON.parse(Buffer.from(raw, "base64").toString("utf8"));
  } catch { return null; }
}

async function viaLibrary() {
  const mod = "@netlify/blobs"; // variable so the bundler does not fail when it is missing
  const { getStore } = await import(mod);
  const s = getStore({ name: NAME, consistency: "strong" });
  return { get: (k) => s.get(k, { type: "json" }), set: (k, v) => s.setJSON(k, v) };
}

function viaHttp() {
  const c = readCtx();
  if (!c || !c.token || !c.siteID) return null;
  const auth = { authorization: `Bearer ${c.token}` };
  const store = `site:${NAME}`;
  if (c.edgeURL) {
    const url = (k) => `${c.edgeURL}/${c.siteID}/${store}/${encodeURIComponent(k)}`;
    return {
      async get(k) {
        const r = await fetch(url(k), { headers: auth });
        if (r.status === 404) return null;
        if (!r.ok) throw new Error("get " + r.status);
        return JSON.parse(await r.text());
      },
      async set(k, v) {
        const r = await fetch(url(k), { method: "PUT", headers: auth, body: JSON.stringify(v) });
        if (!r.ok) throw new Error("set " + r.status);
      },
    };
  }
  if (c.apiURL) {
    const api = (k) => `${c.apiURL}/api/v1/blobs/${c.siteID}/${store}/${encodeURIComponent(k)}`;
    const signed = async (k, method) => {
      const r = await fetch(api(k), { method, headers: auth });
      if (!r.ok) throw new Error("sign " + r.status);
      return (await r.json()).url;
    };
    return {
      async get(k) {
        const u = await signed(k, "GET");
        const r = await fetch(u);
        if (r.status === 404) return null;
        if (!r.ok) throw new Error("get " + r.status);
        return JSON.parse(await r.text());
      },
      async set(k, v) {
        const u = await signed(k, "PUT");
        const r = await fetch(u, { method: "PUT", body: JSON.stringify(v) });
        if (!r.ok) throw new Error("set " + r.status);
      },
    };
  }
  return null;
}

async function selfTest(b) {
  const v = { t: Date.now(), r: Math.random() };
  await b.set("selftest", v);
  const back = await b.get("selftest");
  return !!back && back.t === v.t && back.r === v.r;
}

async function init() {
  if (backend) return;
  for (const [m, make] of [["library", viaLibrary], ["http", async () => viaHttp()]]) {
    try {
      const b = await make();
      if (b && (await selfTest(b))) { backend = b; persistent = true; mode = m; return; }
    } catch { /* try next */ }
  }
  backend = {
    get: async (k) => (mem.has(k) ? JSON.parse(mem.get(k)) : null),
    set: async (k, v) => { mem.set(k, JSON.stringify(v)); },
  };
}

async function get(k) { await init(); return backend.get(k); }
async function set(k, v) { await init(); return backend.set(k, v); }
async function info() { await init(); return { persistent, mode }; }


export const config = { path: "/api/referral" };

const NEEDED = 3;
const DID_RE = /^[a-zA-Z0-9-]{10,64}$/;

const json = (obj, status = 200) =>
  new Response(JSON.stringify(obj), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });

async function assignCode() {
  const meta = (await get("meta:next")) || { i: 0 };
  for (let tries = 0; tries < 500; tries++) {
    const code = meta.i < POOL.length ? POOL[meta.i] : randomCode();
    meta.i++;
    if (!(await get("code:" + code))) {
      await set("meta:next", meta);
      return code;
    }
  }
  throw new Error("No free code");
}

export default async (req) => {
  if (req.method !== "POST") return json({ error: "POST only" }, 405);
  let body;
  try { body = await req.json(); } catch { return json({ error: "Bad JSON" }, 400); }

  const did = String(body.did || "");
  if (!DID_RE.test(did)) return json({ error: "Bad device id" }, 400);

  const ref = String(body.ref || "").toUpperCase();
  let dev = await get("dev:" + did);
  let isNew = false;
  let refStatus = "none";
  // When someone types a code by hand, refuse an unknown code BEFORE creating their account
  if (!dev && body.strict && ref) {
    const rr = CODE_RE.test(ref) ? await get("code:" + ref) : null;
    if (!rr) return json({ error: "Code not found", refStatus: "invalid" }, 400);
  }
  if (!dev) {
    const code = await assignCode();
    dev = { code, refBy: null, ts: Date.now() };
    await set("dev:" + did, dev);
    await set("code:" + code, { owner: did, count: 0, devs: [] });
    isNew = true;
  }

  // Credit the referrer once, only for a brand-new device that came through a link.
  // (Same Wi-Fi / same network is allowed. Only the device is checked.)
  if (isNew && ref) {
    refStatus = "invalid";
    if (CODE_RE.test(ref) && ref !== dev.code) {
      const refRec = await get("code:" + ref);
      if (refRec && refRec.owner !== did && !refRec.devs.includes(did)) {
        refRec.count += 1;
        refRec.devs.push(did);
        await set("code:" + ref, refRec);
        dev.refBy = ref;
        await set("dev:" + did, dev);
        refStatus = "ok";
      }
    }
  }

  const mine = (await get("code:" + dev.code)) || { count: 0 };
  // Spend 3 referrals to unlock the locked tabs for 1 hour
  if (body.action === "redeem" && !(mine.unlockUntil > Date.now()) && mine.count >= NEEDED) {
    mine.count -= NEEDED;
    mine.unlockUntil = Date.now() + 60 * 60 * 1000;
    await set("code:" + dev.code, mine);
  }
  const st = await info();
  return json({
    code: dev.code, count: mine.count, needed: NEEDED,
    unlockUntil: mine.unlockUntil || 0, now: Date.now(),
    persistent: st.persistent, mode: st.mode, refStatus,
  });
};
