import { useState } from "react";

const COLORS = {
  bg: "#ffffff",
  bgCard: "#f8f9fb",
  bgCardHover: "#f0f2f5",
  accent: "#d97706",
  accentLight: "#f59e0b",
  danger: "#dc2626",
  dangerBg: "rgba(220,38,38,0.06)",
  success: "#059669",
  successBg: "rgba(5,150,105,0.06)",
  warning: "#d97706",
  warningBg: "rgba(217,119,6,0.06)",
  info: "#2563eb",
  infoBg: "rgba(37,99,235,0.06)",
  text: "#111827",
  textMuted: "#4b5563",
  textDim: "#9ca3af",
  border: "#e5e7eb",
  borderLight: "#d1d5db",
};

const sections = [
  { id: "overview", label: "Přehled", icon: "◉" },
  { id: "methodology", label: "Metodika", icon: "◈" },
  { id: "top10", label: "Top 10 priorit", icon: "▲" },
  { id: "scenarios", label: "Dalších 10", icon: "◆" },
  { id: "solutions", label: "5 řešení", icon: "✦" },
  { id: "segments", label: "Segmentace", icon: "◎" },
  { id: "recommendations", label: "Doporučení", icon: "→" },
];

const baselineMetrics = [
  { label: "AI adopce", value: 77.5, target: 80, status: "success", unit: "%" },
  { label: "Bezpečnostní skóre", value: 43, target: 70, status: "danger", unit: "%" },
  { label: "Spokojenost s nástroji", value: 3.45, target: 3.8, status: "warning", unit: "/5" },
  { label: "Problém s hledáním souborů", value: 97.5, target: 50, status: "danger", unit: "%" },
  { label: "Duplicitní zadávání dat", value: 45, target: 20, status: "danger", unit: "%" },
  { label: "Pool ambasadorů", value: 42.5, target: 30, status: "success", unit: "%" },
];

const top10 = [
  { rank: 1, id: "C1.2", name: "Hledání souborů a informací", survey: "97,5 %", interviews: "12/17", impact: "Kritický", solution: "SharePoint rozcestník", category: "Data" },
  { rank: 2, id: "C4.1", name: "Tok informací mezi odděleními", survey: "67,5 %", interviews: "14/17", impact: "Kritický", solution: "Týmová pravidla komunikace", category: "Komunikace" },
  { rank: 3, id: "C1.3", name: "Duplicitní zadávání dat", survey: "45 %", interviews: "10/17", impact: "Kritický", solution: "Propojení tabulek vzorci", category: "Procesy" },
  { rank: 4, id: "C6.2", name: "Chybějící bezpečnostní pravidla", survey: "77,5 %", interviews: "5/17", impact: "Vysoký", solution: "Zapnutí 2FA + směrnice", category: "Bezpečnost" },
  { rank: 5, id: "C6.3", name: "Nebezpečná správa hesel", survey: "65 %", interviews: "—", impact: "Vysoký", solution: "Správce hesel + školení", category: "Bezpečnost" },
  { rank: 6, id: "C4.2", name: "Pozdní/chybějící informace o změnách", survey: "87,5 %", interviews: "8/17", impact: "Vysoký", solution: "Proces informování o změnách", category: "Komunikace" },
  { rank: 7, id: "C3.1", name: "Přehled o úkolech a projektech", survey: "50 %", interviews: "9/17", impact: "Střední", solution: "Master tabulka + Planner", category: "Procesy" },
  { rank: 8, id: "C2.2", name: "Sdílení souborů s externisty", survey: "42,5 %", interviews: "6/17", impact: "Střední", solution: "SharePoint + OneDrive pravidla", category: "Nástroje" },
  { rank: 9, id: "C2.1", name: "Přepínání mezi mnoha aplikacemi", survey: "32,5 %", interviews: "7/17", impact: "Střední", solution: "Konsolidace MS365 vs. Google", category: "Nástroje" },
  { rank: 10, id: "C5.1", name: "Nedostatek školení MS365", survey: "22,5 %", interviews: "8/17", impact: "Nižší", solution: "Dvouúrovňový systém školení", category: "Vzdělávání" },
];

const next10 = [
  { id: "C1.1", name: "QR kódy na fakturách", category: "Procesy", timeline: "Leden 2026", difficulty: "Nízká", department: "Ekonomické" },
  { id: "C1.6", name: "Přístup ke knize jízd", category: "Data", timeline: "Leden 2026", difficulty: "Nízká", department: "Správa majetku" },
  { id: "C3.2", name: "Výkazy práce UTP – digitalizace", category: "Procesy", timeline: "Květen 2026", difficulty: "Střední", department: "UTP" },
  { id: "C3.4", name: "Doprava – redesign procesu", category: "Procesy", timeline: "Květen 2026", difficulty: "Vysoká", department: "UTP" },
  { id: "C5.2", name: "Onboarding nových zaměstnanců", category: "Vzdělávání", timeline: "Q1 2026", difficulty: "Střední", department: "HR + IT" },
  { id: "C5.3", name: "Redesign interních návodů (Scribe/Loom)", category: "Vzdělávání", timeline: "Q1 2026", difficulty: "Nízká", department: "Všechna" },
  { id: "C3.5", name: "Automatizace objednávek školních představení", category: "Procesy", timeline: "H2 2026", difficulty: "Vysoká", department: "Malé divadlo" },
  { id: "C3.6", name: "Platby za kurzy EDU centra (e-shop)", category: "Procesy", timeline: "H2 2026", difficulty: "Vysoká", department: "EDU centrum" },
  { id: "C4.3", name: "Digitální infotabule v provozu", category: "Komunikace", timeline: "H2 2026", difficulty: "Střední", department: "UTP + IT" },
  { id: "C7.1", name: "Zastupitelnost klíčových osob", category: "Kultura", timeline: "Průběžně", difficulty: "Střední", department: "Všechna" },
];

const solutionScenarios = [
  {
    id: "C1.2", name: "SharePoint rozcestník",
    problem: "97,5 % zaměstnanců má problém najít soubory a informace. Data jsou roztříštěna mezi file server, OneDrive, Google Disk, NAS Synology a e-maily.",
    solution: "Vytvořit SharePoint web jako centrální rozcestník – jedno místo se strukturovanými odkazy na všechny klíčové tabulky, dokumenty a systémy.",
    benefit: "Zkrácení času hledání o 50 %, jedno místo pravdy pro celou organizaci.",
    timeline: "Únor 2026", difficulty: "Nízká", owner: "IT + Milena + Marek",
  },
  {
    id: "C6.2", name: "Dvoufázové ověření (2FA)",
    problem: "IT oddělení vypnulo 2FA kvůli stížnostem zaměstnanců. 65 % používá nebezpečné způsoby správy hesel. Bezpečnostní skóre je pouhých 43 %.",
    solution: "Pilotní zapnutí 2FA pro vedení a IT (únor), následně povinné pro všechny (duben). Kombinace s povinným bezpečnostním školením.",
    benefit: "Ochrana dat organizace, soulad s GDPR, snížení rizika kybernetického útoku.",
    timeline: "Únor–Duben 2026", difficulty: "Nízká", owner: "IT oddělení",
  },
  {
    id: "C3.1", name: "Master tabulka pro plánování",
    problem: "Existuje 6+ vrstev plánovacích tabulek (harmonogram, OH, měsíční plány, Ferman, výroba, doprava), které nejsou propojeny.",
    solution: "Hierarchie tabulek na SharePointu s VLOOKUP/Power Query propojením. MASTER tabulka jako zdroj pravdy, odvozené tabulky čtou data automaticky.",
    benefit: "Eliminace duplicitního zadávání, důvěra v data, úspora 2–5 hodin/týden na osobu.",
    timeline: "Březen–Duben 2026", difficulty: "Vysoká", owner: "Pracovní skupina (Marek Kubát)",
  },
  {
    id: "C4.1", name: "Týmová pravidla komunikace",
    problem: "75 % zaměstnanců nemá jasná pravidla komunikace. Používá se 7 různých kanálů bez logiky. Pocit neustálé dostupnosti.",
    solution: "Jednoduchá pravidla na 1 stranu A4: kdy e-mail vs. Teams vs. telefon vs. WhatsApp. Definice očekávání dostupnosti.",
    benefit: "Méně přetížení, jasné očekávání, méně ztracených informací.",
    timeline: "Únor 2026", difficulty: "Nízká", owner: "Vedení + workshop 20.2.",
  },
  {
    id: "C5.1", name: "Školení MS365 – základní a pokročilé",
    problem: "Většina zaměstnanců nikdy neabsolvovala systematické školení. Každý si vytvořil vlastní neefektivní způsob práce.",
    solution: "Dvouúrovňový systém: Úroveň 1 (2h, všichni) – ukládání, sdílení, Teams. Úroveň 2 (4h, vedoucí) – SharePoint, Planner, Power Automate.",
    benefit: "Jednotný způsob práce, lepší využití stávajících licencí, základ pro automatizace.",
    timeline: "Únor–Duben 2026", difficulty: "Střední", owner: "IT + HR + externí lektor",
  },
];

const segmentData = {
  attitude: [
    { label: "Průkopníci", value: 30, color: "#059669", desc: "Aktivně vyhledávají změny" },
    { label: "Aktivní podporovatelé", value: 22.5, color: "#2563eb", desc: "Přizpůsobí se bez problémů" },
    { label: "Následovníci", value: 25, color: "#d97706", desc: "Potřebují čas a podporu" },
    { label: "Opatrní", value: 22.5, color: "#dc2626", desc: "Změny je stresují" },
  ],
  ai: [
    { label: "AI průkopníci", value: 50, color: "#059669", desc: "Používají AI pravidelně" },
    { label: "AI curious", value: 27.5, color: "#2563eb", desc: "Občas, chtějí více" },
    { label: "AI skeptici", value: 5, color: "#d97706", desc: "Zkoušeli, nepoužívají" },
    { label: "AI odmítači", value: 12.5, color: "#dc2626", desc: "Nemají zájem" },
  ],
  departments: [
    { label: "Opera", count: 6, pct: 15 },
    { label: "Malé divadlo", count: 3, pct: 7.5 },
    { label: "Činohra", count: 3, pct: 7.5 },
    { label: "Kancelář ředitelky", count: 2, pct: 5 },
    { label: "Správa majetku a IT", count: 2, pct: 5 },
    { label: "UTP", count: 2, pct: 5 },
    { label: "Ostatní (jednotlivci)", count: 22, pct: 55 },
  ],
};

const catColors = {
  "Data": "#2563eb", "Komunikace": "#7c3aed", "Procesy": "#d97706",
  "Bezpečnost": "#dc2626", "Nástroje": "#0891b2", "Vzdělávání": "#059669", "Kultura": "#db2777",
};

const impColors = {
  "Kritický": "#dc2626", "Vysoký": "#d97706", "Střední": "#2563eb", "Nižší": "#9ca3af",
};

const diffColors = {
  "Nízká": "#059669", "Střední": "#d97706", "Vysoká": "#dc2626",
};

function Bar({ value, max = 100, color = "#d97706", height = 6 }) {
  return (
    <div style={{ width: "100%", background: "#e5e7eb", borderRadius: height / 2, height, overflow: "hidden" }}>
      <div style={{ width: Math.min((value / max) * 100, 100) + "%", height: "100%", background: color, borderRadius: height / 2, transition: "width 0.8s ease" }} />
    </div>
  );
}

function StatusBadge({ status }) {
  const map = {
    danger: { bg: "rgba(220,38,38,0.08)", color: "#dc2626", label: "Kritické" },
    warning: { bg: "rgba(217,119,6,0.08)", color: "#d97706", label: "Střední" },
    success: { bg: "rgba(5,150,105,0.08)", color: "#059669", label: "Výborné" },
  };
  const c = map[status] || map.warning;
  return (
    <span style={{ fontSize: 11, fontWeight: 600, padding: "2px 10px", borderRadius: 99, background: c.bg, color: c.color, letterSpacing: 0.3, textTransform: "uppercase" }}>
      {c.label}
    </span>
  );
}

function CategoryTag({ category }) {
  const color = catColors[category] || "#9ca3af";
  return (
    <span style={{ fontSize: 11, fontWeight: 600, padding: "2px 10px", borderRadius: 99, background: "rgba(" + hexToRgb(color) + ",0.08)", color: color, letterSpacing: 0.3 }}>
      {category}
    </span>
  );
}

function DifficultyTag({ level }) {
  const color = diffColors[level] || "#9ca3af";
  return (
    <span style={{ fontSize: 11, fontWeight: 500, padding: "2px 8px", borderRadius: 4, background: "rgba(" + hexToRgb(color) + ",0.08)", color: color }}>
      {level}
    </span>
  );
}

function hexToRgb(hex) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return r + "," + g + "," + b;
}

function DonutChart({ segments, size = 150, thickness = 18 }) {
  const total = segments.reduce((a, s) => a + s.value, 0);
  let cum = 0;
  const r = (size - thickness) / 2;
  const circ = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} viewBox={"0 0 " + size + " " + size}>
      {segments.map((seg, i) => {
        const pct = seg.value / total;
        const off = cum * circ;
        cum += pct;
        return (
          <circle key={i} cx={size / 2} cy={size / 2} r={r} fill="none" stroke={seg.color} strokeWidth={thickness}
            strokeDasharray={pct * circ + " " + circ} strokeDashoffset={-off}
            transform={"rotate(-90 " + size / 2 + " " + size / 2 + ")"} />
        );
      })}
      <text x={size / 2} y={size / 2 - 4} textAnchor="middle" fill="#111827" fontSize={20} fontWeight={700}>{total}%</text>
      <text x={size / 2} y={size / 2 + 14} textAnchor="middle" fill="#9ca3af" fontSize={11}>celkem</text>
    </svg>
  );
}

function Card({ children, style = {} }) {
  return <div style={{ background: "#f8f9fb", borderRadius: 10, padding: "16px 18px", border: "1px solid #e5e7eb", ...style }}>{children}</div>;
}

function OverviewSection() {
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 24 }}>
        {[
          { number: "285", label: "zaměstnanců v organizaci", sub: "činohra, opera, balet, Malé divadlo, EDU" },
          { number: "39", label: "identifikovaných scénářů", sub: "C1.1–C7.3 napříč 7 kategoriemi" },
          { number: "4", label: "pracovní skupiny", sub: "Plánování, UTP, Infrastruktura, Automatizace" },
        ].map((item, i) => (
          <Card key={i} style={{ padding: "24px 20px" }}>
            <div style={{ fontSize: 36, fontWeight: 800, color: "#d97706", lineHeight: 1, marginBottom: 6 }}>{item.number}</div>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#111827", marginBottom: 4 }}>{item.label}</div>
            <div style={{ fontSize: 12, color: "#9ca3af" }}>{item.sub}</div>
          </Card>
        ))}
      </div>
      <h3 style={{ fontSize: 16, fontWeight: 700, color: "#111827", marginBottom: 16 }}>Baseline metriky</h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 12 }}>
        {baselineMetrics.map((m, i) => (
          <Card key={i}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <span style={{ fontSize: 13, color: "#4b5563", fontWeight: 500 }}>{m.label}</span>
              <StatusBadge status={m.status} />
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginBottom: 8 }}>
              <span style={{ fontSize: 28, fontWeight: 800, color: "#111827" }}>{m.value}</span>
              <span style={{ fontSize: 14, color: "#9ca3af", fontWeight: 500 }}>{m.unit}</span>
              <span style={{ fontSize: 12, color: "#9ca3af", marginLeft: "auto" }}>cíl: {m.target}{m.unit === "/5" ? "/5" : " %"}</span>
            </div>
            <Bar value={m.unit === "/5" ? (m.value / 5) * 100 : m.value} color={m.status === "success" ? "#059669" : m.status === "danger" ? "#dc2626" : "#d97706"} />
          </Card>
        ))}
      </div>
      <div style={{ marginTop: 24, background: "rgba(5,150,105,0.05)", borderRadius: 12, padding: 20, border: "1px solid rgba(5,150,105,0.15)" }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: "#059669", marginBottom: 10 }}>Co funguje dobře</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 6 }}>
          {["AI adopce 77,5 %", "Ochota ke změnám 82,5 %", "Zájem o zapojení 65 %", "Phishing povědomí 100 %", "Pool ambasadorů 42,5 %"].map((t, i) => (
            <div key={i} style={{ fontSize: 13, color: "#111827", padding: "4px 0" }}>
              <span style={{ color: "#059669", marginRight: 6 }}>●</span>{t}
            </div>
          ))}
        </div>
      </div>
      <div style={{ marginTop: 12, background: "rgba(220,38,38,0.05)", borderRadius: 12, padding: 20, border: "1px solid rgba(220,38,38,0.15)" }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: "#dc2626", marginBottom: 10 }}>Co potřebuje okamžitou pozornost</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 6 }}>
          {["Bezpečnost — skóre 43 %", "Hledání souborů — 97,5 %", "Přepisování dat — 45 % týdně", "Komunikační chaos — 75 % bez pravidel"].map((t, i) => (
            <div key={i} style={{ fontSize: 13, color: "#111827", padding: "4px 0" }}>
              <span style={{ color: "#dc2626", marginRight: 6 }}>●</span>{t}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MethodologySection() {
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 24 }}>
        <Card style={{ padding: 24 }}>
          <div style={{ fontSize: 13, color: "#2563eb", fontWeight: 700, marginBottom: 12, textTransform: "uppercase", letterSpacing: 1 }}>Dotazníkové šetření</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {[{ n: "40", l: "respondentů" }, { n: "64", l: "otázek" }, { n: "7", l: "modulů" }, { n: "14 %", l: "návratnost" }].map((x, i) => (
              <div key={i}><div style={{ fontSize: 28, fontWeight: 800, color: "#111827" }}>{x.n}</div><div style={{ fontSize: 12, color: "#4b5563" }}>{x.l}</div></div>
            ))}
          </div>
          <div style={{ marginTop: 16, fontSize: 12, color: "#9ca3af" }}>Období: 15. 12. 2025 – 14. 1. 2026</div>
        </Card>
        <Card style={{ padding: 24 }}>
          <div style={{ fontSize: 13, color: "#d97706", fontWeight: 700, marginBottom: 12, textTransform: "uppercase", letterSpacing: 1 }}>Kvalitativní rozhovory</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {[{ n: "17", l: "rozhovorů" }, { n: "50", l: "minut / rozhovor" }, { n: "18", l: "respondentů" }, { n: "100 %", l: "demo na obrazovce" }].map((x, i) => (
              <div key={i}><div style={{ fontSize: 28, fontWeight: 800, color: "#111827" }}>{x.n}</div><div style={{ fontSize: 12, color: "#4b5563" }}>{x.l}</div></div>
            ))}
          </div>
          <div style={{ marginTop: 16, fontSize: 12, color: "#9ca3af" }}>Přepis: Beey.io · Analýza: Claude AI</div>
        </Card>
      </div>
      <h3 style={{ fontSize: 16, fontWeight: 700, color: "#111827", marginBottom: 12 }}>Moduly dotazníku</h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8, marginBottom: 24 }}>
        {[
          { m: "01", name: "Vztah k technologiím", q: 6 }, { m: "02", name: "Digitální produktivita", q: 10 },
          { m: "03", name: "AI a informace", q: 10 }, { m: "04", name: "Komunikace", q: 11 },
          { m: "05", name: "Bezpečnost", q: 8 }, { m: "06", name: "Nástroje a systémy", q: 8 },
          { m: "07", name: "Rozvoj a zapojení", q: 6 },
        ].map((mod, i) => (
          <Card key={i} style={{ padding: "12px 14px" }}>
            <div style={{ fontSize: 11, color: "#d97706", fontWeight: 700, marginBottom: 4 }}>M{mod.m}</div>
            <div style={{ fontSize: 13, color: "#111827", fontWeight: 600, marginBottom: 2 }}>{mod.name}</div>
            <div style={{ fontSize: 11, color: "#9ca3af" }}>{mod.q} otázek</div>
          </Card>
        ))}
      </div>
      <h3 style={{ fontSize: 16, fontWeight: 700, color: "#111827", marginBottom: 12 }}>Metodika Double Diamond</h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
        {[
          { phase: "Discover", desc: "Vstup, leadership dotazník", color: "#059669", status: "✓" },
          { phase: "Define", desc: "Dotazník + 17 rozhovorů", color: "#059669", status: "✓" },
          { phase: "Develop", desc: "Workshop 20.2.2026", color: "#d97706", status: "→" },
          { phase: "Deliver", desc: "Mentoring, implementace", color: "#2563eb", status: "○" },
        ].map((p, i) => (
          <div key={i} style={{ background: "rgba(" + hexToRgb(p.color) + ",0.06)", borderRadius: 10, padding: "16px 14px", border: "1px solid rgba(" + hexToRgb(p.color) + ",0.15)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
              <span style={{ fontSize: 14, fontWeight: 700, color: p.color }}>{p.phase}</span>
              <span style={{ fontSize: 16 }}>{p.status}</span>
            </div>
            <div style={{ fontSize: 12, color: "#4b5563" }}>{p.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Top10Section() {
  const [exp, setExp] = useState(null);
  return (
    <div>
      <p style={{ fontSize: 13, color: "#4b5563", marginBottom: 16, marginTop: 0 }}>Seřazeno podle četnosti v dotazníku, zmínění v rozhovorech a dopadu.</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {top10.map((item, i) => {
          const ic = impColors[item.impact];
          return (
            <div key={i} onClick={() => setExp(exp === i ? null : i)}
              style={{ background: exp === i ? "#f0f2f5" : "#f8f9fb", borderRadius: 10, padding: "14px 18px", border: "1px solid " + (exp === i ? "#d1d5db" : "#e5e7eb"), cursor: "pointer", transition: "all 0.2s" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(" + hexToRgb(ic) + ",0.08)", color: ic, fontSize: 14, fontWeight: 800, flexShrink: 0 }}>{item.rank}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 2 }}>
                    <span style={{ fontSize: 14, fontWeight: 700, color: "#111827" }}>{item.name}</span>
                    <CategoryTag category={item.category} />
                  </div>
                  <div style={{ fontSize: 12, color: "#9ca3af" }}>{item.id} · Dotazník: {item.survey} · Rozhovory: {item.interviews}</div>
                </div>
                <div style={{ fontSize: 12, fontWeight: 600, padding: "3px 10px", borderRadius: 6, background: "rgba(" + hexToRgb(ic) + ",0.08)", color: ic }}>{item.impact}</div>
                <span style={{ color: "#9ca3af", fontSize: 18, transition: "transform 0.2s", transform: exp === i ? "rotate(180deg)" : "none" }}>▾</span>
              </div>
              {exp === i && (
                <div style={{ marginTop: 12, paddingTop: 12, borderTop: "1px solid #e5e7eb", fontSize: 13, color: "#4b5563", lineHeight: 1.5 }}>
                  <strong style={{ color: "#d97706" }}>Navrhované řešení:</strong> {item.solution}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Next10Section() {
  return (
    <div>
      <p style={{ fontSize: 13, color: "#4b5563", marginBottom: 16, marginTop: 0 }}>Scénáře menšího rozsahu, důležité pro celkovou transformaci napříč divadlem.</p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {next10.map((item, i) => (
          <Card key={i}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
              <span style={{ fontSize: 12, fontWeight: 700, color: "#d97706" }}>{item.id}</span>
              <DifficultyTag level={item.difficulty} />
            </div>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#111827", marginBottom: 6 }}>{item.name}</div>
            <div style={{ marginBottom: 6 }}><CategoryTag category={item.category} /></div>
            <div style={{ fontSize: 12, color: "#9ca3af" }}>
              <span style={{ color: "#4b5563" }}>Oddělení:</span> {item.department} · <span style={{ color: "#4b5563" }}>Termín:</span> {item.timeline}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function SolutionsSection() {
  const [sel, setSel] = useState(0);
  const s = solutionScenarios[sel];
  return (
    <div>
      <p style={{ fontSize: 13, color: "#4b5563", marginBottom: 16, marginTop: 0 }}>5 klíčových scénářů s detailním popisem problému, řešením a přínosem.</p>
      <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
        {solutionScenarios.map((sc, i) => (
          <button key={i} onClick={() => setSel(i)} style={{
            background: sel === i ? "#d97706" : "#f8f9fb", color: sel === i ? "#ffffff" : "#4b5563",
            border: "1px solid " + (sel === i ? "#d97706" : "#e5e7eb"), borderRadius: 8, padding: "8px 14px", cursor: "pointer", fontSize: 13, fontWeight: 600,
          }}>{sc.id}</button>
        ))}
      </div>
      <Card style={{ padding: 24 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
          <div>
            <div style={{ fontSize: 12, color: "#d97706", fontWeight: 700, marginBottom: 4 }}>{s.id}</div>
            <div style={{ fontSize: 20, fontWeight: 800, color: "#111827" }}>{s.name}</div>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <DifficultyTag level={s.difficulty} />
            <span style={{ fontSize: 11, padding: "2px 8px", borderRadius: 4, background: "rgba(37,99,235,0.08)", color: "#2563eb", fontWeight: 500 }}>{s.timeline}</span>
          </div>
        </div>
        {[
          { label: "Problém", content: s.problem, color: "#dc2626", icon: "⚠" },
          { label: "Řešení", content: s.solution, color: "#d97706", icon: "◆" },
          { label: "Přínos", content: s.benefit, color: "#059669", icon: "✓" },
        ].map((block, j) => (
          <div key={j} style={{ background: "#ffffff", borderRadius: 8, padding: "14px 16px", marginBottom: j < 2 ? 12 : 0, borderLeft: "3px solid " + block.color, border: "1px solid #e5e7eb", borderLeftWidth: 3, borderLeftColor: block.color }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: block.color, marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.5 }}>{block.icon} {block.label}</div>
            <div style={{ fontSize: 13, color: "#111827", lineHeight: 1.6 }}>{block.content}</div>
          </div>
        ))}
        <div style={{ marginTop: 14, fontSize: 12, color: "#9ca3af" }}><strong style={{ color: "#4b5563" }}>Odpovědnost:</strong> {s.owner}</div>
      </Card>
    </div>
  );
}

function SegmentationSection() {
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 24 }}>
        {[
          { title: "Postoj ke změnám", data: segmentData.attitude },
          { title: "Adopce AI", data: segmentData.ai },
        ].map((group, gi) => (
          <Card key={gi} style={{ padding: 24 }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#111827", marginBottom: 16 }}>{group.title}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
              <DonutChart segments={group.data} />
              <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
                {group.data.map((seg, i) => (
                  <div key={i}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div style={{ width: 10, height: 10, borderRadius: 3, background: seg.color }} />
                        <span style={{ fontSize: 13, fontWeight: 600, color: "#111827" }}>{seg.label}</span>
                      </div>
                      <span style={{ fontSize: 14, fontWeight: 800, color: seg.color }}>{seg.value} %</span>
                    </div>
                    <div style={{ fontSize: 11, color: "#9ca3af", paddingLeft: 18 }}>{seg.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        ))}
      </div>
      <h3 style={{ fontSize: 16, fontWeight: 700, color: "#111827", marginBottom: 12 }}>Respondenti podle oddělení</h3>
      <Card style={{ padding: 20 }}>
        {segmentData.departments.map((d, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, padding: "8px 0", borderBottom: i < segmentData.departments.length - 1 ? "1px solid #e5e7eb" : "none" }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: "#111827", width: 180 }}>{d.label}</span>
            <div style={{ flex: 1 }}><Bar value={d.pct} color="#2563eb" height={8} /></div>
            <span style={{ fontSize: 13, fontWeight: 700, color: "#111827", width: 40, textAlign: "right" }}>{d.count}</span>
            <span style={{ fontSize: 12, color: "#9ca3af", width: 40, textAlign: "right" }}>{d.pct} %</span>
          </div>
        ))}
        <div style={{ marginTop: 12, fontSize: 12, color: "#9ca3af", fontStyle: "italic" }}>28 různých variant pojmenování oddělení pro 40 respondentů.</div>
      </Card>
      <h3 style={{ fontSize: 16, fontWeight: 700, color: "#111827", marginBottom: 12, marginTop: 20 }}>Digitální ambasadoři</h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
        {[
          { name: "Vendula Kecová", dept: "EDU centrum" }, { name: "Jana Prašničková", dept: "Balet" },
          { name: "Marek Kubát", dept: "Výroba" }, { name: "Lenka Cimlová Ostrá", dept: "Marketing" },
          { name: "Martin Roškaňuk", dept: "Mezinár. produkce" }, { name: "Lucie Dolejší", dept: "Ekonomické" },
        ].map((a, i) => (
          <div key={i} style={{ background: "rgba(217,119,6,0.06)", borderRadius: 8, padding: "10px 14px", border: "1px solid rgba(217,119,6,0.15)" }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#111827" }}>{a.name}</div>
            <div style={{ fontSize: 11, color: "#9ca3af" }}>{a.dept}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function RecommendationsSection() {
  return (
    <div>
      <div style={{ background: "rgba(217,119,6,0.06)", borderRadius: 12, padding: 20, marginBottom: 20, border: "1px solid rgba(217,119,6,0.15)" }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: "#d97706", marginBottom: 12 }}>Matice priorit</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {[
            { q: "Quick wins", desc: "Vysoký dopad, nízká náročnost", items: ["C1.6 ★", "C1.1", "C1.2", "C4.1", "C6.2", "C7.3"], color: "#059669" },
            { q: "Strategické projekty", desc: "Vysoký dopad, vysoká náročnost", items: ["C3.1", "C3.2", "C3.4", "C2.4", "C2.1"], color: "#2563eb" },
            { q: "Nice to have", desc: "Nízký dopad, nízká náročnost", items: ["C1.5", "C3.7", "C1.3", "C1.4", "C2.2"], color: "#9ca3af" },
            { q: "Zvážit odložení", desc: "Nízký dopad, vysoká náročnost", items: ["C3.5", "C4.3", "C3.6", "C6.1", "C7.1"], color: "#d97706" },
          ].map((q, i) => (
            <div key={i} style={{ background: "#ffffff", borderRadius: 8, padding: "14px 16px", border: "1px solid #e5e7eb" }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: q.color, marginBottom: 4 }}>{q.q}</div>
              <div style={{ fontSize: 11, color: "#9ca3af", marginBottom: 8 }}>{q.desc}</div>
              <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
                {q.items.map((it, j) => (
                  <span key={j} style={{ fontSize: 11, padding: "2px 7px", borderRadius: 4, background: "rgba(" + hexToRgb(q.color) + ",0.08)", color: q.color, fontWeight: 600 }}>{it}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <h3 style={{ fontSize: 16, fontWeight: 700, color: "#111827", marginBottom: 12 }}>Časová osa implementace</h3>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {[
          { period: "Leden 2026", label: "OKAMŽITĚ", items: ["C1.6 Kniha jízd", "C1.1 QR kódy", "C2.3 Audit licencí"], color: "#dc2626" },
          { period: "Únor 2026", label: "Q1", items: ["C1.2 SharePoint", "C4.1 Komunikace", "C5.1 Školení", "C6.2 2FA", "C7.3 Workshop"], color: "#d97706" },
          { period: "Bře–Dub", label: "Q1–Q2", items: ["C1.4 Přesun tabulek", "C3.1 Master tabulka", "C6.1 Google migrace", "C2.5 WiFi"], color: "#2563eb" },
          { period: "Kvě–Čer", label: "Q2", items: ["C2.1 Konsolidace", "C3.2 Výkazy", "C3.4 Doprava"], color: "#2563eb" },
          { period: "H2 2026", label: "Podle kapacit", items: ["C3.3 Smlouvy", "C3.5 Objednávky", "C3.6 E-shop EDU", "C4.3 Infotabule"], color: "#9ca3af" },
        ].map((t, i) => (
          <Card key={i} style={{ display: "flex", gap: 16 }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", minWidth: 70 }}>
              <div style={{ fontSize: 13, fontWeight: 800, color: t.color }}>{t.period}</div>
              <div style={{ fontSize: 10, color: "#9ca3af", marginTop: 2 }}>{t.label}</div>
            </div>
            <div style={{ width: 1, background: "#e5e7eb" }} />
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
              {t.items.map((it, j) => (
                <span key={j} style={{ fontSize: 12, padding: "3px 10px", borderRadius: 6, background: "rgba(" + hexToRgb(t.color) + ",0.08)", color: t.color, fontWeight: 500, border: "1px solid rgba(" + hexToRgb(t.color) + ",0.15)" }}>{it}</span>
              ))}
            </div>
          </Card>
        ))}
      </div>
      <h3 style={{ fontSize: 16, fontWeight: 700, color: "#111827", marginBottom: 12, marginTop: 20 }}>4 pracovní skupiny</h3>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {[
          { name: "Plánování a data", leader: "Marek Kubát", freq: "1× za 2 týdny", ids: "C3.1, C2.4, C1.3, C1.4", color: "#2563eb" },
          { name: "UTP a provoz", leader: "Jarmila Bajzeková", freq: "1× týdně", ids: "C3.2, C3.4, C1.6, C7.1", color: "#d97706" },
          { name: "Infrastruktura", leader: "Jan Procházka", freq: "1× měsíčně", ids: "C2.1–C2.5, C6.x", color: "#dc2626" },
          { name: "Automatizace", leader: "Lucie Dolejší", freq: "1× měsíčně", ids: "C3.3, C3.5, C3.6, C1.1", color: "#059669" },
        ].map((g, i) => (
          <Card key={i} style={{ borderLeft: "3px solid " + g.color }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#111827", marginBottom: 6 }}>{g.name}</div>
            <div style={{ fontSize: 12, color: "#4b5563", marginBottom: 2 }}>Vedoucí: <strong style={{ color: "#111827" }}>{g.leader}</strong></div>
            <div style={{ fontSize: 12, color: "#9ca3af" }}>Schůzky: {g.freq}</div>
            <div style={{ fontSize: 11, color: "#9ca3af", marginTop: 6 }}>{g.ids}</div>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default function Dashboard() {
  const [active, setActive] = useState("overview");
  const titles = {
    overview: "Přehled auditu", methodology: "Metodika auditu", top10: "Top 10 prioritních scénářů",
    scenarios: "Dalších 10 scénářů", solutions: "5 scénářů s řešením", segments: "Segmentace zapojených",
    recommendations: "Doporučení a implementace",
  };
  const content = {
    overview: OverviewSection, methodology: MethodologySection, top10: Top10Section,
    scenarios: Next10Section, solutions: SolutionsSection, segments: SegmentationSection,
    recommendations: RecommendationsSection,
  };
  const Section = content[active];

  return (
    <div style={{ minHeight: "100vh", background: "#ffffff", color: "#111827", fontFamily: "'DM Sans','Segoe UI',system-ui,sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      <div style={{ background: "#f8f9fb", borderBottom: "1px solid #e5e7eb", padding: "24px 32px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <div style={{ fontSize: 11, color: "#d97706", fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", marginBottom: 6 }}>Digitální audit 2025</div>
            <h1 style={{ fontSize: 28, fontWeight: 800, color: "#111827", margin: 0, letterSpacing: -0.5 }}>Jihočeské divadlo</h1>
            <div style={{ fontSize: 13, color: "#9ca3af", marginTop: 4 }}>Zpracovala: Mgr. Kateřina Švidrnochová · Leden 2026</div>
          </div>
          <div style={{ display: "flex", gap: 16 }}>
            {[{ n: "40", l: "respondentů" }, { n: "17", l: "rozhovorů" }, { n: "39", l: "scénářů" }].map((s, i) => (
              <div key={i} style={{ textAlign: "center" }}>
                <div style={{ fontSize: 22, fontWeight: 800, color: "#d97706" }}>{s.n}</div>
                <div style={{ fontSize: 10, color: "#9ca3af", textTransform: "uppercase", letterSpacing: 0.5 }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div style={{ display: "flex" }}>
        <nav style={{ width: 200, minHeight: "calc(100vh - 100px)", background: "#f8f9fb", borderRight: "1px solid #e5e7eb", padding: "16px 8px", flexShrink: 0 }}>
          {sections.map((s) => (
            <button key={s.id} onClick={() => setActive(s.id)} style={{
              display: "flex", alignItems: "center", gap: 10, width: "100%", padding: "10px 12px", border: "none", borderRadius: 8, cursor: "pointer",
              background: active === s.id ? "rgba(217,119,6,0.1)" : "transparent", color: active === s.id ? "#d97706" : "#4b5563",
              fontSize: 13, fontWeight: active === s.id ? 700 : 500, textAlign: "left", marginBottom: 2,
            }}>
              <span style={{ fontSize: 14, width: 20, textAlign: "center" }}>{s.icon}</span>{s.label}
            </button>
          ))}
        </nav>
        <main style={{ flex: 1, padding: "24px 32px", maxWidth: 900 }}>
          <h2 style={{ fontSize: 22, fontWeight: 800, color: "#111827", marginBottom: 20, marginTop: 0, borderBottom: "2px solid #d97706", paddingBottom: 12, display: "inline-block" }}>
            {titles[active]}
          </h2>
          <Section />
        </main>
      </div>
    </div>
  );
}
