import { useState, useRef } from "react";

/* ═══════════════════════════════════════════════════════════════════════════
   THEME — White / Navy / Light Grey
   ═══════════════════════════════════════════════════════════════════════════ */

const C = {
  navy: "#0C1A3E",
  navyAlt: "#162D5A",
  blue: "#2955C8",
  blueSoft: "rgba(41,85,200,0.07)",
  white: "#FFFFFF",
  bg: "#F4F5F9",
  card: "#FFFFFF",
  border: "rgba(12,26,62,0.06)",
  grey100: "#F0F1F6",
  grey200: "#E2E4EC",
  grey400: "#9398AD",
  grey600: "#5D6280",
  text: "#0C1A3E",
  textMid: "#4A5070",
  textLight: "#9398AD",
  green: "#10915A",
  greenSoft: "rgba(16,145,90,0.07)",
  red: "#C93A3A",
  redSoft: "rgba(201,58,58,0.07)",
  amber: "#C78B10",
  amberSoft: "rgba(199,139,16,0.07)",
};
const F = { display: "'Outfit', sans-serif", body: "'Outfit', sans-serif", mono: "'JetBrains Mono', monospace" };

/* ═══════════════════════════════════════════════════════════════════════════
   CREDENTIALS — Role is determined by login, not user selection
   Change these before deploying to your team!
   ═══════════════════════════════════════════════════════════════════════════ */

const CREDENTIALS = {
  admin: { email: "admin@truenorth.com", password: "admin2025" },
  coach: { email: "coach@truenorth.com", password: "coach2025" },
  players: [
    { email: "alex@team.com", password: "player123", playerId: 1 },
    { email: "mia@team.com", password: "player123", playerId: 2 },
    { email: "jordan@team.com", password: "player123", playerId: 3 },
    { email: "priya@team.com", password: "player123", playerId: 4 },
    { email: "tess@team.com", password: "player123", playerId: 5 },
    { email: "ava@team.com", password: "player123", playerId: 6 },
    { email: "sam@team.com", password: "player123", playerId: 7 },
    { email: "riley@team.com", password: "player123", playerId: 8 },
  ],
};

function authenticate(email, password) {
  const e = email.toLowerCase().trim();
  if (e === CREDENTIALS.admin.email && password === CREDENTIALS.admin.password) return { role: "admin", email: e };
  if (e === CREDENTIALS.coach.email && password === CREDENTIALS.coach.password) return { role: "coach", email: e };
  const player = CREDENTIALS.players.find(p => p.email === e && p.password === password);
  if (player) return { role: "player", email: e, playerId: player.playerId };
  return null;
}

/* ═══════════════════════════════════════════════════════════════════════════
   DATA
   ═══════════════════════════════════════════════════════════════════════════ */

const PLAYERS = [
  { id: 1, name: "Alex T.", email: "alex@team.com", avatar: "AT", role: "Outside Hitter", streak: 12, pts: 847, wkPts: 145 },
  { id: 2, name: "Mia R.", email: "mia@team.com", avatar: "MR", role: "Setter", streak: 9, pts: 782, wkPts: 130 },
  { id: 3, name: "Jordan K.", email: "jordan@team.com", avatar: "JK", role: "Libero", streak: 15, pts: 921, wkPts: 165 },
  { id: 4, name: "Priya S.", email: "priya@team.com", avatar: "PS", role: "Middle Blocker", streak: 7, pts: 654, wkPts: 95 },
  { id: 5, name: "Tess W.", email: "tess@team.com", avatar: "TW", role: "Outside Hitter", streak: 4, pts: 523, wkPts: 80 },
  { id: 6, name: "Ava M.", email: "ava@team.com", avatar: "AM", role: "Opposite", streak: 11, pts: 798, wkPts: 140 },
  { id: 7, name: "Sam D.", email: "sam@team.com", avatar: "SD", role: "Setter", streak: 3, pts: 412, wkPts: 55 },
  { id: 8, name: "Riley C.", email: "riley@team.com", avatar: "RC", role: "Middle Blocker", streak: 6, pts: 589, wkPts: 88 },
];

const PENDING = [
  { id: 101, name: "Dana L.", email: "dana@team.com", role: "DS/Libero", date: "May 4" },
  { id: 102, name: "Kai N.", email: "kai@team.com", role: "Outside Hitter", date: "May 5" },
];

const WTYPES = [
  { id: "lift", label: "Lifting", icon: "🏋️", pts: 30 },
  { id: "cardio", label: "Cardio", icon: "🏃", pts: 20 },
  { id: "skills", label: "Skills", icon: "🏐", pts: 35 },
  { id: "recovery", label: "Recovery", icon: "🧘", pts: 15 },
  { id: "plyos", label: "Plyos", icon: "⬆️", pts: 25 },
];

const VIDEOS = [
  { id: 1, title: "Back Squat — Proper Form", cat: "lift", dur: "3:24", desc: "Full depth squat with cues for knee tracking, bracing, and bar path." },
  { id: 2, title: "Box Jump Progression", cat: "plyos", dur: "4:12", desc: "Start low, work up. Focus on soft landings and full hip extension." },
  { id: 3, title: "Setting Footwork Drill", cat: "skills", dur: "2:48", desc: "Quick feet to the ball. Right-left step pattern for consistent hand position." },
  { id: 4, title: "Approach Hitting — 4-Step", cat: "skills", dur: "5:01", desc: "Full 4-step approach breakdown with arm swing timing." },
  { id: 5, title: "Defensive Shuffle Drill", cat: "skills", dur: "2:15", desc: "Lateral movement patterns for back-row defense." },
  { id: 6, title: "Romanian Deadlift", cat: "lift", dur: "3:38", desc: "Hip hinge mechanics, hamstring loading, and common mistakes." },
  { id: 7, title: "Foam Rolling — Full Body", cat: "recovery", dur: "8:20", desc: "Complete foam rolling routine for quads, IT band, back, and calves." },
  { id: 8, title: "Tempo Runs — 200m", cat: "cardio", dur: "2:55", desc: "80% effort 200s with walk-back recovery." },
  { id: 9, title: "Band Lateral Walks", cat: "lift", dur: "1:42", desc: "Glute activation with mini bands. Keep tension throughout." },
  { id: 10, title: "Broad Jump to Vertical", cat: "plyos", dur: "3:10", desc: "Combo plyometric drill that translates to approach jumping." },
];

const INIT_ASSIGNMENTS = [
  { id: 1, title: "Lower Body Strength", to: "team", due: "May 8", exercises: [{ name: "Back Squat", sets: "4×6", vid: 1 }, { name: "Romanian Deadlift", sets: "3×10", vid: 6 }, { name: "Band Lateral Walks", sets: "3×15 ea", vid: 9 }], done: { 2: true, 3: true, 6: true }, note: "Controlled eccentric. No ego lifting!" },
  { id: 2, title: "Plyometric Power", to: "team", due: "May 9", exercises: [{ name: "Box Jumps", sets: "4×5", vid: 2 }, { name: "Broad Jump → Vertical", sets: "3×6", vid: 10 }], done: { 3: true }, note: "Full recovery between sets." },
  { id: 3, title: "Setting Footwork Focus", to: [2, 7], due: "May 7", exercises: [{ name: "Setting Footwork Drill", sets: "5×20", vid: 3 }, { name: "Tempo Runs", sets: "6×200m", vid: 8 }], done: { 2: true }, note: "Mia & Sam — film yourself and compare to demo." },
  { id: 4, title: "Hitting Mechanics Refresh", to: [1, 5, 6], due: "May 10", exercises: [{ name: "4-Step Approach Hitting", sets: "30 reps", vid: 4 }, { name: "Defensive Shuffle", sets: "4×30s", vid: 5 }], done: {}, note: "Watch the video before you start." },
];

const INIT_POSTS = [
  { id: 1, uid: 3, type: "lift", ts: Date.now() - 27e5, caption: "Heavy squat day — new PR at 225! 🎉", media: "photo", exp: "2d 18h", vf: { ok: true, at: "8:32 AM · May 2", loc: "University Rec Center", speed: "2 min" }, rx: { "🔥": [2, 6, 1], "💪": [4, 5] }, comments: [{ id: 1, uid: 2, text: "225?! You're gonna be a monster next season", t: "35m ago" }, { id: 2, uid: 6, text: "I need your squat program asap", t: "28m ago" }] },
  { id: 2, uid: 2, type: "skills", ts: Date.now() - 72e5, caption: "Setting reps with the wall. 500 contacts 🤙", media: "video", exp: "2d 12h", vf: { ok: true, at: "7:15 AM · May 2", loc: "Smith Fieldhouse", speed: "1 min" }, rx: { "👏": [3, 1] }, comments: [{ id: 1, uid: 7, text: "Respect the grind!!", t: "1h ago" }] },
  { id: 3, uid: 6, type: "cardio", ts: Date.now() - 12e6, caption: "5 mile trail run before sunrise. No excuses.", media: "photo", exp: "1d 22h", vf: { ok: true, at: "5:48 AM · May 2", loc: "Outdoor Track", speed: "8 min" }, rx: { "🔥": [1, 2, 3, 4], "🫡": [5, 8] }, comments: [{ id: 1, uid: 4, text: "Before SUNRISE?? Ava you're different 😭", t: "2h ago" }] },
  { id: 4, uid: 1, type: "plyos", ts: Date.now() - 21e6, caption: "Box jumps & broad jumps. Legs are toast 🍞", media: "video", exp: "1d 8h", vf: { ok: true, at: "2:10 PM · May 1", loc: "University Rec Center", speed: "4 min" }, rx: { "💪": [2, 3, 6] }, comments: [{ id: 1, uid: 3, text: "Those broad jumps looked EXPLOSIVE", t: "5h ago" }] },
  { id: 5, uid: 8, type: "recovery", ts: Date.now() - 3e7, caption: "Yoga + foam rolling. Taking care of the body.", media: "photo", exp: "16h", vf: { ok: false, at: "11:20 AM · May 1", loc: null, speed: null }, rx: {}, comments: [] },
];

const LOCS = ["University Rec Center", "Smith Fieldhouse", "Home Gym", "Outdoor Track", "Sand Courts"];
const EMOJIS = ["🔥", "💪", "👏", "😤", "🫡"];

function now() { const d = new Date(); return d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true }) + " · " + d.toLocaleDateString("en-US", { month: "short", day: "numeric" }); }
function ago(ts) { const m = Math.floor((Date.now() - ts) / 6e4); if (m < 60) return `${m}m`; const h = Math.floor(m / 60); if (h < 24) return `${h}h`; return `${Math.floor(h / 24)}d`; }
function randLoc() { return LOCS[Math.floor(Math.random() * LOCS.length)]; }

/* ═══════════════════════════════════════════════════════════════════════════
   SIGN IN
   ═══════════════════════════════════════════════════════════════════════════ */

function SignIn({ onAuth }) {
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");
  const [showHelp, setShowHelp] = useState(false);

  const go = () => {
    if (!email || !pw) { setErr("Enter your email and password"); return; }
    const result = authenticate(email, pw);
    if (!result) { setErr("Invalid email or password. Contact your admin for access."); return; }
    setErr(""); onAuth(result);
  };

  return (
    <div style={{ minHeight: "100vh", background: C.navy, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 24, fontFamily: F.body }}>
      <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@500;700&display=swap" rel="stylesheet" />

      <div style={{ textAlign: "center", marginBottom: 44 }}>
        <div style={{ width: 80, height: 80, borderRadius: 24, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 36, marginBottom: 20 }}>🧭</div>
        <h1 style={{ margin: 0, fontSize: 40, fontWeight: 900, color: C.white, letterSpacing: -2 }}>True North</h1>
        <p style={{ margin: "8px 0 0", color: "rgba(255,255,255,0.35)", fontSize: 15, fontWeight: 500 }}>Stay the course. Stay accountable.</p>
      </div>

      <div style={{ width: "100%", maxWidth: 400, background: C.white, borderRadius: 24, padding: "36px 32px", boxShadow: "0 24px 80px rgba(0,0,0,0.25)" }}>
        <h2 style={{ margin: "0 0 28px", fontSize: 22, fontWeight: 800, color: C.navy, textAlign: "center", letterSpacing: -0.5 }}>Sign In</h2>

        <label style={{ fontSize: 12, fontWeight: 700, color: C.grey600, display: "block", marginBottom: 6 }}>Email</label>
        <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@team.com" style={{ width: "100%", padding: "14px 16px", borderRadius: 12, background: C.grey100, border: `1.5px solid ${C.grey200}`, color: C.navy, fontSize: 15, fontWeight: 500, outline: "none", boxSizing: "border-box", fontFamily: F.body, marginBottom: 18 }} />

        <label style={{ fontSize: 12, fontWeight: 700, color: C.grey600, display: "block", marginBottom: 6 }}>Password</label>
        <input type="password" value={pw} onChange={e => setPw(e.target.value)} placeholder="••••••••" onKeyDown={e => e.key === "Enter" && go()} style={{ width: "100%", padding: "14px 16px", borderRadius: 12, background: C.grey100, border: `1.5px solid ${C.grey200}`, color: C.navy, fontSize: 15, fontWeight: 500, outline: "none", boxSizing: "border-box", fontFamily: F.body, marginBottom: 10 }} />

        {err && <div style={{ fontSize: 13, color: C.red, fontWeight: 600, padding: "8px 14px", borderRadius: 10, background: C.redSoft, marginBottom: 10 }}>{err}</div>}

        <button onClick={go} style={{ width: "100%", padding: "16px", borderRadius: 14, border: "none", background: C.navy, color: C.white, fontSize: 16, fontWeight: 800, cursor: "pointer", marginTop: 10, letterSpacing: -0.3, boxShadow: "0 4px 20px rgba(12,26,62,0.25)" }}>Sign In</button>
        <p style={{ margin: "18px 0 0", fontSize: 12, color: C.grey400, textAlign: "center", lineHeight: 1.6 }}>Need access? Contact your team admin.</p>

        {/* Demo credentials toggle */}
        <button onClick={() => setShowHelp(!showHelp)} style={{ display: "block", margin: "16px auto 0", background: "none", border: "none", color: C.blue, fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: F.body }}>
          {showHelp ? "Hide" : "Show"} demo logins
        </button>
        {showHelp && (
          <div style={{ marginTop: 12, padding: "16px", borderRadius: 14, background: C.grey100, border: `1.5px solid ${C.grey200}` }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: C.grey400, letterSpacing: 1, marginBottom: 10 }}>DEMO CREDENTIALS</div>
            {[
              { label: "🔑 Admin", email: "admin@truenorth.com", pw: "admin2025" },
              { label: "📋 Coach", email: "coach@truenorth.com", pw: "coach2025" },
              { label: "🏐 Player", email: "alex@team.com", pw: "player123" },
            ].map(c => (
              <button key={c.label} onClick={() => { setEmail(c.email); setPw(c.pw); setShowHelp(false); setErr(""); }} style={{
                display: "flex", justifyContent: "space-between", alignItems: "center",
                width: "100%", padding: "10px 12px", marginBottom: 6, borderRadius: 10,
                background: C.white, border: `1.5px solid ${C.grey200}`,
                cursor: "pointer", textAlign: "left",
              }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: C.navy }}>{c.label}</span>
                <span style={{ fontSize: 11, color: C.grey400, fontFamily: F.mono }}>{c.email}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   SHARED COMPONENTS
   ═══════════════════════════════════════════════════════════════════════════ */

function Avatar({ initials, size = 40, bg }) {
  return <div style={{ width: size, height: size, borderRadius: size * 0.35, background: bg || C.grey100, display: "flex", alignItems: "center", justifyContent: "center", fontSize: size * 0.32, fontWeight: 800, color: C.navy, fontFamily: F.mono, letterSpacing: -0.5, flexShrink: 0 }}>{initials}</div>;
}

function Badge({ children, color = C.green, bg }) {
  return <span style={{ fontSize: 10, fontWeight: 800, letterSpacing: 0.8, padding: "3px 8px", borderRadius: 6, background: bg || `${color}12`, color }}>{children}</span>;
}

function Header({ title, subtitle, right, onLogout }) {
  return (
    <div style={{ padding: "18px 20px 14px", position: "sticky", top: 0, zIndex: 100, background: C.white, borderBottom: `1.5px solid ${C.border}` }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 2 }}>
            <span style={{ fontSize: 16 }}>🧭</span>
            <span style={{ fontSize: 10, fontWeight: 800, letterSpacing: 2.5, color: C.blue }}>TRUE NORTH</span>
          </div>
          <h1 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: C.navy, letterSpacing: -0.5 }}>{title}</h1>
          {subtitle && <p style={{ margin: "2px 0 0", fontSize: 12, color: C.grey400, fontWeight: 500 }}>{subtitle}</p>}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {right}
          <button onClick={onLogout} style={{ background: C.grey100, border: `1px solid ${C.grey200}`, borderRadius: 10, padding: "8px 14px", color: C.grey600, fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: F.body }}>Sign Out</button>
        </div>
      </div>
    </div>
  );
}

function TabBar({ tabs, active, onChange, color = C.navy }) {
  return (
    <div style={{ display: "flex", gap: 4, padding: "14px 20px 0" }}>
      {tabs.map(t => (
        <button key={t.id} onClick={() => onChange(t.id)} style={{
          flex: 1, padding: "11px 6px", borderRadius: 12, border: "none",
          background: active === t.id ? color : "transparent",
          color: active === t.id ? C.white : C.grey400,
          fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: F.body,
          transition: "all 0.15s",
        }}>{t.icon} {t.label}</button>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   REACTIONS + COMMENTS
   ═══════════════════════════════════════════════════════════════════════════ */

function Reactions({ rx, onRx }) {
  const [pick, setPick] = useState(false);
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 6, alignItems: "center", marginBottom: 10 }}>
      {Object.entries(rx).map(([e, u]) => {
        const mine = u.includes(1);
        return <button key={e} onClick={() => onRx(e)} style={{ padding: "4px 10px", borderRadius: 20, border: "none", background: mine ? C.blueSoft : C.grey100, outline: mine ? `1.5px solid ${C.blue}44` : "none", color: C.navy, fontSize: 13, cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}><span>{e}</span><span style={{ fontSize: 11, fontWeight: 700, color: mine ? C.blue : C.grey400, fontFamily: F.mono }}>{u.length}</span></button>;
      })}
      <div style={{ position: "relative" }}>
        <button onClick={() => setPick(!pick)} style={{ width: 30, height: 30, borderRadius: 20, border: "none", background: C.grey100, color: C.grey400, fontSize: 14, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 }}>+</button>
        {pick && <div style={{ position: "absolute", bottom: "calc(100% + 8px)", left: "50%", transform: "translateX(-50%)", background: C.white, borderRadius: 14, padding: "8px 6px", border: `1.5px solid ${C.grey200}`, display: "flex", gap: 2, zIndex: 20, boxShadow: "0 12px 40px rgba(0,0,0,0.1)" }}>
          {EMOJIS.map(e => <button key={e} onClick={() => { onRx(e); setPick(false); }} style={{ width: 36, height: 36, borderRadius: 10, border: "none", background: "transparent", fontSize: 20, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>{e}</button>)}
        </div>}
      </div>
    </div>
  );
}

function Comments({ comments, onAdd }) {
  const [exp, setExp] = useState(false);
  const [txt, setTxt] = useState("");
  const vis = exp ? comments : comments.slice(0, 2);
  const send = () => { if (txt.trim()) { onAdd(txt.trim()); setTxt(""); } };
  return (
    <div>
      {comments.length > 2 && !exp && <button onClick={() => setExp(true)} style={{ background: "none", border: "none", color: C.blue, fontSize: 12, fontWeight: 600, cursor: "pointer", padding: "0 0 8px" }}>View all {comments.length} comments</button>}
      {vis.map(c => { const u = PLAYERS.find(p => p.id === c.uid); return (
        <div key={c.id} style={{ display: "flex", gap: 10, marginBottom: 10 }}>
          <Avatar initials={u?.avatar || "?"} size={26} />
          <div><div style={{ fontSize: 13, lineHeight: 1.5 }}><span style={{ fontWeight: 700, color: C.navy }}>{u?.name}</span> <span style={{ color: C.textMid }}>{c.text}</span></div><div style={{ fontSize: 10, color: C.grey400, marginTop: 2, fontFamily: F.mono }}>{c.t}</div></div>
        </div>);
      })}
      <div style={{ display: "flex", gap: 8, alignItems: "center", padding: "8px 12px", borderRadius: 12, background: C.grey100, border: `1px solid ${C.grey200}`, marginTop: 4 }}>
        <Avatar initials="AT" size={24} bg={C.blueSoft} />
        <input value={txt} onChange={e => setTxt(e.target.value)} onKeyDown={e => e.key === "Enter" && send()} placeholder="Add a comment..." style={{ flex: 1, background: "none", border: "none", outline: "none", color: C.navy, fontSize: 13, fontFamily: F.body }} />
        {txt.trim() && <button onClick={send} style={{ background: C.navy, border: "none", borderRadius: 8, padding: "6px 12px", color: C.white, fontSize: 11, fontWeight: 700, cursor: "pointer" }}>Send</button>}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   FEED POST
   ═══════════════════════════════════════════════════════════════════════════ */

function Post({ p, onRx, onCmt }) {
  const u = PLAYERS.find(m => m.id === p.uid);
  const w = WTYPES.find(t => t.id === p.type);
  const urgent = p.exp.includes("h") && !p.exp.includes("d");
  return (
    <div style={{ background: C.card, border: `1.5px solid ${C.border}`, borderRadius: 18, padding: 20, marginBottom: 14, boxShadow: "0 1px 4px rgba(0,0,0,0.03)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <Avatar initials={u?.avatar} size={44} bg={C.blueSoft} />
          <div><div style={{ fontWeight: 700, fontSize: 15, color: C.navy }}>{u?.name}</div><div style={{ fontSize: 12, color: C.grey400, marginTop: 1 }}>{w?.icon} {w?.label} · {ago(p.ts)} ago</div></div>
        </div>
        <span style={{ fontSize: 10, fontWeight: 700, padding: "3px 8px", borderRadius: 6, background: urgent ? C.redSoft : C.grey100, color: urgent ? C.red : C.grey400, fontFamily: F.mono }}>⏱ {p.exp}</span>
      </div>

      {/* Media placeholder */}
      <div style={{ background: C.grey100, borderRadius: 14, height: 170, marginBottom: 14, display: "flex", alignItems: "center", justifyContent: "center", border: `1px solid ${C.grey200}`, position: "relative" }}>
        <div style={{ position: "absolute", bottom: 10, left: 10, background: C.navy, padding: "4px 10px", borderRadius: 6, fontSize: 10, fontWeight: 700, color: "rgba(255,255,255,0.9)", fontFamily: F.mono }}>📷 {p.vf.at}</div>
        {p.vf.loc && <div style={{ position: "absolute", bottom: 10, right: 10, background: C.navy, padding: "4px 10px", borderRadius: 6, fontSize: 10, fontWeight: 700, color: "rgba(255,255,255,0.9)", fontFamily: F.mono }}>📍 {p.vf.loc}</div>}
        <div style={{ textAlign: "center" }}><div style={{ fontSize: 32, marginBottom: 4 }}>{p.media === "video" ? "▶️" : "📸"}</div><div style={{ fontSize: 10, color: C.grey400, fontWeight: 600, letterSpacing: 0.5 }}>{p.media === "video" ? "TAP TO PLAY" : "WORKOUT PHOTO"}</div></div>
      </div>

      {/* Verification */}
      <div style={{ padding: "9px 12px", borderRadius: 10, marginBottom: 14, background: p.vf.ok ? C.greenSoft : C.amberSoft, border: `1px solid ${p.vf.ok ? C.green : C.amber}18`, display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ fontSize: 13 }}>{p.vf.ok ? "✅" : "⚠️"}</span>
        <div>
          <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: 0.8, color: p.vf.ok ? C.green : C.amber }}>{p.vf.ok ? "VERIFIED" : "UNVERIFIED"}</div>
          <div style={{ fontSize: 11, color: C.grey400, marginTop: 1 }}>{p.vf.at}{p.vf.loc ? ` · ${p.vf.loc}` : ""}{p.vf.speed ? ` · ${p.vf.speed}` : ""}</div>
        </div>
      </div>

      <p style={{ fontSize: 14, color: C.text, margin: "0 0 12px", lineHeight: 1.55 }}>{p.caption}</p>
      <div style={{ fontSize: 11, color: C.grey400, fontFamily: F.mono, marginBottom: 14 }}>+{w?.pts}{p.vf.ok ? " +15 verified" : ""} pts</div>
      <div style={{ height: 1, background: C.grey200, marginBottom: 14 }} />
      <Reactions rx={p.rx} onRx={e => onRx(p.id, e)} />
      <Comments comments={p.comments} onAdd={t => onCmt(p.id, t)} />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   LEADERBOARD
   ═══════════════════════════════════════════════════════════════════════════ */

function Board({ period }) {
  const sorted = [...PLAYERS].sort((a, b) => period === "wk" ? b.wkPts - a.wkPts : b.pts - a.pts);
  const medals = ["🥈", "🥇", "🥉"];
  const top = sorted.slice(0, 3);
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-end", gap: 10, marginBottom: 28, padding: "16px 0" }}>
        {[top[1], top[0], top[2]].map((p, i) => {
          if (!p) return null;
          const h = [100, 130, 78][i];
          const first = i === 1;
          return (
            <div key={p.id} style={{ textAlign: "center", flex: 1, maxWidth: 110 }}>
              <Avatar initials={p.avatar} size={first ? 48 : 40} bg={first ? C.blueSoft : C.grey100} />
              <div style={{ fontSize: 12, fontWeight: 700, color: C.navy, marginTop: 6, marginBottom: 2 }}>{p.name}</div>
              <div style={{ fontSize: 11, color: C.grey400, marginBottom: 8 }}>{period === "wk" ? p.wkPts : p.pts} pts</div>
              <div style={{ height: h, background: first ? C.blueSoft : C.grey100, borderRadius: "14px 14px 0 0", border: `1.5px solid ${first ? C.blue + "22" : C.grey200}`, borderBottom: "none", display: "flex", alignItems: "flex-start", justifyContent: "center", paddingTop: 14 }}><span style={{ fontSize: 22 }}>{medals[i]}</span></div>
            </div>
          );
        })}
      </div>
      {sorted.slice(3).map((p, i) => (
        <div key={p.id} style={{ display: "flex", alignItems: "center", gap: 14, padding: "13px 16px", marginBottom: 6, background: p.id === 1 ? C.blueSoft : C.card, borderRadius: 12, border: `1.5px solid ${p.id === 1 ? C.blue + "30" : C.border}` }}>
          <span style={{ fontSize: 13, fontWeight: 700, color: C.grey400, width: 22, textAlign: "center", fontFamily: F.mono }}>{i + 4}</span>
          <Avatar initials={p.avatar} size={36} />
          <div style={{ flex: 1 }}><div style={{ fontWeight: 600, fontSize: 14, color: C.navy }}>{p.name} {p.id === 1 && <span style={{ fontSize: 10, color: C.blue }}>(YOU)</span>}</div><div style={{ fontSize: 11, color: C.grey400 }}>🔥 {p.streak}d streak</div></div>
          <div style={{ fontWeight: 800, fontSize: 15, color: C.navy, fontFamily: F.mono }}>{period === "wk" ? p.wkPts : p.pts}</div>
        </div>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   CAPTURE SCREEN
   ═══════════════════════════════════════════════════════════════════════════ */

function Capture({ onDone, onClose }) {
  const [cd, setCd] = useState(null);
  const [got, setGot] = useState(false);
  const [mt, setMt] = useState("photo");
  const snap = () => { setCd(3); const iv = setInterval(() => setCd(p => { if (p <= 1) { clearInterval(iv); setGot(true); return null; } return p - 1; }), 600); };
  return (
    <div style={{ position: "fixed", inset: 0, background: C.navy, zIndex: 1000, display: "flex", flexDirection: "column", fontFamily: F.body }}>
      <div style={{ padding: "16px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <button onClick={onClose} style={{ background: "rgba(255,255,255,0.08)", border: "none", padding: "8px 16px", borderRadius: 10, color: C.white, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>✕ Cancel</button>
        <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: 1.5, color: C.red, display: "flex", alignItems: "center", gap: 6 }}><span style={{ width: 8, height: 8, borderRadius: "50%", background: C.red, animation: "pulse 1.5s infinite" }} />LIVE CAPTURE ONLY</div>
      </div>
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ width: "82%", maxWidth: 320, aspectRatio: "3/4", borderRadius: 20, overflow: "hidden", position: "relative", background: got ? C.navyAlt : "linear-gradient(135deg, #080e22, #0C1A3E)", border: "2px solid rgba(255,255,255,0.08)" }}>
          {!got && <>{[33.3, 66.6].map(p => <div key={`h${p}`} style={{ position: "absolute", top: `${p}%`, left: 0, right: 0, height: 1, background: "rgba(255,255,255,0.05)" }} />)}{[33.3, 66.6].map(p => <div key={`v${p}`} style={{ position: "absolute", left: `${p}%`, top: 0, bottom: 0, width: 1, background: "rgba(255,255,255,0.05)" }} />)}</>}
          {got && <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}><div style={{ textAlign: "center" }}><div style={{ fontSize: 48, marginBottom: 10 }}>✅</div><div style={{ fontSize: 15, fontWeight: 700, color: C.green }}>Captured</div><div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", marginTop: 4 }}>Timestamp & location locked</div></div></div>}
          {cd !== null && !got && <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}><div style={{ fontSize: 72, fontWeight: 900, color: C.white, fontFamily: F.mono }}>{cd}</div></div>}
          <div style={{ position: "absolute", bottom: 12, left: 12, right: 12, display: "flex", justifyContent: "space-between" }}>
            <div style={{ background: "rgba(0,0,0,0.5)", padding: "4px 10px", borderRadius: 6, fontSize: 10, fontWeight: 700, color: "rgba(255,255,255,0.7)", fontFamily: F.mono }}>📷 {now()}</div>
            <div style={{ background: "rgba(0,0,0,0.5)", padding: "4px 10px", borderRadius: 6, fontSize: 10, fontWeight: 700, color: "rgba(255,255,255,0.7)", fontFamily: F.mono }}>📍 GPS</div>
          </div>
        </div>
      </div>
      <div style={{ padding: "20px 20px 40px", display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
        <div style={{ display: "flex", gap: 6 }}>{["photo", "video"].map(m => <button key={m} onClick={() => setMt(m)} style={{ padding: "8px 20px", borderRadius: 20, border: "none", background: mt === m ? "rgba(255,255,255,0.12)" : "transparent", color: mt === m ? C.white : "rgba(255,255,255,0.3)", fontSize: 13, fontWeight: 700, cursor: "pointer", textTransform: "capitalize" }}>{m === "photo" ? "📸" : "🎥"} {m}</button>)}</div>
        {!got ? <button onClick={snap} disabled={cd !== null} style={{ width: 70, height: 70, borderRadius: "50%", background: mt === "video" ? C.red : "#fff", border: "4px solid rgba(255,255,255,0.2)", cursor: cd ? "default" : "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>{mt === "video" && <div style={{ width: 22, height: 22, borderRadius: 4, background: "#fff" }} />}</button>
          : <button onClick={() => onDone(mt)} style={{ padding: "16px 48px", borderRadius: 14, border: "none", background: C.blue, color: C.white, fontSize: 15, fontWeight: 800, cursor: "pointer" }}>Continue →</button>}
        <div style={{ fontSize: 11, color: "rgba(255,255,255,0.2)", textAlign: "center", maxWidth: 260 }}>{got ? "⏱ 15 min to post" : "Gallery uploads disabled"}</div>
      </div>
      <style>{`@keyframes pulse{0%,100%{opacity:1}50%{opacity:.3}}`}</style>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   POST MODAL
   ═══════════════════════════════════════════════════════════════════════════ */

function PostModal({ media, onClose, onPost }) {
  const [sel, setSel] = useState(null);
  const [cap, setCap] = useState("");
  const ct = useRef(now()), cl = useRef(randLoc());
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(12,26,62,0.6)", backdropFilter: "blur(20px)", zIndex: 1000, display: "flex", alignItems: "flex-end", justifyContent: "center", fontFamily: F.body }}>
      <div style={{ background: C.white, borderRadius: "24px 24px 0 0", width: "100%", maxWidth: 480, maxHeight: "85vh", overflow: "auto", padding: "28px 24px 40px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <h3 style={{ margin: 0, fontSize: 20, fontWeight: 800, color: C.navy }}>Post Workout</h3>
          <button onClick={onClose} style={{ background: C.grey100, border: "none", width: 32, height: 32, borderRadius: 8, color: C.grey400, fontSize: 16, cursor: "pointer" }}>✕</button>
        </div>
        <div style={{ padding: "12px 14px", borderRadius: 12, marginBottom: 24, background: C.greenSoft, border: `1px solid ${C.green}18`, display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 16 }}>✅</span>
          <div><div style={{ fontSize: 10, fontWeight: 800, color: C.green, letterSpacing: 0.5 }}>AUTO-VERIFIED</div><div style={{ fontSize: 11, color: C.grey400, marginTop: 2 }}>📷 {ct.current} · 📍 {cl.current}</div></div>
        </div>
        <div style={{ fontSize: 11, fontWeight: 700, color: C.grey400, letterSpacing: 1, marginBottom: 10 }}>WORKOUT TYPE</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 24 }}>
          {WTYPES.map(w => <button key={w.id} onClick={() => setSel(w.id)} style={{ padding: "10px 16px", borderRadius: 12, border: `2px solid ${sel === w.id ? C.navy : C.grey200}`, background: sel === w.id ? C.navy : C.white, color: sel === w.id ? C.white : C.grey600, fontSize: 13, fontWeight: 600, cursor: "pointer", transition: "all 0.12s" }}>{w.icon} {w.label}</button>)}
        </div>
        <div style={{ fontSize: 11, fontWeight: 700, color: C.grey400, letterSpacing: 1, marginBottom: 10 }}>CAPTION</div>
        <textarea value={cap} onChange={e => setCap(e.target.value)} placeholder="What did you crush today?" style={{ width: "100%", height: 80, borderRadius: 12, background: C.grey100, border: `1.5px solid ${C.grey200}`, color: C.navy, fontSize: 14, padding: "14px 16px", resize: "none", outline: "none", boxSizing: "border-box", fontFamily: F.body, marginBottom: 24 }} />
        <button onClick={() => { if (sel) onPost({ type: sel, caption: cap, media, captureTime: ct.current, location: cl.current }); }} disabled={!sel} style={{ width: "100%", padding: "16px", borderRadius: 14, border: "none", background: sel ? C.navy : C.grey200, color: sel ? C.white : C.grey400, fontSize: 16, fontWeight: 800, cursor: sel ? "pointer" : "default" }}>Post Workout 🚀</button>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   VIDEO LIBRARY
   ═══════════════════════════════════════════════════════════════════════════ */

function Library() {
  const [filt, setFilt] = useState("all");
  const [sel, setSel] = useState(null);
  const list = filt === "all" ? VIDEOS : VIDEOS.filter(v => v.cat === filt);
  if (sel) {
    const w = WTYPES.find(t => t.id === sel.cat);
    return (<div>
      <button onClick={() => setSel(null)} style={{ background: "none", border: "none", color: C.blue, fontSize: 13, fontWeight: 600, cursor: "pointer", padding: "0 0 16px" }}>← Back</button>
      <div style={{ background: C.grey100, borderRadius: 16, height: 200, display: "flex", alignItems: "center", justifyContent: "center", border: `1px solid ${C.grey200}`, marginBottom: 20 }}><div style={{ textAlign: "center" }}><div style={{ fontSize: 44, marginBottom: 6 }}>▶️</div><div style={{ fontSize: 11, color: C.grey400, fontWeight: 600 }}>PLAY DEMO</div></div></div>
      <h3 style={{ margin: "0 0 6px", fontSize: 20, fontWeight: 800, color: C.navy }}>{sel.title}</h3>
      <div style={{ display: "flex", gap: 6, marginBottom: 16 }}><Badge color={C.blue}>{w?.icon} {w?.label}</Badge><Badge color={C.grey600} bg={C.grey100}>🧑‍🏫 Coach</Badge><Badge color={C.grey400} bg={C.grey100}>{sel.dur}</Badge></div>
      <p style={{ fontSize: 14, color: C.textMid, lineHeight: 1.7, margin: 0 }}>{sel.desc}</p>
    </div>);
  }
  return (<div>
    <div style={{ display: "flex", gap: 6, marginBottom: 18, flexWrap: "wrap" }}>
      {[{ id: "all", label: "All", icon: "📚" }, ...WTYPES.map(w => ({ id: w.id, label: w.label, icon: w.icon }))].map(c => <button key={c.id} onClick={() => setFilt(c.id)} style={{ padding: "6px 14px", borderRadius: 10, border: "none", background: filt === c.id ? C.navy : C.grey100, color: filt === c.id ? C.white : C.grey400, fontSize: 12, fontWeight: 700, cursor: "pointer" }}>{c.icon} {c.label}</button>)}
    </div>
    {list.map(v => { const w = WTYPES.find(t => t.id === v.cat); return (
      <button key={v.id} onClick={() => setSel(v)} style={{ display: "flex", gap: 14, padding: 14, marginBottom: 8, borderRadius: 14, background: C.card, border: `1.5px solid ${C.border}`, cursor: "pointer", width: "100%", textAlign: "left" }}>
        <div style={{ width: 52, height: 52, borderRadius: 12, background: C.grey100, border: `1px solid ${C.grey200}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>{w?.icon}</div>
        <div style={{ flex: 1 }}><div style={{ fontWeight: 700, fontSize: 14, color: C.navy, marginBottom: 3 }}>{v.title}</div><div style={{ fontSize: 12, color: C.grey400 }}>{w?.icon} {w?.label} · {v.dur}</div></div>
      </button>);
    })}
  </div>);
}

/* ═══════════════════════════════════════════════════════════════════════════
   PLAYER ASSIGNMENTS — only sees their OWN
   ═══════════════════════════════════════════════════════════════════════════ */

function MyPlan({ assignments, uid, onDone }) {
  const mine = assignments.filter(a => a.to === "team" || (Array.isArray(a.to) && a.to.includes(uid)));
  if (!mine.length) return <div style={{ textAlign: "center", padding: "48px 0", color: C.grey400, fontSize: 14 }}>No assignments right now 😎</div>;
  return mine.map(a => {
    const d = a.done[uid];
    return (
      <div key={a.id} style={{ padding: 18, marginBottom: 12, borderRadius: 16, background: d ? C.greenSoft : C.card, border: `1.5px solid ${d ? C.green + "20" : C.border}` }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <div><div style={{ fontWeight: 700, fontSize: 16, color: C.navy, marginBottom: 3 }}>{d ? "✅ " : ""}{a.title}</div><div style={{ fontSize: 11, color: C.grey400, fontWeight: 600 }}>Coach Davis · Due {a.due}</div></div>
          {!d && <Badge color={C.red} bg={C.redSoft}>TODO</Badge>}
        </div>
        {a.exercises.map((ex, i) => { const vid = VIDEOS.find(v => v.id === ex.vid); return (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", marginBottom: 4, borderRadius: 10, background: C.grey100 }}>
            <span style={{ fontSize: 14 }}>{vid ? WTYPES.find(w => w.id === vid.cat)?.icon : "📋"}</span>
            <div style={{ flex: 1 }}><span style={{ fontSize: 13, fontWeight: 600, color: C.text }}>{ex.name}</span><span style={{ fontSize: 11, color: C.grey400, marginLeft: 8 }}>{ex.sets}</span></div>
            {vid && <span style={{ fontSize: 10, color: C.blue, fontWeight: 700 }}>▶ Demo</span>}
          </div>);
        })}
        {a.note && <div style={{ fontSize: 12, color: C.textMid, marginTop: 10, padding: "10px 12px", borderRadius: 10, background: C.blueSoft, lineHeight: 1.5, fontStyle: "italic" }}>💬 {a.note}</div>}
        {!d && <button onClick={() => onDone(a.id)} style={{ marginTop: 12, width: "100%", padding: "13px", borderRadius: 12, border: "none", background: C.green, color: C.white, fontSize: 14, fontWeight: 700, cursor: "pointer" }}>Mark Complete ✓</button>}
      </div>
    );
  });
}

/* ═══════════════════════════════════════════════════════════════════════════
   COACH VIEW
   ═══════════════════════════════════════════════════════════════════════════ */

function Coach({ assignments, setAssignments, onLogout }) {
  const [tab, setTab] = useState("team");
  const [modal, setModal] = useState(false);
  const comp = PLAYERS.map(m => { const as = assignments.filter(a => a.to === "team" || (Array.isArray(a.to) && a.to.includes(m.id))); return { ...m, total: as.length, dn: as.filter(a => a.done[m.id]).length }; });

  return (
    <div style={{ minHeight: "100vh", background: C.bg, fontFamily: F.body, maxWidth: 480, margin: "0 auto" }}>
      <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@500;700&display=swap" rel="stylesheet" />
      <Header title="Coach Dashboard" onLogout={onLogout} />
      <div style={{ padding: "14px 20px 0", display: "flex", gap: 8 }}>
        {[{ l: "Players", v: PLAYERS.length }, { l: "Plans", v: assignments.length }, { l: "Avg", v: `${Math.round(comp.reduce((s, m) => s + (m.total ? m.dn / m.total : 0), 0) / PLAYERS.length * 100)}%` }].map(s => (
          <div key={s.l} style={{ flex: 1, padding: "10px", borderRadius: 12, background: C.card, border: `1.5px solid ${C.border}`, textAlign: "center" }}><div style={{ fontSize: 10, color: C.grey400, fontWeight: 700, marginBottom: 2 }}>{s.l}</div><div style={{ fontSize: 16, fontWeight: 800, color: C.navy, fontFamily: F.mono }}>{s.v}</div></div>
        ))}
      </div>
      <TabBar tabs={[{ id: "team", label: "Team", icon: "👥" }, { id: "plans", label: "Plans", icon: "📋" }, { id: "library", label: "Library", icon: "📹" }]} active={tab} onChange={setTab} />
      <div style={{ padding: "18px 20px 40px" }}>
        {tab === "team" && comp.map(m => {
          const pct = m.total ? Math.round(m.dn / m.total * 100) : 0;
          return (
            <div key={m.id} style={{ display: "flex", alignItems: "center", gap: 14, padding: 16, marginBottom: 8, borderRadius: 14, background: C.card, border: `1.5px solid ${C.border}` }}>
              <Avatar initials={m.avatar} size={44} />
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 14, color: C.navy }}>{m.name}</div>
                <div style={{ fontSize: 11, color: C.grey400 }}>{m.role} · 🔥 {m.streak}d</div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 8 }}>
                  <div style={{ flex: 1, height: 6, borderRadius: 3, background: C.grey100, overflow: "hidden" }}><div style={{ width: `${pct}%`, height: "100%", borderRadius: 3, background: pct === 100 ? C.green : pct > 50 ? C.amber : C.red }} /></div>
                  <span style={{ fontSize: 11, fontWeight: 700, color: pct === 100 ? C.green : C.grey400, fontFamily: F.mono }}>{m.dn}/{m.total}</span>
                </div>
              </div>
            </div>);
        })}
        {tab === "plans" && (<div>
          <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 14 }}><button onClick={() => setModal(true)} style={{ padding: "10px 20px", borderRadius: 12, border: "none", background: C.navy, color: C.white, fontSize: 13, fontWeight: 700, cursor: "pointer" }}>+ New</button></div>
          {assignments.map(a => {
            const isT = a.to === "team"; const targets = isT ? PLAYERS : PLAYERS.filter(m => a.to.includes(m.id)); const dn = targets.filter(t => a.done[t.id]).length;
            return (
              <div key={a.id} style={{ padding: 18, marginBottom: 10, borderRadius: 14, background: C.card, border: `1.5px solid ${C.border}` }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                  <div><div style={{ fontWeight: 700, fontSize: 16, color: C.navy, marginBottom: 4 }}>{a.title}</div><div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}><Badge color={isT ? C.blue : C.amber} bg={isT ? C.blueSoft : C.amberSoft}>{isT ? "🏐 Team" : `👤 ${targets.map(t => t.name.split(" ")[0]).join(", ")}`}</Badge><Badge color={C.grey400} bg={C.grey100}>Due {a.due}</Badge></div></div>
                  <div style={{ textAlign: "center" }}><div style={{ fontSize: 18, fontWeight: 800, color: dn === targets.length ? C.green : C.navy, fontFamily: F.mono }}>{dn}/{targets.length}</div></div>
                </div>
                {a.exercises.map((ex, i) => <div key={i} style={{ padding: "8px 12px", marginBottom: 3, borderRadius: 8, background: C.grey100, fontSize: 13, fontWeight: 600, color: C.text }}>{ex.name} <span style={{ color: C.grey400, fontWeight: 500 }}>{ex.sets}</span></div>)}
                {a.note && <div style={{ fontSize: 12, color: C.textMid, marginTop: 8, padding: "8px 12px", borderRadius: 8, background: C.blueSoft, fontStyle: "italic" }}>💬 {a.note}</div>}
                <div style={{ display: "flex", gap: 4, marginTop: 10 }}>{targets.map(t => <div key={t.id} style={{ width: 30, height: 30, borderRadius: 8, background: a.done[t.id] ? C.greenSoft : C.grey100, border: `1.5px solid ${a.done[t.id] ? C.green + "40" : C.grey200}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, fontWeight: 800, color: C.navy, fontFamily: F.mono, position: "relative" }}>{t.avatar}{a.done[t.id] && <div style={{ position: "absolute", bottom: -3, right: -3, width: 12, height: 12, borderRadius: "50%", background: C.green, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 7, color: "#fff" }}>✓</div>}</div>)}</div>
              </div>);
          })}
        </div>)}
        {tab === "library" && <Library />}
      </div>
      {modal && <NewAssign onClose={() => setModal(false)} onSave={a => { setAssignments(p => [a, ...p]); setModal(false); }} />}
    </div>
  );
}

function NewAssign({ onClose, onSave }) {
  const [title, setTitle] = useState(""); const [at, setAt] = useState("team"); const [sp, setSp] = useState([]); const [exs, setExs] = useState([{ name: "", sets: "" }]); const [note, setNote] = useState("");
  const tog = id => setSp(p => p.includes(id) ? p.filter(x => x !== id) : [...p, id]);
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(12,26,62,0.6)", backdropFilter: "blur(20px)", zIndex: 1000, display: "flex", alignItems: "flex-end", justifyContent: "center", fontFamily: F.body }}>
      <div style={{ background: C.white, borderRadius: "24px 24px 0 0", width: "100%", maxWidth: 480, maxHeight: "90vh", overflow: "auto", padding: "28px 24px 40px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <h3 style={{ margin: 0, fontSize: 20, fontWeight: 800, color: C.navy }}>New Assignment</h3>
          <button onClick={onClose} style={{ background: C.grey100, border: "none", width: 32, height: 32, borderRadius: 8, color: C.grey400, cursor: "pointer", fontSize: 16 }}>✕</button>
        </div>
        <label style={{ fontSize: 11, fontWeight: 700, color: C.grey400, letterSpacing: 1, display: "block", marginBottom: 8 }}>TITLE</label>
        <input value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. Upper Body Power" style={{ width: "100%", padding: "12px 16px", borderRadius: 12, background: C.grey100, border: `1.5px solid ${C.grey200}`, color: C.navy, fontSize: 14, outline: "none", boxSizing: "border-box", fontFamily: F.body, marginBottom: 20 }} />
        <label style={{ fontSize: 11, fontWeight: 700, color: C.grey400, letterSpacing: 1, display: "block", marginBottom: 8 }}>ASSIGN TO</label>
        <div style={{ display: "flex", gap: 8, marginBottom: at === "individual" ? 10 : 20 }}>
          <button onClick={() => setAt("team")} style={{ flex: 1, padding: "12px", borderRadius: 12, border: `2px solid ${at === "team" ? C.navy : C.grey200}`, background: at === "team" ? C.navy : C.white, color: at === "team" ? C.white : C.grey600, fontSize: 13, fontWeight: 700, cursor: "pointer" }}>🏐 Full Team</button>
          <button onClick={() => setAt("individual")} style={{ flex: 1, padding: "12px", borderRadius: 12, border: `2px solid ${at === "individual" ? C.navy : C.grey200}`, background: at === "individual" ? C.navy : C.white, color: at === "individual" ? C.white : C.grey600, fontSize: 13, fontWeight: 700, cursor: "pointer" }}>👤 Individual</button>
        </div>
        {at === "individual" && <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 20 }}>{PLAYERS.map(m => <button key={m.id} onClick={() => tog(m.id)} style={{ padding: "6px 12px", borderRadius: 10, border: `1.5px solid ${sp.includes(m.id) ? C.blue : C.grey200}`, background: sp.includes(m.id) ? C.blueSoft : C.white, color: sp.includes(m.id) ? C.blue : C.grey400, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>{m.avatar} {m.name.split(" ")[0]}</button>)}</div>}
        <label style={{ fontSize: 11, fontWeight: 700, color: C.grey400, letterSpacing: 1, display: "block", marginBottom: 8 }}>EXERCISES</label>
        {exs.map((ex, i) => <div key={i} style={{ display: "flex", gap: 8, marginBottom: 8 }}>
          <input value={ex.name} onChange={e => setExs(p => p.map((x, j) => j === i ? { ...x, name: e.target.value } : x))} placeholder="Exercise" style={{ flex: 2, padding: "10px 14px", borderRadius: 10, background: C.grey100, border: `1.5px solid ${C.grey200}`, color: C.navy, fontSize: 13, outline: "none", fontFamily: F.body }} />
          <input value={ex.sets} onChange={e => setExs(p => p.map((x, j) => j === i ? { ...x, sets: e.target.value } : x))} placeholder="4×8" style={{ flex: 1, padding: "10px 14px", borderRadius: 10, background: C.grey100, border: `1.5px solid ${C.grey200}`, color: C.navy, fontSize: 13, outline: "none", fontFamily: F.body }} />
        </div>)}
        <button onClick={() => setExs(p => [...p, { name: "", sets: "" }])} style={{ background: C.grey100, border: `1.5px dashed ${C.grey200}`, borderRadius: 10, padding: 10, width: "100%", color: C.grey400, fontSize: 12, fontWeight: 600, cursor: "pointer", marginBottom: 20 }}>+ Add Exercise</button>
        <label style={{ fontSize: 11, fontWeight: 700, color: C.grey400, letterSpacing: 1, display: "block", marginBottom: 8 }}>NOTE</label>
        <textarea value={note} onChange={e => setNote(e.target.value)} placeholder="Tips or instructions..." style={{ width: "100%", height: 60, borderRadius: 12, background: C.grey100, border: `1.5px solid ${C.grey200}`, color: C.navy, fontSize: 13, padding: "12px 16px", resize: "none", outline: "none", boxSizing: "border-box", fontFamily: F.body, marginBottom: 20 }} />
        <button onClick={() => { if (title && exs.some(e => e.name)) onSave({ id: Date.now(), title, due: "May 12", to: at === "team" ? "team" : sp, exercises: exs.filter(e => e.name).map(e => ({ ...e, vid: null })), done: {}, note }); }} disabled={!title} style={{ width: "100%", padding: "16px", borderRadius: 14, border: "none", background: title ? C.navy : C.grey200, color: title ? C.white : C.grey400, fontSize: 16, fontWeight: 800, cursor: title ? "pointer" : "default" }}>Assign Workout 📋</button>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   ADMIN VIEW
   ═══════════════════════════════════════════════════════════════════════════ */

function Admin({ onLogout }) {
  const [pending, setPending] = useState(PENDING);
  const [roster, setRoster] = useState(PLAYERS);
  const [invite, setInvite] = useState("");
  const [flash, setFlash] = useState(null);
  const [adminTab, setAdminTab] = useState("manage");
  const [playerPasswords, setPlayerPasswords] = useState(
    () => Object.fromEntries(CREDENTIALS.players.map(p => [p.email, p.password]))
  );
  const [coachPw, setCoachPw] = useState(CREDENTIALS.coach.password);
  const [adminPw, setAdminPw] = useState(CREDENTIALS.admin.password);
  const [visiblePw, setVisiblePw] = useState({});
  const [editingPw, setEditingPw] = useState(null);
  const [newPwVal, setNewPwVal] = useState("");
  const show = msg => { setFlash(msg); setTimeout(() => setFlash(null), 3000); };
  const toggleVis = key => setVisiblePw(p => ({ ...p, [key]: !p[key] }));

  const resetPw = (key, type) => {
    if (!newPwVal.trim()) return;
    if (type === "player") setPlayerPasswords(p => ({ ...p, [key]: newPwVal }));
    else if (type === "coach") setCoachPw(newPwVal);
    else if (type === "admin") setAdminPw(newPwVal);
    setEditingPw(null); setNewPwVal("");
    show(`Password updated for ${key}`);
  };

  return (
    <div style={{ minHeight: "100vh", background: C.bg, fontFamily: F.body, maxWidth: 480, margin: "0 auto" }}>
      <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@500;700&display=swap" rel="stylesheet" />
      <Header title="Admin Panel" subtitle="Manage team access" onLogout={onLogout} />

      <TabBar tabs={[{ id: "manage", label: "Manage", icon: "👥" }, { id: "logins", label: "Logins", icon: "🔐" }]} active={adminTab} onChange={setAdminTab} />

      <div style={{ padding: "20px" }}>
        {flash && <div style={{ padding: "12px 16px", borderRadius: 12, marginBottom: 16, background: C.greenSoft, border: `1px solid ${C.green}22`, fontSize: 13, fontWeight: 600, color: C.green, textAlign: "center" }}>✅ {flash}</div>}

        {adminTab === "manage" && <>
          {/* Invite */}
          <div style={{ padding: 20, borderRadius: 16, background: C.card, border: `1.5px solid ${C.border}`, marginBottom: 28 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: C.grey400, letterSpacing: 1, marginBottom: 10 }}>INVITE BY EMAIL</div>
            <div style={{ display: "flex", gap: 8 }}>
              <input value={invite} onChange={e => setInvite(e.target.value)} onKeyDown={e => { if (e.key === "Enter" && invite.includes("@")) { show(`Invite sent to ${invite}`); setInvite(""); } }} placeholder="player@team.com" style={{ flex: 1, padding: "12px 16px", borderRadius: 12, background: C.grey100, border: `1.5px solid ${C.grey200}`, color: C.navy, fontSize: 14, outline: "none", fontFamily: F.body }} />
              <button onClick={() => { if (invite.includes("@")) { show(`Invite sent to ${invite}`); setInvite(""); } }} style={{ padding: "12px 20px", borderRadius: 12, border: "none", background: C.navy, color: C.white, fontSize: 13, fontWeight: 700, cursor: "pointer", whiteSpace: "nowrap" }}>Send Invite</button>
            </div>
          </div>

          {/* Pending */}
          <div style={{ fontSize: 11, fontWeight: 700, color: C.grey400, letterSpacing: 1, marginBottom: 10 }}>PENDING APPROVAL ({pending.length})</div>
          {!pending.length && <div style={{ padding: "28px 0", textAlign: "center", color: C.grey400, fontSize: 13 }}>No pending requests</div>}
          {pending.map(u => (
            <div key={u.id} style={{ display: "flex", alignItems: "center", gap: 14, padding: 16, marginBottom: 8, borderRadius: 14, background: C.card, border: `1.5px solid ${C.border}` }}>
              <div style={{ width: 46, height: 46, borderRadius: 14, background: C.amberSoft, border: `1.5px solid ${C.amber}25`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>⏳</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 14, color: C.navy }}>{u.name}</div>
                <div style={{ fontSize: 11, color: C.grey400 }}>{u.email} · {u.role}</div>
                <div style={{ fontSize: 10, color: C.grey400, marginTop: 1 }}>Requested {u.date}</div>
              </div>
              <div style={{ display: "flex", gap: 6 }}>
                <button onClick={() => { setPending(p => p.filter(x => x.id !== u.id)); setRoster(p => [...p, { ...u, id: u.id, avatar: u.name.split(" ").map(w => w[0]).join(""), streak: 0, pts: 0, wkPts: 0 }]); show(`${u.name} approved`); }} style={{ padding: "8px 16px", borderRadius: 10, border: "none", background: C.green, color: C.white, fontSize: 12, fontWeight: 700, cursor: "pointer" }}>Approve</button>
                <button onClick={() => setPending(p => p.filter(x => x.id !== u.id))} style={{ padding: "8px 16px", borderRadius: 10, border: "none", background: C.redSoft, color: C.red, fontSize: 12, fontWeight: 700, cursor: "pointer" }}>Deny</button>
              </div>
            </div>
          ))}

          {/* Roster */}
          <div style={{ fontSize: 11, fontWeight: 700, color: C.grey400, letterSpacing: 1, marginTop: 28, marginBottom: 10 }}>ACTIVE ROSTER ({roster.length})</div>
          {roster.map(u => (
            <div key={u.id} style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 16px", marginBottom: 6, borderRadius: 12, background: C.card, border: `1.5px solid ${C.border}` }}>
              <Avatar initials={u.avatar} size={36} />
              <div style={{ flex: 1 }}><div style={{ fontWeight: 600, fontSize: 14, color: C.navy }}>{u.name}</div><div style={{ fontSize: 11, color: C.grey400 }}>{u.email}</div></div>
              <Badge color={C.green} bg={C.greenSoft}>Active</Badge>
            </div>
          ))}
        </>}

        {adminTab === "logins" && <>
          {/* Staff credentials */}
          <div style={{ fontSize: 11, fontWeight: 700, color: C.grey400, letterSpacing: 1, marginBottom: 10 }}>STAFF ACCOUNTS</div>
          {[
            { label: "🔑 Admin", email: CREDENTIALS.admin.email, pw: adminPw, key: "admin", type: "admin" },
            { label: "📋 Coach", email: CREDENTIALS.coach.email, pw: coachPw, key: "coach", type: "coach" },
          ].map(acct => (
            <div key={acct.key} style={{ padding: 16, marginBottom: 8, borderRadius: 14, background: C.card, border: `1.5px solid ${C.border}` }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                <span style={{ fontSize: 14, fontWeight: 700, color: C.navy }}>{acct.label}</span>
                <Badge color={C.blue} bg={C.blueSoft}>{acct.type}</Badge>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 12px", borderRadius: 10, background: C.grey100, marginBottom: 6 }}>
                <span style={{ fontSize: 11, color: C.grey400, fontWeight: 600, width: 52, flexShrink: 0 }}>Email</span>
                <span style={{ fontSize: 13, color: C.navy, fontWeight: 600, fontFamily: F.mono, flex: 1 }}>{acct.email}</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 12px", borderRadius: 10, background: C.grey100 }}>
                <span style={{ fontSize: 11, color: C.grey400, fontWeight: 600, width: 52, flexShrink: 0 }}>Pass</span>
                <span style={{ fontSize: 13, color: C.navy, fontWeight: 600, fontFamily: F.mono, flex: 1 }}>{visiblePw[acct.key] ? acct.pw : "••••••••"}</span>
                <button onClick={() => toggleVis(acct.key)} style={{ background: "none", border: "none", fontSize: 14, cursor: "pointer", padding: "2px 6px" }}>{visiblePw[acct.key] ? "🙈" : "👁️"}</button>
              </div>
              {editingPw === acct.key ? (
                <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                  <input value={newPwVal} onChange={e => setNewPwVal(e.target.value)} placeholder="New password" onKeyDown={e => e.key === "Enter" && resetPw(acct.email, acct.type)} style={{ flex: 1, padding: "10px 14px", borderRadius: 10, background: C.white, border: `1.5px solid ${C.grey200}`, color: C.navy, fontSize: 13, outline: "none", fontFamily: F.body }} />
                  <button onClick={() => resetPw(acct.email, acct.type)} style={{ padding: "10px 16px", borderRadius: 10, border: "none", background: C.navy, color: C.white, fontSize: 12, fontWeight: 700, cursor: "pointer" }}>Save</button>
                  <button onClick={() => { setEditingPw(null); setNewPwVal(""); }} style={{ padding: "10px 14px", borderRadius: 10, border: "none", background: C.grey100, color: C.grey400, fontSize: 12, fontWeight: 700, cursor: "pointer" }}>✕</button>
                </div>
              ) : (
                <button onClick={() => { setEditingPw(acct.key); setNewPwVal(""); }} style={{ marginTop: 8, padding: "8px 14px", borderRadius: 10, border: "none", background: C.blueSoft, color: C.blue, fontSize: 12, fontWeight: 700, cursor: "pointer" }}>Reset Password</button>
              )}
            </div>
          ))}

          {/* Player credentials */}
          <div style={{ fontSize: 11, fontWeight: 700, color: C.grey400, letterSpacing: 1, marginTop: 24, marginBottom: 10 }}>PLAYER ACCOUNTS ({CREDENTIALS.players.length})</div>
          {CREDENTIALS.players.map(p => {
            const player = PLAYERS.find(pl => pl.id === p.playerId);
            const pw = playerPasswords[p.email] || p.password;
            const key = `player-${p.email}`;
            return (
              <div key={p.email} style={{ padding: 14, marginBottom: 6, borderRadius: 14, background: C.card, border: `1.5px solid ${C.border}` }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
                  <Avatar initials={player?.avatar || "?"} size={36} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: 14, color: C.navy }}>{player?.name || "Unknown"}</div>
                    <div style={{ fontSize: 11, color: C.grey400 }}>{player?.role}</div>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 6, marginBottom: 6 }}>
                  <div style={{ flex: 1, padding: "8px 12px", borderRadius: 8, background: C.grey100 }}>
                    <div style={{ fontSize: 10, color: C.grey400, fontWeight: 600, marginBottom: 2 }}>Email</div>
                    <div style={{ fontSize: 12, color: C.navy, fontWeight: 600, fontFamily: F.mono }}>{p.email}</div>
                  </div>
                  <div style={{ flex: 1, padding: "8px 12px", borderRadius: 8, background: C.grey100, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div>
                      <div style={{ fontSize: 10, color: C.grey400, fontWeight: 600, marginBottom: 2 }}>Password</div>
                      <div style={{ fontSize: 12, color: C.navy, fontWeight: 600, fontFamily: F.mono }}>{visiblePw[key] ? pw : "••••••"}</div>
                    </div>
                    <button onClick={() => toggleVis(key)} style={{ background: "none", border: "none", fontSize: 13, cursor: "pointer", padding: "2px 4px" }}>{visiblePw[key] ? "🙈" : "👁️"}</button>
                  </div>
                </div>
                {editingPw === key ? (
                  <div style={{ display: "flex", gap: 6 }}>
                    <input value={newPwVal} onChange={e => setNewPwVal(e.target.value)} placeholder="New password" onKeyDown={e => e.key === "Enter" && resetPw(p.email, "player")} style={{ flex: 1, padding: "8px 12px", borderRadius: 8, background: C.white, border: `1.5px solid ${C.grey200}`, color: C.navy, fontSize: 12, outline: "none", fontFamily: F.body }} />
                    <button onClick={() => resetPw(p.email, "player")} style={{ padding: "8px 14px", borderRadius: 8, border: "none", background: C.navy, color: C.white, fontSize: 11, fontWeight: 700, cursor: "pointer" }}>Save</button>
                    <button onClick={() => { setEditingPw(null); setNewPwVal(""); }} style={{ padding: "8px 10px", borderRadius: 8, border: "none", background: C.grey100, color: C.grey400, fontSize: 11, fontWeight: 700, cursor: "pointer" }}>✕</button>
                  </div>
                ) : (
                  <button onClick={() => { setEditingPw(key); setNewPwVal(""); }} style={{ padding: "6px 12px", borderRadius: 8, border: "none", background: C.blueSoft, color: C.blue, fontSize: 11, fontWeight: 700, cursor: "pointer" }}>Reset Password</button>
                )}
              </div>
            );
          })}
        </>}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   ROOT APP
   ═══════════════════════════════════════════════════════════════════════════ */

export default function TrueNorth() {
  const [auth, setAuth] = useState(null);
  const [tab, setTab] = useState("feed");
  const [lbp, setLbp] = useState("all");
  const [showCap, setShowCap] = useState(false);
  const [showPost, setShowPost] = useState(false);
  const [capMedia, setCapMedia] = useState(null);
  const [posts, setPosts] = useState(INIT_POSTS);
  const [flash, setFlash] = useState(false);
  const [assgn, setAssgn] = useState(INIT_ASSIGNMENTS);

  if (!auth) return <SignIn onAuth={(result) => setAuth(result)} />;
  if (auth.role === "admin") return <Admin onLogout={() => setAuth(null)} />;
  if (auth.role === "coach") return <Coach assignments={assgn} setAssignments={setAssgn} onLogout={() => setAuth(null)} />;

  const me = PLAYERS[0];
  const capDone = mt => { setCapMedia(mt); setShowCap(false); setShowPost(true); };
  const post = ({ type, caption, media, captureTime, location }) => {
    const w = WTYPES.find(t => t.id === type);
    setPosts(p => [{ id: Date.now(), uid: 1, type, ts: Date.now(), caption: caption || `${w.label} done! 💪`, media: media || "photo", exp: "3d 0h", vf: { ok: true, at: captureTime, loc: location, speed: "1 min" }, rx: {}, comments: [] }, ...p]);
    setShowPost(false); setCapMedia(null); setTab("feed"); setFlash(true); setTimeout(() => setFlash(false), 2000);
  };
  const rx = (pid, e) => setPosts(p => p.map(x => { if (x.id !== pid) return x; const n = { ...x.rx }; if (!n[e]) n[e] = []; if (n[e].includes(1)) { n[e] = n[e].filter(i => i !== 1); if (!n[e].length) delete n[e]; } else n[e] = [...n[e], 1]; return { ...x, rx: n }; }));
  const cmt = (pid, t) => setPosts(p => p.map(x => x.id === pid ? { ...x, comments: [...x.comments, { id: Date.now(), uid: 1, text: t, t: "now" }] } : x));
  const done = aid => setAssgn(p => p.map(a => a.id === aid ? { ...a, done: { ...a.done, 1: true } } : a));

  return (
    <div style={{ minHeight: "100vh", background: C.bg, color: C.text, fontFamily: F.body, maxWidth: 480, margin: "0 auto", position: "relative" }}>
      <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@500;700&display=swap" rel="stylesheet" />
      <Header title="Stay the Course" onLogout={() => setAuth(null)} />

      {/* Stats */}
      <div style={{ display: "flex", gap: 8, padding: "14px 20px 0" }}>
        {[{ l: "Streak", v: `🔥 ${me.streak}d` }, { l: "Points", v: me.pts }, { l: "Rank", v: `#${[...PLAYERS].sort((a, b) => b.pts - a.pts).findIndex(m => m.id === 1) + 1}` }].map(s => (
          <div key={s.l} style={{ flex: 1, padding: "10px", borderRadius: 12, background: C.card, border: `1.5px solid ${C.border}`, textAlign: "center" }}>
            <div style={{ fontSize: 10, color: C.grey400, fontWeight: 700, marginBottom: 2 }}>{s.l}</div>
            <div style={{ fontSize: 16, fontWeight: 800, color: C.navy, fontFamily: F.mono }}>{s.v}</div>
          </div>
        ))}
      </div>

      <TabBar tabs={[{ id: "feed", label: "Feed", icon: "📱" }, { id: "plan", label: "My Plan", icon: "📋" }, { id: "board", label: "Board", icon: "🏆" }, { id: "library", label: "Library", icon: "📹" }]} active={tab} onChange={setTab} />

      <div style={{ padding: "18px 20px 100px" }}>
        {tab === "feed" && <div>
          {flash && <div style={{ padding: "12px 16px", borderRadius: 12, marginBottom: 14, background: C.greenSoft, border: `1px solid ${C.green}22`, fontSize: 13, fontWeight: 600, color: C.green, textAlign: "center" }}>✅ Posted & verified</div>}
          {posts.map(p => <Post key={p.id} p={p} onRx={rx} onCmt={cmt} />)}
        </div>}
        {tab === "plan" && <MyPlan assignments={assgn} uid={1} onDone={done} />}
        {tab === "board" && <div>
          <div style={{ display: "flex", gap: 6, marginBottom: 20 }}>{[["all", "All-Time"], ["wk", "This Week"]].map(([k, l]) => <button key={k} onClick={() => setLbp(k)} style={{ padding: "7px 16px", borderRadius: 10, border: "none", background: lbp === k ? C.navy : C.grey100, color: lbp === k ? C.white : C.grey400, fontSize: 12, fontWeight: 700, cursor: "pointer" }}>{l}</button>)}</div>
          <Board period={lbp} />
        </div>}
        {tab === "library" && <Library />}
      </div>

      <button onClick={() => setShowCap(true)} style={{ position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)", width: 60, height: 60, borderRadius: 18, background: C.navy, border: "none", color: C.white, fontSize: 26, cursor: "pointer", zIndex: 99, boxShadow: "0 8px 32px rgba(12,26,62,0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}>📷</button>

      {showCap && <Capture onDone={capDone} onClose={() => setShowCap(false)} />}
      {showPost && <PostModal media={capMedia} onClose={() => { setShowPost(false); setCapMedia(null); }} onPost={post} />}

      <style>{`*{box-sizing:border-box}::-webkit-scrollbar{display:none}input::placeholder,textarea::placeholder{color:${C.grey400}}`}</style>
    </div>
  );
} 
