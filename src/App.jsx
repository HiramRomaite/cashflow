import { useState, useEffect, useRef, useMemo } from "react";

/* ═══════════════════════════════════════════
   i18n
   ═══════════════════════════════════════════ */
const i18n = {
  en: {
    tagline: "Master your money, month by month.",
    yourName: "Your name...",
    letsGo: (n) => n ? `Let's go, ${n}` : "Start Tracking",
    hey: (n) => `Hey, ${n} 👋`,
    dashboard: "💰 Dashboard",
    income: "📈 Income",
    expenses: "📉 Expenses",
    settings: "Settings",
    balance: "Balance",
    totalIncome: "Total Income",
    totalExpenses: "Total Expenses",
    savingsRate: "Savings Rate",
    addIncome: "Add Income",
    addExpense: "Add Expense",
    source: "Source",
    category: "Category",
    amount: "Amount",
    description: "Description",
    descPlaceholder: "What is this for...",
    add: "Add",
    delete: "Delete",
    noIncome: "No income recorded this month. Add your first! 📈",
    noExpenses: "No expenses recorded this month. Add your first! 📉",
    name: "Your Name",
    enterName: "Enter your name...",
    theme: "Theme",
    language: "Language",
    currency: "Currency",
    dangerZone: "Danger Zone",
    resetAll: "Reset All Data",
    done: "Done",
    of: "of",
    months: ["January","February","March","April","May","June","July","August","September","October","November","December"],
    incomeCategories: {
      salary: "💼 Salary",
      freelance: "💻 Freelance",
      business: "🏪 Business",
      investments: "📊 Investments",
      rental: "🏠 Rental",
      youtube: "🎬 YouTube",
      tips: "💵 Tips",
      other: "📦 Other",
    },
    expenseCategories: {
      housing: "🏠 Housing",
      food: "🍕 Food",
      transport: "🚗 Transport",
      health: "💊 Health",
      entertainment: "🎮 Entertainment",
      shopping: "🛍️ Shopping",
      education: "📚 Education",
      subscriptions: "📱 Subscriptions",
      utilities: "💡 Utilities",
      savings: "🏦 Savings",
      debt: "💳 Debt",
      other: "📦 Other",
    },
    topCategory: "Top Category",
    streams: "Income Streams",
    breakdown: "Breakdown",
    monthSummary: "Month Summary",
  },
  es: {
    tagline: "Domina tu dinero, mes a mes.",
    yourName: "Tu nombre...",
    letsGo: (n) => n ? `¡Vamos, ${n}!` : "Comenzar",
    hey: (n) => `Hola, ${n} 👋`,
    dashboard: "💰 Resumen",
    income: "📈 Ingresos",
    expenses: "📉 Gastos",
    settings: "Ajustes",
    balance: "Balance",
    totalIncome: "Ingresos Totales",
    totalExpenses: "Gastos Totales",
    savingsRate: "Tasa de Ahorro",
    addIncome: "Agregar Ingreso",
    addExpense: "Agregar Gasto",
    source: "Fuente",
    category: "Categoría",
    amount: "Monto",
    description: "Descripción",
    descPlaceholder: "¿Para qué es esto?...",
    add: "Agregar",
    delete: "Eliminar",
    noIncome: "Sin ingresos este mes. ¡Agrega el primero! 📈",
    noExpenses: "Sin gastos este mes. ¡Agrega el primero! 📉",
    name: "Tu Nombre",
    enterName: "Escribe tu nombre...",
    theme: "Tema",
    language: "Idioma",
    currency: "Moneda",
    dangerZone: "Zona de Peligro",
    resetAll: "Borrar Todos los Datos",
    done: "Listo",
    of: "de",
    months: ["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"],
    incomeCategories: {
      salary: "💼 Salario",
      freelance: "💻 Freelance",
      business: "🏪 Negocio",
      investments: "📊 Inversiones",
      rental: "🏠 Alquiler",
      youtube: "🎬 YouTube",
      tips: "💵 Propinas",
      other: "📦 Otro",
    },
    expenseCategories: {
      housing: "🏠 Vivienda",
      food: "🍕 Comida",
      transport: "🚗 Transporte",
      health: "💊 Salud",
      entertainment: "🎮 Entretenimiento",
      shopping: "🛍️ Compras",
      education: "📚 Educación",
      subscriptions: "📱 Suscripciones",
      utilities: "💡 Servicios",
      savings: "🏦 Ahorro",
      debt: "💳 Deudas",
      other: "📦 Otro",
    },
    topCategory: "Top Categoría",
    streams: "Fuentes de Ingreso",
    breakdown: "Desglose",
    monthSummary: "Resumen del Mes",
  },
};

/* ─── Constants ─── */
const CATEGORY_COLORS = {
  salary: "#10b981", freelance: "#8b5cf6", business: "#f59e0b", investments: "#0ea5e9",
  rental: "#ec4899", youtube: "#f43f5e", tips: "#14b8a6", other: "#94a3b8",
  housing: "#f43f5e", food: "#f59e0b", transport: "#0ea5e9", health: "#10b981",
  entertainment: "#8b5cf6", shopping: "#ec4899", education: "#06b6d4", subscriptions: "#f97316",
  utilities: "#eab308", savings: "#22d3ee", debt: "#ef4444",
};

const CURRENCIES = [
  { id: "USD", symbol: "$", label: "USD ($)" },
  { id: "EUR", symbol: "€", label: "EUR (€)" },
  { id: "BS", symbol: "Bs", label: "Bs (Bolívares)" },
  { id: "MXN", symbol: "MX$", label: "MXN (Pesos)" },
  { id: "COP", symbol: "COL$", label: "COP (Pesos)" },
  { id: "ARS", symbol: "AR$", label: "ARS (Pesos)" },
];

const THEMES = [
  { id: "dark", label: "Midnight", preview: ["#0a0a0f","#10b981","#0ea5e9"] },
  { id: "light", label: "Daylight", preview: ["#f8f9fc","#059669","#0284c7"] },
  { id: "warm", label: "Ember", preview: ["#1a1410","#e8963f","#d4763c"] },
  { id: "ocean", label: "Ocean", preview: ["#0b1622","#22d3ee","#06b6d4"] },
  { id: "rose", label: "Rosé", preview: ["#fdf2f4","#e11d48","#be185d"] },
];

const LANGS = [
  { id: "en", label: "English", flag: "🇺🇸" },
  { id: "es", label: "Español", flag: "🇪🇸" },
];

const LS = {
  get(k) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};

const s = (base, extra) => ({ ...base, ...extra });
const fmt = (n, sym) => `${sym}${Math.abs(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

/* ═══════════════════════════════════════════
   App
   ═══════════════════════════════════════════ */
export default function App() {
  const today = new Date();
  const [lang, setLang] = useState(() => LS.get("cf-lang") || "en");
  const [theme, setTheme] = useState(() => LS.get("cf-theme") || "dark");
  const [curr, setCurr] = useState(() => LS.get("cf-curr") || "USD");
  const [entries, setEntries] = useState(() => LS.get("cf-entries") || []);
  const [month, setMonth] = useState(today.getMonth());
  const [year, setYear] = useState(today.getFullYear());
  const [view, setView] = useState("dashboard");
  const [userName, setUserName] = useState(() => LS.get("cf-name") || "");
  const [showWelcome, setShowWelcome] = useState(() => !LS.get("cf-name"));
  const [showAddIncome, setShowAddIncome] = useState(false);
  const [showAddExpense, setShowAddExpense] = useState(false);
  const [newEntry, setNewEntry] = useState({ category: "salary", amount: "", desc: "" });
  const nextId = useRef((() => {
    const e = LS.get("cf-entries") || [];
    return e.length > 0 ? Math.max(...e.map(x => x.id || 0)) + 1 : 1;
  })());

  const t = i18n[lang];
  const sym = CURRENCIES.find(c => c.id === curr)?.symbol || "$";

  useEffect(() => { document.documentElement.setAttribute("data-theme", theme); LS.set("cf-theme", theme); }, [theme]);
  useEffect(() => { LS.set("cf-entries", entries); }, [entries]);
  useEffect(() => { LS.set("cf-name", userName); }, [userName]);
  useEffect(() => { LS.set("cf-lang", lang); }, [lang]);
  useEffect(() => { LS.set("cf-curr", curr); }, [curr]);

  // Filtered entries for current month
  const monthEntries = useMemo(() =>
    entries.filter(e => e.month === month && e.year === year),
  [entries, month, year]);

  const incomeEntries = monthEntries.filter(e => e.type === "income");
  const expenseEntries = monthEntries.filter(e => e.type === "expense");
  const totalIncome = incomeEntries.reduce((s, e) => s + e.amount, 0);
  const totalExpenses = expenseEntries.reduce((s, e) => s + e.amount, 0);
  const balance = totalIncome - totalExpenses;
  const savingsRate = totalIncome > 0 ? Math.round(((totalIncome - totalExpenses) / totalIncome) * 100) : 0;

  // Group by category
  const groupBy = (arr) => {
    const groups = {};
    arr.forEach(e => {
      if (!groups[e.category]) groups[e.category] = { total: 0, items: [] };
      groups[e.category].total += e.amount;
      groups[e.category].items.push(e);
    });
    return Object.entries(groups).sort((a, b) => b[1].total - a[1].total);
  };

  const incomeGroups = groupBy(incomeEntries);
  const expenseGroups = groupBy(expenseEntries);

  const topExpenseCategory = expenseGroups.length > 0 ? expenseGroups[0][0] : null;

  const addEntry = (type) => {
    const amount = parseFloat(newEntry.amount);
    if (!amount || amount <= 0) return;
    const id = nextId.current++;
    setEntries(prev => [...prev, {
      id, type, category: newEntry.category, amount, desc: newEntry.desc.trim(),
      month, year, date: new Date().toISOString(),
    }]);
    setNewEntry({ category: type === "income" ? "salary" : "housing", amount: "", desc: "" });
    setShowAddIncome(false);
    setShowAddExpense(false);
  };

  const deleteEntry = (id) => setEntries(prev => prev.filter(e => e.id !== id));

  const resetAll = () => {
    setEntries([]);
    nextId.current = 1;
    localStorage.removeItem("cf-entries");
  };

  const prevMonth = () => { month === 0 ? (setMonth(11), setYear(y => y - 1)) : setMonth(m => m - 1); };
  const nextMonth = () => { month === 11 ? (setMonth(0), setYear(y => y + 1)) : setMonth(m => m + 1); };

  // Bar chart helper
  const BarChart = ({ groups, total, catLabels }) => {
    if (groups.length === 0) return null;
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {groups.map(([cat, data]) => {
          const pct = total > 0 ? (data.total / total) * 100 : 0;
          return (
            <div key={cat}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4, fontSize: 12 }}>
                <span style={{ color: "var(--text-primary)", fontWeight: 600 }}>{catLabels[cat] || cat}</span>
                <span style={{ fontFamily: "var(--font-mono)", color: CATEGORY_COLORS[cat] || "var(--text-muted)", fontWeight: 700 }}>{fmt(data.total, sym)}</span>
              </div>
              <div style={{ height: 8, background: "var(--ring-bg)", borderRadius: 4, overflow: "hidden" }}>
                <div style={{
                  height: "100%", borderRadius: 4, transition: "width 0.8s ease",
                  width: `${pct}%`,
                  background: `linear-gradient(90deg, ${CATEGORY_COLORS[cat] || "#8b5cf6"}, ${CATEGORY_COLORS[cat] || "#8b5cf6"}88)`,
                }} />
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  // Mini donut
  const DonutChart = ({ income, expenses }) => {
    const total = income + expenses;
    const incPct = total > 0 ? (income / total) * 100 : 50;
    const r = 42, circ = 2 * Math.PI * r;
    return (
      <svg viewBox="0 0 100 100" style={{ width: 80, height: 80, transform: "rotate(-90deg)" }}>
        <circle cx="50" cy="50" r={r} fill="none" stroke="var(--ring-bg)" strokeWidth="8" />
        <circle cx="50" cy="50" r={r} fill="none" stroke="#10b981" strokeWidth="8"
          strokeDasharray={`${(incPct / 100) * circ} ${circ}`} strokeLinecap="round" style={{ transition: "all 0.6s" }} />
        <circle cx="50" cy="50" r={r} fill="none" stroke="#f43f5e" strokeWidth="8"
          strokeDasharray={`${((100 - incPct) / 100) * circ} ${circ}`}
          strokeDashoffset={`${-((incPct / 100) * circ)}`} strokeLinecap="round" style={{ transition: "all 0.6s" }} />
      </svg>
    );
  };

  const LangToggle = ({ compact }) => (
    <div style={{ display: "flex", gap: compact ? 4 : 6, justifyContent: "center" }}>
      {LANGS.map(l => (
        <button key={l.id} onClick={() => setLang(l.id)} style={{
          padding: compact ? "6px 14px" : "8px 18px", borderRadius: 10,
          border: lang === l.id ? "2px solid var(--accent-1)" : "1px solid var(--border)",
          background: lang === l.id ? "color-mix(in srgb, var(--accent-1) 10%, var(--bg-secondary))" : "transparent",
          color: lang === l.id ? "var(--text-primary)" : "var(--text-muted)",
          fontSize: compact ? 12 : 13, fontWeight: 600, cursor: "pointer", fontFamily: "inherit",
          display: "flex", alignItems: "center", gap: 6,
        }}>
          <span style={{ fontSize: compact ? 14 : 16 }}>{l.flag}</span>{l.label}
        </button>
      ))}
    </div>
  );

  // Add form modal
  const AddForm = ({ type, show, setShow }) => {
    if (!show) return null;
    const cats = type === "income" ? t.incomeCategories : t.expenseCategories;
    const catKeys = Object.keys(cats);
    return (
      <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 100, display: "flex", alignItems: "flex-end", justifyContent: "center", padding: 16 }}
        onClick={(e) => { if (e.target === e.currentTarget) setShow(false); }}>
        <div style={{ width: "100%", maxWidth: 500, background: "var(--bg-secondary)", borderRadius: "20px 20px 0 0", padding: 24, border: "1px solid var(--border)", maxHeight: "80vh", overflow: "auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: "var(--text-primary)", margin: 0 }}>
              {type === "income" ? t.addIncome : t.addExpense}
            </h3>
            <button onClick={() => setShow(false)} style={{ background: "none", border: "none", color: "var(--text-muted)", fontSize: 20, cursor: "pointer" }}>✕</button>
          </div>

          <div style={sectionLabel}>{type === "income" ? t.source : t.category}</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 14 }}>
            {catKeys.map(k => (
              <button key={k} onClick={() => setNewEntry(p => ({ ...p, category: k }))} style={{
                padding: "8px 14px", borderRadius: 10, fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit",
                border: newEntry.category === k ? `2px solid ${CATEGORY_COLORS[k] || "var(--accent-1)"}` : "1px solid var(--border)",
                background: newEntry.category === k ? `color-mix(in srgb, ${CATEGORY_COLORS[k] || "var(--accent-1)"} 12%, var(--bg-tertiary))` : "var(--bg-tertiary)",
                color: newEntry.category === k ? "var(--text-primary)" : "var(--text-muted)",
              }}>{cats[k]}</button>
            ))}
          </div>

          <div style={sectionLabel}>{t.amount}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
            <span style={{ fontSize: 18, fontWeight: 700, color: "var(--text-muted)" }}>{sym}</span>
            <input type="number" value={newEntry.amount} onChange={e => setNewEntry(p => ({ ...p, amount: e.target.value }))}
              placeholder="0.00" min="0" step="0.01"
              style={{ flex: 1, padding: "12px 14px", background: "var(--bg-tertiary)", border: "1px solid var(--border)", borderRadius: 10, color: "var(--text-primary)", fontSize: 18, fontFamily: "var(--font-mono)", fontWeight: 700 }} />
          </div>

          <div style={sectionLabel}>{t.description}</div>
          <input type="text" value={newEntry.desc} onChange={e => setNewEntry(p => ({ ...p, desc: e.target.value }))}
            placeholder={t.descPlaceholder} maxLength={40}
            style={{ width: "100%", padding: "12px 14px", background: "var(--bg-tertiary)", border: "1px solid var(--border)", borderRadius: 10, color: "var(--text-primary)", fontSize: 14, fontFamily: "inherit", marginBottom: 16 }} />

          <button onClick={() => addEntry(type)} style={{
            width: "100%", padding: 14, borderRadius: 12, border: "none", cursor: "pointer",
            background: type === "income" ? "linear-gradient(135deg, #10b981, #059669)" : "linear-gradient(135deg, #f43f5e, #e11d48)",
            color: "#fff", fontSize: 14, fontWeight: 700, fontFamily: "inherit",
          }}>{t.add}</button>
        </div>
      </div>
    );
  };

  /* ═══ WELCOME ═══ */
  if (showWelcome) {
    return (
      <div style={{ minHeight: "100vh", background: "var(--bg-primary)", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
        <div style={{ maxWidth: 400, width: "100%", textAlign: "center" }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>💸</div>
          <h1 style={{ fontSize: 36, fontWeight: 800, letterSpacing: "-0.04em", marginBottom: 8, background: "linear-gradient(135deg, #10b981, #0ea5e9)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>CASHFLOW</h1>
          <p style={{ color: "var(--text-muted)", fontSize: 14, marginBottom: 28 }}>{t.tagline}</p>

          <div style={{ marginBottom: 20 }}><LangToggle /></div>

          <input type="text" placeholder={t.yourName} value={userName}
            onChange={e => setUserName(e.target.value)} maxLength={20}
            style={{ width: "100%", padding: "14px 18px", background: "var(--bg-secondary)", border: "1px solid var(--border)", borderRadius: 12, color: "var(--text-primary)", fontSize: 16, fontFamily: "inherit", marginBottom: 14, textAlign: "center" }} />

          <div style={{ display: "flex", gap: 6, justifyContent: "center", marginBottom: 14, flexWrap: "wrap" }}>
            {CURRENCIES.map(c => (
              <button key={c.id} onClick={() => setCurr(c.id)} style={{
                padding: "6px 14px", borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit",
                border: curr === c.id ? "2px solid var(--accent-1)" : "1px solid var(--border)",
                background: curr === c.id ? "var(--bg-secondary)" : "transparent", color: curr === c.id ? "var(--text-primary)" : "var(--text-muted)",
              }}>{c.label}</button>
            ))}
          </div>

          <div style={{ display: "flex", gap: 8, justifyContent: "center", marginBottom: 24, flexWrap: "wrap" }}>
            {THEMES.map(th => (
              <button key={th.id} onClick={() => { setTheme(th.id); document.documentElement.setAttribute("data-theme", th.id); }} style={{
                padding: "8px 14px", borderRadius: 10, border: theme === th.id ? "2px solid var(--accent-1)" : "1px solid var(--border)",
                background: theme === th.id ? "var(--bg-secondary)" : "transparent", color: "var(--text-muted)", fontSize: 11, fontWeight: 600, cursor: "pointer",
                display: "flex", alignItems: "center", gap: 5,
              }}>
                <div style={{ display: "flex", gap: 2 }}>
                  {th.preview.map((c, i) => <div key={i} style={{ width: 10, height: 10, borderRadius: 3, background: c }} />)}
                </div>
                {th.label}
              </button>
            ))}
          </div>

          <button onClick={() => setShowWelcome(false)} style={{
            width: "100%", padding: 16, borderRadius: 14, border: "none", cursor: "pointer",
            background: "linear-gradient(135deg, #10b981, #0ea5e9)", color: "#fff",
            fontSize: 16, fontWeight: 700, fontFamily: "inherit",
          }}>{t.letsGo(userName)}</button>
        </div>
      </div>
    );
  }

  /* ═══ MAIN APP ═══ */
  return (
    <div style={{ minHeight: "100vh", background: "var(--bg-primary)", transition: "all 0.4s", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "fixed", top: "-30%", right: "-20%", width: "60vw", height: "60vw", background: "radial-gradient(circle, var(--glow-1) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={{ position: "fixed", bottom: "-20%", left: "-10%", width: "50vw", height: "50vw", background: "radial-gradient(circle, var(--glow-2) 0%, transparent 70%)", pointerEvents: "none" }} />

      <AddForm type="income" show={showAddIncome} setShow={setShowAddIncome} />
      <AddForm type="expense" show={showAddExpense} setShow={setShowAddExpense} />

      <div style={{ maxWidth: 520, margin: "0 auto", padding: "20px 16px 60px", position: "relative", zIndex: 1 }}>

        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: "linear-gradient(135deg, #10b981, #0ea5e9)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>💸</div>
            <div>
              <h1 style={{ fontSize: 22, fontWeight: 800, letterSpacing: "-0.03em", margin: 0, color: "var(--text-primary)" }}>CASHFLOW</h1>
              {userName && <p style={{ fontSize: 11, color: "var(--text-dim)", margin: 0 }}>{t.hey(userName)}</p>}
            </div>
          </div>
          <button onClick={() => setView(view === "settings" ? "dashboard" : "settings")} style={{
            width: 36, height: 36, borderRadius: 10, background: "var(--bg-secondary)", border: "1px solid var(--border)",
            cursor: "pointer", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-muted)",
          }}>⚙</button>
        </div>

        {/* Month nav */}
        {view !== "settings" && (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
            <button onClick={prevMonth} style={navBtn}>←</button>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 17, fontWeight: 700, color: "var(--text-primary)" }}>{t.months[month]}</div>
              <div style={{ fontSize: 11, color: "var(--text-dim)", fontFamily: "var(--font-mono)" }}>{year}</div>
            </div>
            <button onClick={nextMonth} style={navBtn}>→</button>
          </div>
        )}

        {/* Tabs */}
        {view !== "settings" && (
          <div style={{ display: "flex", gap: 4, marginBottom: 18, background: "var(--bg-secondary)", borderRadius: 14, padding: 4 }}>
            {[["dashboard", t.dashboard],["income", t.income],["expenses", t.expenses]].map(([v, label]) => (
              <button key={v} onClick={() => setView(v)} style={{
                flex: 1, padding: "10px 0", borderRadius: 11, border: "none", cursor: "pointer",
                fontSize: 12, fontWeight: 600, fontFamily: "inherit", transition: "all 0.2s",
                background: view === v ? "linear-gradient(135deg, color-mix(in srgb, var(--accent-1) 20%, transparent), color-mix(in srgb, var(--accent-2) 15%, transparent))" : "transparent",
                color: view === v ? "var(--text-primary)" : "var(--text-dim)",
              }}>{label}</button>
            ))}
          </div>
        )}

        {/* ═══ DASHBOARD ═══ */}
        {view === "dashboard" && (
          <div>
            {/* Balance card */}
            <div style={{ background: "linear-gradient(135deg, color-mix(in srgb, #10b981 12%, var(--bg-secondary)), color-mix(in srgb, #0ea5e9 8%, var(--bg-secondary)))", borderRadius: 16, padding: 20, marginBottom: 14, border: "1px solid color-mix(in srgb, #10b981 20%, transparent)", textAlign: "center" }}>
              <div style={{ fontSize: 11, color: "var(--text-muted)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 4 }}>{t.balance}</div>
              <div style={{ fontSize: 36, fontWeight: 800, fontFamily: "var(--font-mono)", color: balance >= 0 ? "#10b981" : "#f43f5e" }}>
                {balance < 0 && "−"}{fmt(balance, sym)}
              </div>
            </div>

            {/* Stats row */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 14 }}>
              <div style={s(card, { textAlign: "center", padding: 14 })}>
                <div style={{ fontSize: 18, fontWeight: 800, fontFamily: "var(--font-mono)", color: "#10b981" }}>{fmt(totalIncome, sym)}</div>
                <div style={{ fontSize: 10, color: "var(--text-dim)", textTransform: "uppercase", letterSpacing: "0.08em" }}>{t.totalIncome}</div>
              </div>
              <div style={s(card, { textAlign: "center", padding: 14 })}>
                <div style={{ fontSize: 18, fontWeight: 800, fontFamily: "var(--font-mono)", color: "#f43f5e" }}>{fmt(totalExpenses, sym)}</div>
                <div style={{ fontSize: 10, color: "var(--text-dim)", textTransform: "uppercase", letterSpacing: "0.08em" }}>{t.totalExpenses}</div>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 14 }}>
              <div style={s(card, { textAlign: "center", padding: 14 })}>
                <div style={{ fontSize: 18, fontWeight: 800, fontFamily: "var(--font-mono)", color: savingsRate >= 0 ? "#10b981" : "#f43f5e" }}>{savingsRate}%</div>
                <div style={{ fontSize: 10, color: "var(--text-dim)", textTransform: "uppercase", letterSpacing: "0.08em" }}>{t.savingsRate}</div>
              </div>
              <div style={s(card, { textAlign: "center", padding: 14 })}>
                <div style={{ fontSize: 18, fontWeight: 800, fontFamily: "var(--font-mono)", color: "var(--accent-2)" }}>{topExpenseCategory ? (t.expenseCategories[topExpenseCategory] || topExpenseCategory) : "—"}</div>
                <div style={{ fontSize: 10, color: "var(--text-dim)", textTransform: "uppercase", letterSpacing: "0.08em" }}>{t.topCategory}</div>
              </div>
            </div>

            {/* Donut + legend */}
            {(totalIncome > 0 || totalExpenses > 0) && (
              <div style={s(card, { marginBottom: 14, display: "flex", alignItems: "center", gap: 20, justifyContent: "center" })}>
                <DonutChart income={totalIncome} expenses={totalExpenses} />
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12 }}>
                    <div style={{ width: 12, height: 12, borderRadius: 3, background: "#10b981" }} />
                    <span style={{ color: "var(--text-muted)" }}>{t.totalIncome}</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12 }}>
                    <div style={{ width: 12, height: 12, borderRadius: 3, background: "#f43f5e" }} />
                    <span style={{ color: "var(--text-muted)" }}>{t.totalExpenses}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Quick actions */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <button onClick={() => { setNewEntry({ category: "salary", amount: "", desc: "" }); setShowAddIncome(true); }} style={{
                padding: 14, borderRadius: 12, border: "1px solid #10b98140", cursor: "pointer",
                background: "color-mix(in srgb, #10b981 8%, var(--bg-secondary))",
                color: "#10b981", fontSize: 13, fontWeight: 700, fontFamily: "inherit",
              }}>+ {t.addIncome}</button>
              <button onClick={() => { setNewEntry({ category: "housing", amount: "", desc: "" }); setShowAddExpense(true); }} style={{
                padding: 14, borderRadius: 12, border: "1px solid #f43f5e40", cursor: "pointer",
                background: "color-mix(in srgb, #f43f5e 8%, var(--bg-secondary))",
                color: "#f43f5e", fontSize: 13, fontWeight: 700, fontFamily: "inherit",
              }}>+ {t.addExpense}</button>
            </div>
          </div>
        )}

        {/* ═══ INCOME ═══ */}
        {view === "income" && (
          <div>
            <button onClick={() => { setNewEntry({ category: "salary", amount: "", desc: "" }); setShowAddIncome(true); }} style={{
              width: "100%", padding: 14, borderRadius: 12, border: "none", cursor: "pointer", marginBottom: 14,
              background: "linear-gradient(135deg, #10b981, #059669)", color: "#fff",
              fontSize: 14, fontWeight: 700, fontFamily: "inherit",
            }}>+ {t.addIncome}</button>

            {incomeEntries.length === 0 && <p style={{ color: "var(--text-dim)", fontSize: 13, textAlign: "center", padding: 30 }}>{t.noIncome}</p>}

            {/* Breakdown */}
            {incomeGroups.length > 0 && (
              <div style={s(card, { marginBottom: 14 })}>
                <div style={sectionLabel}>{t.streams}</div>
                <BarChart groups={incomeGroups} total={totalIncome} catLabels={t.incomeCategories} />
              </div>
            )}

            {/* Entries */}
            {incomeEntries.map(e => (
              <div key={e.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 14px", background: "var(--bg-secondary)", borderRadius: 12, marginBottom: 6, border: "1px solid var(--border)" }}>
                <span style={{ fontSize: 18 }}>{(t.incomeCategories[e.category] || "").split(" ")[0]}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text-primary)" }}>{t.incomeCategories[e.category]?.split(" ").slice(1).join(" ") || e.category}</div>
                  {e.desc && <div style={{ fontSize: 11, color: "var(--text-dim)" }}>{e.desc}</div>}
                </div>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 14, fontWeight: 700, color: "#10b981" }}>+{fmt(e.amount, sym)}</span>
                <button onClick={() => deleteEntry(e.id)} style={{ background: "none", border: "none", color: "var(--text-faint)", cursor: "pointer", fontSize: 14, padding: "4px" }}>✕</button>
              </div>
            ))}
          </div>
        )}

        {/* ═══ EXPENSES ═══ */}
        {view === "expenses" && (
          <div>
            <button onClick={() => { setNewEntry({ category: "housing", amount: "", desc: "" }); setShowAddExpense(true); }} style={{
              width: "100%", padding: 14, borderRadius: 12, border: "none", cursor: "pointer", marginBottom: 14,
              background: "linear-gradient(135deg, #f43f5e, #e11d48)", color: "#fff",
              fontSize: 14, fontWeight: 700, fontFamily: "inherit",
            }}>+ {t.addExpense}</button>

            {expenseEntries.length === 0 && <p style={{ color: "var(--text-dim)", fontSize: 13, textAlign: "center", padding: 30 }}>{t.noExpenses}</p>}

            {expenseGroups.length > 0 && (
              <div style={s(card, { marginBottom: 14 })}>
                <div style={sectionLabel}>{t.breakdown}</div>
                <BarChart groups={expenseGroups} total={totalExpenses} catLabels={t.expenseCategories} />
              </div>
            )}

            {expenseEntries.map(e => (
              <div key={e.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 14px", background: "var(--bg-secondary)", borderRadius: 12, marginBottom: 6, border: "1px solid var(--border)" }}>
                <span style={{ fontSize: 18 }}>{(t.expenseCategories[e.category] || "").split(" ")[0]}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text-primary)" }}>{t.expenseCategories[e.category]?.split(" ").slice(1).join(" ") || e.category}</div>
                  {e.desc && <div style={{ fontSize: 11, color: "var(--text-dim)" }}>{e.desc}</div>}
                </div>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 14, fontWeight: 700, color: "#f43f5e" }}>−{fmt(e.amount, sym)}</span>
                <button onClick={() => deleteEntry(e.id)} style={{ background: "none", border: "none", color: "var(--text-faint)", cursor: "pointer", fontSize: 14, padding: "4px" }}>✕</button>
              </div>
            ))}
          </div>
        )}

        {/* ═══ SETTINGS ═══ */}
        {view === "settings" && (
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginBottom: 16 }}>{t.settings}</h2>

            <div style={card}>
              <div style={sectionLabel}>{t.language}</div>
              <LangToggle compact />
            </div>

            <div style={s(card, { marginTop: 12 })}>
              <div style={sectionLabel}>{t.name}</div>
              <input type="text" value={userName} onChange={e => setUserName(e.target.value)}
                placeholder={t.enterName} maxLength={20}
                style={{ width: "100%", padding: "12px 14px", background: "var(--bg-tertiary)", border: "1px solid var(--border)", borderRadius: 10, color: "var(--text-primary)", fontSize: 14, fontFamily: "inherit" }} />
            </div>

            <div style={s(card, { marginTop: 12 })}>
              <div style={sectionLabel}>{t.currency}</div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                {CURRENCIES.map(c => (
                  <button key={c.id} onClick={() => setCurr(c.id)} style={{
                    padding: "8px 14px", borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit",
                    border: curr === c.id ? "2px solid var(--accent-1)" : "1px solid var(--border)",
                    background: curr === c.id ? "color-mix(in srgb, var(--accent-1) 10%, var(--bg-tertiary))" : "var(--bg-tertiary)",
                    color: curr === c.id ? "var(--text-primary)" : "var(--text-muted)",
                  }}>{c.label}</button>
                ))}
              </div>
            </div>

            <div style={s(card, { marginTop: 12 })}>
              <div style={sectionLabel}>{t.theme}</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {THEMES.map(th => (
                  <button key={th.id} onClick={() => setTheme(th.id)} style={{
                    display: "flex", alignItems: "center", gap: 12, padding: "12px 14px", borderRadius: 12,
                    border: theme === th.id ? "2px solid var(--accent-1)" : "1px solid var(--border)",
                    background: theme === th.id ? "color-mix(in srgb, var(--accent-1) 8%, var(--bg-tertiary))" : "var(--bg-tertiary)",
                    cursor: "pointer", color: "inherit", textAlign: "left",
                  }}>
                    <div style={{ display: "flex", gap: 3 }}>
                      {th.preview.map((c, i) => <div key={i} style={{ width: 18, height: 18, borderRadius: 5, background: c, border: "1px solid var(--border)" }} />)}
                    </div>
                    <span style={{ fontSize: 14, fontWeight: 600, color: theme === th.id ? "var(--text-primary)" : "var(--text-muted)" }}>{th.label}</span>
                    {theme === th.id && <span style={{ marginLeft: "auto", color: "var(--accent-1)", fontSize: 14 }}>✓</span>}
                  </button>
                ))}
              </div>
            </div>

            <div style={s(card, { marginTop: 12, borderColor: "var(--danger-border)" })}>
              <div style={s(sectionLabel, { color: "var(--danger-text)" })}>{t.dangerZone}</div>
              <button onClick={resetAll} style={{
                width: "100%", padding: 12, borderRadius: 10, border: "1px solid var(--danger-border)",
                background: "var(--danger-bg)", color: "var(--danger-text)", fontSize: 13, fontFamily: "inherit",
                cursor: "pointer", fontWeight: 600,
              }}>{t.resetAll}</button>
            </div>

            <button onClick={() => setView("dashboard")} style={{
              width: "100%", padding: 14, borderRadius: 12, border: "none", cursor: "pointer", marginTop: 16,
              background: "linear-gradient(135deg, #10b981, #0ea5e9)", color: "#fff",
              fontSize: 14, fontWeight: 700, fontFamily: "inherit",
            }}>{t.done}</button>
          </div>
        )}

        <div style={{ textAlign: "center", marginTop: 36, fontSize: 10, color: "var(--text-ghost)", letterSpacing: "0.1em" }}>
          CASHFLOW © {year} · MASTER YOUR MONEY
        </div>
      </div>
    </div>
  );
}

/* ─── Shared styles ─── */
const card = {
  background: "var(--bg-secondary)",
  borderRadius: 16,
  padding: 16,
  border: "1px solid var(--border)",
};

const navBtn = {
  background: "var(--bg-secondary)",
  border: "1px solid var(--border)",
  color: "var(--text-muted)",
  width: 36, height: 36,
  borderRadius: 10,
  cursor: "pointer",
  fontSize: 16,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const sectionLabel = {
  fontSize: 11,
  color: "var(--text-dim)",
  marginBottom: 8,
  fontWeight: 600,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
};
