// =============================================================================
// byalah static runtime — replaces the Odoo backend for the static HTML port.
//
// It provides, entirely client-side:
//   • asset URL rewriting  (/web/content, /web/image  ->  ./assets/…)
//   • a mock `api` object   (auth, events, rsvp, comments, AI stubs)
//   • per-page `data`       (faithful re-implementation of each page's data_code)
//   • `initialData` + global state seed (mirrors the webapp data_code)
//   • localStorage-backed `storage` + session, so RSVPs / created events persist
//
// The embedded snapshot lives in BYALAH_DB (01_data.js), concatenated before this.
// =============================================================================

const ASSET = "assets/";

// id -> file extension for assets/tpl/* (template covers + a few stickers).
// Injected by build.mjs from the actual contents of assets/tpl.
const CONTENT_EXT = /*__CONTENT_EXT__*/ {};

function B_content(id) {
  const ext = CONTENT_EXT[id] || "png";
  return ASSET + "tpl/" + id + "." + ext;
}

// event id -> local cover path (taken straight from the snapshot)
const _eventCover = {};
BYALAH_DB.events.forEach((e) => { _eventCover[e.id] = e.cover_url; });
function coverUrlFor(eventId) { return _eventCover[eventId] || null; }

function avatarUrlFor(partnerId) {
  const m = BYALAH_DB.avatar_map || {};
  if (m[partnerId]) return ASSET + "avatars/" + m[partnerId] + ".png";
  return ASSET + "avatars/p" + partnerId + ".png";
}

function partnerName(id) { return (BYALAH_DB.partners && BYALAH_DB.partners[id]) || "Guest"; }

// --- Rewrite any stray Odoo URLs that slip through (defensive) -------------
function resolveOdooUrl(u) {
  if (!u || typeof u !== "string" || u.indexOf("/web/") === -1) return u;
  let m = u.match(/\/web\/content\/(\d+)/);
  if (m) {
    const id = parseInt(m[1], 10);
    if (id === 192840) return ASSET + "logo.svg";
    if (CONTENT_EXT[id]) return B_content(id);
    return ASSET + "covers/" + id + ".jpg";
  }
  m = u.match(/\/web\/image\/x_byalah_event\/(\d+)\/x_cover_image/);
  if (m) return coverUrlFor(parseInt(m[1], 10)) || u;
  m = u.match(/\/web\/image\/res\.partner\/(\d+)\/image_256/);
  if (m) return ASSET + "avatars/p" + m[1] + ".png";
  return u;
}

(function patchUrlRewriting() {
  if (typeof window === "undefined") return;
  try {
    const d = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, "src");
    if (d && d.set) {
      Object.defineProperty(HTMLImageElement.prototype, "src", {
        configurable: true, enumerable: d.enumerable,
        get() { return d.get.call(this); },
        set(v) { d.set.call(this, resolveOdooUrl(v)); },
      });
    }
  } catch (e) {}
  try {
    const setAttr = Element.prototype.setAttribute;
    Element.prototype.setAttribute = function (name, value) {
      if ((name === "src" || name === "href" || name === "xlink:href") &&
          typeof value === "string" && value.indexOf("/web/") !== -1) {
        value = resolveOdooUrl(value);
      }
      return setAttr.call(this, name, value);
    };
  } catch (e) {}
  try {
    const _fetch = window.fetch.bind(window);
    window.fetch = function (input, init) {
      if (typeof input === "string") input = resolveOdooUrl(input);
      else if (input && input.url) { try { input = new Request(resolveOdooUrl(input.url), input); } catch (e) {} }
      return _fetch(input, init);
    };
  } catch (e) {}
})();

// --- Persistent per-user key/value store (pages may use `storage`) ----------
const storage = {
  get(k) { try { const v = localStorage.getItem("byalah_store_" + k); return v ? JSON.parse(v) : null; } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem("byalah_store_" + k, JSON.stringify(v)); } catch (e) {} return Promise.resolve(true); },
  remove(k) { try { localStorage.removeItem("byalah_store_" + k); } catch (e) {} return Promise.resolve(true); },
};

// --- Session (mock auth) ----------------------------------------------------
const SESSION_KEY = "byalah_session_user";
function getSessionUser() { try { const v = localStorage.getItem(SESSION_KEY); return v ? JSON.parse(v) : null; } catch (e) { return null; } }
function setSessionUser(u) { try { if (u) localStorage.setItem(SESSION_KEY, JSON.stringify(u)); else localStorage.removeItem(SESSION_KEY); } catch (e) {} }

// --- Mutable runtime DB (seeded from the snapshot; mutations persist) -------
const RT_VERSION = "1";
const RT = {
  events: BYALAH_DB.events.map((e) => ({ ...e })),
  rsvps: BYALAH_DB.rsvps.map((r) => ({ ...r })),
  comments: BYALAH_DB.comments.map((c) => ({ ...c })),
  seq: 1000,
};
(function loadRT() {
  try {
    const s = JSON.parse(localStorage.getItem("byalah_rt") || "null");
    if (s && s.v === RT_VERSION && s.events) { RT.events = s.events; RT.rsvps = s.rsvps; RT.comments = s.comments; RT.seq = s.seq || 1000; }
  } catch (e) {}
})();
function persistRT() { try { localStorage.setItem("byalah_rt", JSON.stringify({ v: RT_VERSION, events: RT.events, rsvps: RT.rsvps, comments: RT.comments, seq: RT.seq })); } catch (e) {} }
function nextId() { return ++RT.seq; }

const cityById = {};
BYALAH_DB.cities.forEach((c) => { cityById[c.id] = c; });

function feedItem(e) {
  return { id: e.id, name: e.name, host_name: e.host_name, start: e.start, location: e.location, city: e.city, city_emoji: e.city_emoji, theme: e.theme };
}
function startKey(e) { return e.start || "9999-12-31"; }

function computeMyEvents(pid) {
  const hosted = RT.events.filter((e) => e.host_id === pid);
  const rsvpMap = {};
  RT.rsvps.filter((r) => r.partner_id === pid && ["going", "maybe", "invited"].indexOf(r.state) !== -1)
    .forEach((r) => { rsvpMap[r.event_id] = r.state; });
  const ids = {};
  hosted.forEach((e) => { ids[e.id] = true; });
  Object.keys(rsvpMap).forEach((k) => { ids[k] = true; });
  return RT.events.filter((e) => ids[e.id] && e.state !== "cancelled")
    .sort((a, b) => (startKey(a) < startKey(b) ? -1 : 1))
    .map((e) => ({ id: e.id, name: e.name, host_name: e.host_name, start: e.start, location: e.location, city: e.city, city_emoji: e.city_emoji, theme: e.theme, is_host: e.host_id === pid, my_rsvp: rsvpMap[e.id] || null }));
}

// --- initialData (mirrors the webapp-level data_code) -----------------------
function buildInitialData() {
  const user = getSessionUser();
  const cities = BYALAH_DB.cities.map((c) => ({ id: c.id, name: c.name, name_ar: c.name_ar, emoji: c.emoji }));
  const feed = RT.events.filter((e) => e.is_public && e.state === "published")
    .sort((a, b) => (startKey(a) < startKey(b) ? -1 : (startKey(a) > startKey(b) ? 1 : b.id - a.id)))
    .slice(0, 30).map(feedItem);
  const my_events = user ? computeMyEvents(user.partner_id) : [];
  return { user, cities, feed, my_events, discoball_lottie_url: null, discoball_image_url: null, logo_svg_url: ASSET + "logo.svg" };
}

// --- Per-page data (mirrors each page's data_code) --------------------------
function computeEventDetailData(id) {
  const event = RT.events.find((e) => e.id === id);
  if (!event) return { found: false };
  const user = getSessionUser();
  let my_rsvp = null;
  if (user) { const r = RT.rsvps.find((x) => x.event_id === id && x.partner_id === user.partner_id); if (r) my_rsvp = r.state; }
  const hosts = [];
  if (event.host_id) hosts.push({ id: event.host_id, name: event.host_name, is_main: true, avatar_url: avatarUrlFor(event.host_id) });
  (event.cohost_ids || []).forEach((ch) => hosts.push({ id: ch, name: partnerName(ch), is_main: false, avatar_url: avatarUrlFor(ch) }));
  const evRsvps = RT.rsvps.filter((r) => r.event_id === id).sort((a, b) => (a.responded_at < b.responded_at ? 1 : -1));
  let going = 0, maybe = 0, no = 0; const guests = [];
  evRsvps.forEach((r) => {
    if (r.state === "going") going++; else if (r.state === "maybe") maybe++; else if (r.state === "no") no++;
    guests.push({ id: r.partner_id, name: partnerName(r.partner_id), state: r.state, avatar_url: avatarUrlFor(r.partner_id) });
  });
  const comments = RT.comments.filter((c) => c.event_id === id).sort((a, b) => (a.when < b.when ? 1 : -1)).slice(0, 20)
    .map((c) => ({ id: c.id, author_id: c.partner_id, author_name: partnerName(c.partner_id), avatar_url: avatarUrlFor(c.partner_id), body: c.body, when: c.when }));
  const activity = evRsvps.slice(0, 8).map((r) => ({
    partner_id: r.partner_id, name: partnerName(r.partner_id), avatar_url: avatarUrlFor(r.partner_id),
    verb: r.state === "going" ? "is going" : (r.state === "maybe" ? "might come" : (r.state === "no" ? "can't make it" : "was invited")),
    state: r.state, when: r.responded_at,
  }));
  return {
    found: true, id: event.id, name: event.name, host_name: event.host_name, host_id: event.host_id,
    start: event.start, rsvp_deadline: event.rsvp_deadline || "", location: event.location, address: event.address || "",
    city: event.city, city_emoji: event.city_emoji, description: event.description, theme: event.theme,
    cover_url: event.cover_url, cover_clean_url: event.cover_clean_url || event.cover_url, share_url: event.share_url || "",
    effect: event.effect || "none", is_public: event.is_public, capacity: event.capacity || 0, cost_per_person: event.cost_per_person || "",
    dress_code: event.dress_code || "", playlist_url: event.playlist_url || "", link_url: event.link_url || "",
    going_count: going, maybe_count: maybe, no_count: no, my_rsvp, hosts, guests, comments, activity,
  };
}

function computeCalendarData() {
  const user = getSessionUser();
  if (!user) return { events: [] }; // mirrors data_code: anonymous sees nothing here
  const evs = RT.events.filter((e) => e.host_id === user.partner_id || (e.cohost_ids || []).indexOf(user.partner_id) !== -1 || e.is_public)
    .sort((a, b) => (startKey(a) < startKey(b) ? -1 : 1)).slice(0, 60);
  return {
    events: evs.map((e) => ({ id: e.id, name: (e.name || "").replace("[mock] ", ""), start: e.start, location: e.location, city: e.city, city_emoji: e.city_emoji, theme: e.theme, host_name: e.host_name, is_mine: e.host_id === user.partner_id })),
  };
}

function computeExploreData() {
  const grouped = {}; const order = [];
  BYALAH_DB.cities.slice().sort((a, b) => a.sequence - b.sequence).forEach((city) => {
    const evs = RT.events.filter((e) => e.is_public && e.state === "published" && e.city_id === city.id)
      .sort((a, b) => (startKey(a) < startKey(b) ? -1 : 1)).slice(0, 6);
    if (evs.length) {
      grouped[city.name] = {
        city: { id: city.id, name: city.name, name_ar: city.name_ar, emoji: city.emoji },
        events: evs.map((e) => ({ id: e.id, name: (e.name || "").replace("[mock] ", ""), start: e.start, location: e.location, theme: e.theme, host_name: e.host_name, capacity: e.capacity })),
      };
      order.push(city.name);
    }
  });
  return { grouped, city_order: order };
}

function computeEventSettingsData(id) {
  const user = getSessionUser(); const event = RT.events.find((e) => e.id === id);
  if (!event || !user) return { found: false };
  return { found: true, id: event.id, name: (event.name || "").replace("[mock] ", ""), is_host: event.host_id === user.partner_id, is_public: event.is_public, state: event.state || "draft", capacity: event.capacity || 0, rsvp_deadline: event.rsvp_deadline || null };
}

// --- Mock AI ----------------------------------------------------------------
const AI_COPY_OPTIONS = [
  "بكل حبٍّ وسرور، يسعدنا دعوتكم لمشاركتنا فرحتنا. حضوركم يزيد مناسبتنا بهجةً وتمامًا.",
  "يشرّفنا ويسعدنا أن نراكم بيننا في هذه المناسبة الغالية على قلوبنا — بانتظاركم.",
  "تتشرّف العائلة بدعوتكم الكريمة لمشاركتها أجمل اللحظات. أهلاً وسهلاً بكم.",
];
function aiCoverFor(category) {
  const map = { engagement: 192761, dinner: 192762, birthday_girl: 192760, birthday_boy: 192763, graduation: 192764, baby: 192765, aqeeqah: 192766, iftar: 192767, memorial: 192768, general: 192769 };
  return B_content(map[category] || 192769);
}

// --- Mock API router --------------------------------------------------------
function matchPath(pattern, path) {
  const pp = pattern.split("/"), sp = path.split("/");
  if (pp.length !== sp.length) return null;
  const params = {};
  for (let i = 0; i < pp.length; i++) {
    if (pp[i][0] === ":") params[pp[i].slice(1)] = decodeURIComponent(sp[i]);
    else if (pp[i] !== sp[i]) return null;
  }
  return params;
}

function handleApi(method, rawPath, body) {
  const path = String(rawPath).replace(/^\/+/, "").split("?")[0];
  const user = getSessionUser();
  let p;

  if (method === "GET" && path === "me") return user ? { ok: true, user, ai_remaining: 50 } : { ok: false };
  if (method === "GET" && path === "my-events") return { ok: true, events: user ? computeMyEvents(user.partner_id) : [] };
  if (method === "GET" && (p = matchPath("events/:id/invites", path))) return { ok: true, invites: [] };

  if (method === "POST" && path === "auth/phone-verify") {
    const code = (body.code || "").trim();
    if (!body.phone || code.length !== 4 || !/^\d{4}$/.test(code)) return { ok: false, error: "Enter a valid phone number and 4-digit code." };
    const u = { ...BYALAH_DB.demo_user, phone: body.phone };
    setSessionUser(u); return { ok: true, user: u };
  }
  if (method === "POST" && path === "auth/login") {
    if (!body.email || !body.password) return { ok: false, error: "Email and password are required." };
    const u = { ...BYALAH_DB.demo_user }; setSessionUser(u); return { ok: true, user: u };
  }
  if (method === "POST" && path === "auth/signup") {
    if (!body.name || body.name.trim().length < 2) return { ok: false, error: "Please enter your name." };
    if (!body.email || body.email.indexOf("@") === -1) return { ok: false, error: "Please enter a valid email." };
    if (!body.password || body.password.length < 6) return { ok: false, error: "Password must be at least 6 characters." };
    const u = { ...BYALAH_DB.demo_user, name: body.name.trim() }; setSessionUser(u); return { ok: true, user: u };
  }
  if (method === "POST" && path === "auth/logout") { setSessionUser(null); return { ok: true }; }
  if (method === "POST" && path === "auth/reset") return { ok: true };

  if (method === "POST" && path === "events") {
    if (!user) return { ok: false, error: "Please sign in first." };
    const id = nextId();
    const city = body.city_id ? cityById[parseInt(body.city_id, 10)] : null;
    const norm = (s) => (s && s.indexOf("T") !== -1 ? s.replace("T", " ") : s) || null;
    const ev = {
      id, name: (body.name || "").trim() || "Untitled gathering", host_id: user.partner_id, host_name: user.name,
      cohost_ids: [], start: norm(body.start_datetime), rsvp_deadline: norm(body.rsvp_deadline),
      location: body.location_name || "", address: body.location_address || "", city_id: city ? city.id : null,
      city: city ? city.name : "", city_emoji: city ? city.emoji : "", description: body.description || "",
      theme: body.theme || "warm_sky", effect: body.effect || "none", is_public: !!body.is_public, state: "published",
      capacity: parseInt(body.capacity, 10) || 0, cost_per_person: body.cost_per_person || "", dress_code: body.dress_code || "",
      playlist_url: body.playlist_url || "", link_url: body.link_url || "",
      cover_url: body.cover_url || body.original_cover_url || null,
      cover_clean_url: body.original_cover_url || body.cover_url || null, share_url: "",
    };
    RT.events.push(ev); persistRT();
    return { ok: true, event_id: id, share_url: "" };
  }
  if (method === "POST" && (p = matchPath("events/:id/rsvp", path))) {
    if (!user) return { ok: false, error: "Please sign in first." };
    const eid = parseInt(p.id, 10);
    if (!RT.events.find((e) => e.id === eid)) return { ok: false, error: "Gathering not found." };
    let state = body.state || "going";
    if (["invited", "going", "maybe", "no", "waitlist"].indexOf(state) === -1) state = "going";
    let r = RT.rsvps.find((x) => x.event_id === eid && x.partner_id === user.partner_id);
    if (r) { r.state = state; r.responded_at = nowStr(); } else { r = { id: nextId(), event_id: eid, partner_id: user.partner_id, state, responded_at: nowStr() }; RT.rsvps.push(r); }
    persistRT();
    const cnt = (s) => RT.rsvps.filter((x) => x.event_id === eid && x.state === s).length;
    return { ok: true, rsvp_id: r.id, state, going_count: cnt("going"), maybe_count: cnt("maybe"), no_count: cnt("no") };
  }
  if (method === "POST" && (p = matchPath("events/:id/comments", path))) {
    if (!user) return { ok: false, error: "Please sign in first." };
    const eid = parseInt(p.id, 10);
    const text = (body.body || "").trim();
    if (!text) return { ok: false, error: "Comment is empty." };
    if (!RT.events.find((e) => e.id === eid)) return { ok: false, error: "Event not found." };
    const c = { id: nextId(), event_id: eid, partner_id: user.partner_id, body: text.slice(0, 500), when: nowStr() };
    RT.comments.push(c); persistRT();
    return { ok: true, comment: { id: c.id, author_id: user.partner_id, author_name: user.name, avatar_url: avatarUrlFor(user.partner_id), body: c.body, when: c.when } };
  }
  if (method === "POST" && (p = matchPath("events/:id/clone", path))) {
    if (!user) return { ok: false, error: "Please sign in first." };
    const src = RT.events.find((e) => e.id === parseInt(p.id, 10));
    if (!src) return { ok: false, error: "Event not found." };
    const id = nextId();
    RT.events.push({ ...src, id, name: src.name + " (copy)", host_id: user.partner_id, host_name: user.name, state: "draft" });
    persistRT();
    return { ok: true, event_id: id };
  }
  if (method === "POST" && (p = matchPath("events/:id/delete", path))) {
    const eid = parseInt(p.id, 10);
    RT.events = RT.events.filter((e) => e.id !== eid); persistRT();
    return { ok: true };
  }
  if (method === "POST" && (p = matchPath("invite/:token/touch", path))) return { ok: true };

  if (method === "POST" && path === "ai/invitation-copy") return { ok: true, options: AI_COPY_OPTIONS.slice(), remaining: 49 };
  if (method === "POST" && path === "ai/generate-cover") return { ok: true, url: aiCoverFor(body.category), remaining: 49 };
  if (method === "POST" && path === "ai/analyze-reference") return { ok: true, analysis: { arabic_text: "بكل حبٍّ ندعوكم لمشاركتنا الفرحة", suggested_names: [] }, remaining: 49 };
  if (method === "POST" && path === "ai/compose-text-layout") return { ok: false, error: "Auto text layout isn't available in the static demo — drag text in the editor instead." };

  return { ok: false, error: "Not available in static demo: " + method + " " + path };
}

function nowStr() {
  const d = new Date(), z = (n) => String(n).padStart(2, "0");
  return d.getFullYear() + "-" + z(d.getMonth() + 1) + "-" + z(d.getDate()) + " " + z(d.getHours()) + ":" + z(d.getMinutes()) + ":" + z(d.getSeconds());
}

const api = {
  get: (path) => new Promise((res) => setTimeout(() => res(handleApi("GET", path)), 160)),
  post: (path, body) => new Promise((res) => setTimeout(() => res(handleApi("POST", path, body || {})), 200)),
  put: (path, body) => new Promise((res) => setTimeout(() => res(handleApi("PUT", path, body || {})), 200)),
  delete: (path, body) => new Promise((res) => setTimeout(() => res(handleApi("DELETE", path, body || {})), 200)),
};
