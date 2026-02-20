import { useState } from 'react'
import {
  Pie,
  PieChart,
  RadialBar,
  RadialBarChart,
  ResponsiveContainer,
  Tooltip,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts'

const API_BASE_URL = 'http://localhost:8000'

const navItems = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'audience', label: 'Audience Prediction' },
  { id: 'promotion', label: 'Promotion Strategy' },
  { id: 'interest', label: 'Interest Prediction' },
  { id: 'distributor', label: 'Distributor Connect' },
]

const actors = ['Actor A', 'Actor B', 'Actor C', 'Actor D', 'Actor E', 'Actor F', 'Actor G', 'Actor H', 'Actor I', 'Actor J']
const actresses = ['Actress A', 'Actress B', 'Actress C', 'Actress D', 'Actress E']
const genres = ['Action', 'Drama', 'Comedy', 'Thriller', 'Romance']
const ageGroups = ['13-17', '18-25', '26-35', '36-50']

const PLATFORM_COLORS = ['#22c55e', '#3b82f6', '#eab308']

function App() {
  const [active, setActive] = useState('dashboard')

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex">
      <aside className="w-64 bg-gradient-to-b from-white via-slate-50 to-white border-r border-slate-200 px-5 py-6 flex flex-col">
        <div className="flex items-center gap-3 mb-8">
          <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-emerald-400 via-cyan-400 to-indigo-500 flex items-center justify-center shadow-md shadow-emerald-400/30">
            <span className="text-xl font-semibold text-white">Ci</span>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
              CineIntel
            </p>
            <p className="font-semibold text-sm text-slate-900">
              Demo Analytics Studio
            </p>
          </div>
        </div>

        <nav className="space-y-1 flex-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActive(item.id)}
              className={`w-full text-left px-3 py-2 rounded-xl text-sm font-medium transition
                flex items-center justify-between
                ${
                  active === item.id
                    ? 'bg-gradient-to-r from-emerald-500/90 via-cyan-500/90 to-indigo-500/90 text-white shadow-md shadow-emerald-400/40'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
            >
              <span>{item.label}</span>
              {active === item.id && (
                <span className="h-2 w-2 rounded-full bg-white" />
              )}
            </button>
          ))}
        </nav>

        <div className="mt-6 text-[11px] text-slate-500 border-t border-slate-200 pt-4">
          CineIntel (Demo Version) · ML-powered movie audience intelligence for
          jury presentation.
        </div>
      </aside>

      <main className="flex-1 px-6 py-6 overflow-y-auto bg-gradient-to-br from-slate-50 via-slate-50 to-slate-100">
        {active === 'dashboard' && <DashboardSection />}
        {active === 'audience' && <AudiencePredictionSection />}
        {active === 'promotion' && <PromotionStrategySection />}
        {active === 'interest' && <InterestPredictionSection />}
        {active === 'distributor' && <DistributorConnectSection />}
      </main>
    </div>
  )
}

function DashboardSection() {
  const sampleCampaignData = [
    { name: 'High Interest', value: 72 },
    { name: 'Medium Interest', value: 20 },
    { name: 'Low Interest', value: 8 },
  ]

  const quickPlatformData = [
    { name: 'Theatre', value: 45 },
    { name: 'Netflix', value: 35 },
    { name: 'Amazon Prime', value: 20 },
  ]

  return (
    <div className="space-y-6">
      <header className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-emerald-400/80 mb-1">
            CineIntel · Demo Analytics
          </p>
          <h1 className="text-2xl md:text-3xl font-semibold text-slate-900">
            Film Intelligence Control Center
          </h1>
          <p className="mt-2 text-sm text-slate-600 max-w-2xl">
            Modern, ML-powered dashboard to predict audience, optimize
            promotions, and connect producers with distributors using curated
            dummy datasets.
          </p>
        </div>
        <div className="hidden sm:flex flex-col items-end gap-2">
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 border border-emerald-200">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Live demo-ready
          </span>
          <span className="text-[11px] text-slate-500">
            Dummy data · No PII · Safe to showcase
          </span>
        </div>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <DashboardStatCard
          label="Audience Intelligence"
          value="3"
          subtitle="ML models for age, region & interest"
          accent="from-emerald-400 via-cyan-400 to-sky-500"
        />
        <DashboardStatCard
          label="Campaign Optimizer"
          value="2"
          subtitle="Promotion & success probability"
          accent="from-indigo-400 via-violet-400 to-fuchsia-500"
        />
        <DashboardStatCard
          label="Market Reach"
          value="4"
          subtitle="Metro regions with simulated signals"
          accent="from-amber-400 via-orange-400 to-rose-500"
        />
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 rounded-2xl border border-slate-200 bg-white p-5 shadow-md shadow-slate-200/60">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-semibold text-slate-900">
                Sample Campaign Performance
              </h2>
              <p className="text-xs text-slate-600">
                Driven by interest & success probability models
              </p>
            </div>
          </div>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <defs>
                  <linearGradient id="pieSuccess" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#22c55e" />
                    <stop offset="100%" stopColor="#22d3ee" />
                  </linearGradient>
                  <linearGradient id="pieMedium" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#4f46e5" />
                    <stop offset="100%" stopColor="#a855f7" />
                  </linearGradient>
                  <linearGradient id="pieLow" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#f97316" />
                    <stop offset="100%" stopColor="#fb7185" />
                  </linearGradient>
                </defs>
                <Pie
                  data={sampleCampaignData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={4}
                  stroke="#020617"
                  strokeWidth={2}
                >
                  <Cell fill="url(#pieSuccess)" />
                  <Cell fill="url(#pieMedium)" />
                  <Cell fill="url(#pieLow)" />
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#020617',
                    borderRadius: 12,
                    border: '1px solid rgba(148,163,184,0.5)',
                    padding: '8px 10px',
                    fontSize: 11,
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-md shadow-slate-200/60 space-y-4">
          <div>
            <h2 className="text-sm font-semibold text-slate-900">
              Quick Platform Mix (Demo)
            </h2>
            <p className="text-xs text-slate-600">
              Example distribution for a youth-focused, mid-budget film.
            </p>
          </div>
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={quickPlatformData}>
                <CartesianGrid
                  strokeDasharray="4 4"
                  vertical={false}
                  stroke="#1f2937"
                />
                <XAxis
                  dataKey="name"
                  tickLine={false}
                  tick={{ fill: '#9ca3af', fontSize: 11 }}
                  axisLine={{ stroke: '#1f2937' }}
                />
                <YAxis
                  tickLine={false}
                  tick={{ fill: '#9ca3af', fontSize: 11 }}
                  axisLine={{ stroke: '#1f2937' }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#020617',
                    borderRadius: 12,
                    border: '1px solid rgba(148,163,184,0.5)',
                    padding: '8px 10px',
                    fontSize: 11,
                  }}
                />
                <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                  {quickPlatformData.map((entry, index) => (
                    <Cell key={entry.name} fill={PLATFORM_COLORS[index]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-3 text-xs text-emerald-900">
            <p className="font-medium flex items-center justify-between">
              Optimized for urban Gen-Z & young professionals
              <span className="text-emerald-700">72% projected engagement</span>
            </p>
            <p className="mt-1 text-[11px] text-emerald-700/80">
              Values are illustrative, generated from the same feature space as
              the ML models used in the detail views.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

function DashboardStatCard({ label, value, subtitle, accent }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 flex flex-col justify-between shadow-md shadow-slate-200/60">
      <p className="text-[11px] uppercase tracking-[0.24em] text-slate-500 mb-2">
        {label}
      </p>
      <div className="flex items-end justify-between">
        <div>
          <p className="text-3xl font-semibold text-slate-900 leading-tight">
            {value}
          </p>
          <p className="mt-1 text-xs text-slate-600 max-w-[14rem]">
            {subtitle}
          </p>
        </div>
        <div
          className={`h-10 w-10 rounded-2xl bg-gradient-to-br ${accent} flex items-center justify-center text-slate-950 text-xs font-semibold shadow-lg`}
        >
          ML
        </div>
      </div>
    </div>
  )
}

function AudiencePredictionSection() {
  const [form, setForm] = useState({
    actor: actors[0],
    actress: actresses[0],
    genre: genres[0],
    budget: 30,
  })
  const [result, setResult] = useState(null)
  const [platformResult, setPlatformResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: name === 'budget' ? Number(value) : value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setResult(null)
    setPlatformResult(null)

    try {
      const payload = {
        actor: form.actor,
        actress: form.actress,
        genre: form.genre,
        budget: Number(form.budget),
      }

      const [audienceRes, platformRes] = await Promise.all([
        fetch(`${API_BASE_URL}/predict-audience`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        }),
        fetch(`${API_BASE_URL}/predict-platform`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        }),
      ])

      if (!audienceRes.ok || !platformRes.ok) {
        throw new Error('Backend error')
      }

      const audienceData = await audienceRes.json()
      const platformData = await platformRes.json()
      setResult(audienceData)
      setPlatformResult(platformData)
    } catch (err) {
      setError('Unable to reach CineIntel backend. Is Flask running?')
    } finally {
      setLoading(false)
    }
  }

  const barData =
    result && platformResult
      ? [
          {
            label: 'Engagement Fit',
            value: result.target_age_group === '18-25' ? 82 : 68,
          },
          {
            label: 'Regional Fit',
            value:
              platformResult.best_region === 'Hyderabad' ||
              platformResult.best_region === 'Bangalore'
                ? 78
                : 65,
          },
          {
            label: 'Platform Fit',
            value:
              platformResult.best_platform === 'Theatre'
                ? 72
                : platformResult.best_platform === 'Netflix'
                  ? 80
                  : 70,
          },
        ]
      : []

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-emerald-400/80 mb-1">
            Module · Audience Prediction
          </p>
          <h2 className="text-xl md:text-2xl font-semibold text-slate-900">
            Who is this film really for?
          </h2>
          <p className="mt-2 text-sm text-slate-600 max-w-2xl">
            Select lead cast, genre, and budget to estimate the core audience
            age group, primary metro region, and preferred release platform.
          </p>
        </div>
      </div>

      <section className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <form
          onSubmit={handleSubmit}
          className="xl:col-span-1 rounded-2xl border border-slate-200 bg-white p-5 space-y-4 shadow-md shadow-slate-200/60"
        >
          <div className="flex items-center justify-between mb-1">
            <p className="text-sm font-semibold text-slate-900">
              Film configuration
            </p>
            <span className="text-[11px] text-slate-500">
              Uses movies.csv dummy data
            </span>
          </div>

          <div className="space-y-3">
            <div className="space-y-1.5">
              <label className="text-xs text-slate-600">Lead actor</label>
              <select
                name="actor"
                value={form.actor}
                onChange={handleChange}
                className="w-full rounded-xl bg-white border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/70"
              >
                {actors.map((a) => (
                  <option key={a}>{a}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs text-slate-600">Lead actress</label>
              <select
                name="actress"
                value={form.actress}
                onChange={handleChange}
                className="w-full rounded-xl bg-white border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/70"
              >
                {actresses.map((a) => (
                  <option key={a}>{a}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs text-slate-600">Genre</label>
              <select
                name="genre"
                value={form.genre}
                onChange={handleChange}
                className="w-full rounded-xl bg-white border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/70"
              >
                {genres.map((g) => (
                  <option key={g}>{g}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs text-slate-600">
                Budget (₹ Cr · dummy)
              </label>
              <input
                type="number"
                name="budget"
                min={5}
                max={120}
                value={form.budget}
                onChange={handleChange}
                className="w-full rounded-xl bg-white border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/70"
              />
            </div>
          </div>

          {error && (
            <p className="text-xs text-rose-400 bg-rose-500/10 border border-rose-500/40 rounded-xl px-3 py-2 mt-1">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-2 inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-emerald-500 via-cyan-500 to-indigo-500 px-4 py-2.5 text-sm font-medium text-slate-950 shadow-lg shadow-emerald-500/30 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? 'Running models…' : 'Predict audience & region'}
          </button>
        </form>

        <div className="xl:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-md shadow-slate-200/60 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-800 mb-2">
                Audience snapshot
              </p>
              {result ? (
                <div className="space-y-3 text-sm">
                  <PredictionBadge
                    label="Target age group"
                    value={result.target_age_group}
                    tone="emerald"
                  />
                  <PredictionBadge
                    label="Primary metro region"
                    value={result.target_region}
                    tone="sky"
                  />
                  <PredictionBadge
                    label="Preferred platform"
                    value={result.preferred_platform}
                    tone="violet"
                  />
                </div>
              ) : (
                <p className="text-xs text-slate-500">
                  Run a prediction to see who this story resonates with the
                  most.
                </p>
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-md shadow-slate-200/60 flex flex-col">
            <p className="text-xs font-semibold text-slate-800 mb-2">
              Fit scores (demo visualization)
            </p>
            <div className="flex-1 h-40">
              {barData.length ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={barData}>
                    <CartesianGrid
                      strokeDasharray="4 4"
                      vertical={false}
                      stroke="#1f2937"
                    />
                    <XAxis
                      dataKey="label"
                      tickLine={false}
                      tick={{ fill: '#9ca3af', fontSize: 11 }}
                      axisLine={{ stroke: '#1f2937' }}
                    />
                    <YAxis
                      tickLine={false}
                      tick={{ fill: '#9ca3af', fontSize: 11 }}
                      axisLine={{ stroke: '#1f2937' }}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#020617',
                        borderRadius: 12,
                        border: '1px solid rgba(148,163,184,0.5)',
                        padding: '8px 10px',
                        fontSize: 11,
                      }}
                    />
                    <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                      {barData.map((entry, index) => (
                        <Cell
                          key={entry.label}
                          fill={PLATFORM_COLORS[index % PLATFORM_COLORS.length]}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex items-center justify-center text-xs text-slate-500">
                  Fit chart will appear after prediction.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

function PredictionBadge({ label, value, tone }) {
  const colorMap = {
    emerald: 'from-emerald-500/20 via-emerald-500/10 to-emerald-500/5',
    sky: 'from-sky-500/20 via-sky-500/10 to-sky-500/5',
    violet: 'from-violet-500/20 via-violet-500/10 to-violet-500/5',
  }

  return (
    <div
      className={`rounded-xl bg-gradient-to-r ${colorMap[tone]} border border-slate-200 px-3 py-2 flex items-center justify-between`}
    >
      <span className="text-[11px] text-slate-600">{label}</span>
      <span className="text-sm font-semibold text-slate-900">{value}</span>
    </div>
  )
}

function PromotionStrategySection() {
  const [form, setForm] = useState({
    genre: genres[0],
    budget: 30,
    target_age_group: ageGroups[1],
  })
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: name === 'budget' ? Number(value) : value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setResult(null)
    try {
      const res = await fetch(`${API_BASE_URL}/predict-promotion`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          budget: Number(form.budget),
        }),
      })
      if (!res.ok) throw new Error('Backend error')
      const data = await res.json()
      setResult(data)
    } catch (err) {
      setError('Unable to reach CineIntel backend. Is Flask running?')
    } finally {
      setLoading(false)
    }
  }

  const promotionHighlights = [
    {
      key: 'YouTube Trailer Ads',
      title: 'YouTube Trailer Ads',
      description: 'High reach across metros with strong recall for big action and thriller launches.',
    },
    {
      key: 'Instagram Influencers',
      title: 'Instagram Influencers',
      description: 'Best for youth-driven romance and comedy with social buzz potential.',
    },
    {
      key: 'Poster Campaign',
      title: 'Poster Campaign',
      description: 'Works for emotional dramas and family content around theatres.',
    },
  ]

  const activeHighlight =
    result &&
    promotionHighlights.find((h) => h.key === result.promotion_type)

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-cyan-400/80 mb-1">
            Module · Promotion Strategy
          </p>
          <h2 className="text-xl md:text-2xl font-semibold text-slate-900">
            How should we launch this title?
          </h2>
          <p className="mt-2 text-sm text-slate-600 max-w-2xl">
            Combine genre, budget band, and target age group to recommend the
            most suitable primary promotional strategy.
          </p>
        </div>
      </div>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 shadow-md shadow-slate-200/60"
        >
          <div className="flex items-center justify-between mb-1">
            <p className="text-sm font-semibold text-slate-900">
              Campaign inputs
            </p>
            <span className="text-[11px] text-slate-500">
              Uses promotion.csv
            </span>
          </div>

          <div className="space-y-3">
            <div className="space-y-1.5">
              <label className="text-xs text-slate-600">Genre</label>
              <select
                name="genre"
                value={form.genre}
                onChange={handleChange}
                className="w-full rounded-xl bg-white border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-cyan-500/70"
              >
                {genres.map((g) => (
                  <option key={g}>{g}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs text-slate-600">
                Budget (₹ Cr · dummy)
              </label>
              <input
                type="number"
                name="budget"
                min={5}
                max={120}
                value={form.budget}
                onChange={handleChange}
                className="w-full rounded-xl bg-white border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-cyan-500/70"
              />
              <p className="text-[11px] text-slate-500">
                Automatically grouped into Low / Medium / High bands.
              </p>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs text-slate-600">
                Target age group
              </label>
              <select
                name="target_age_group"
                value={form.target_age_group}
                onChange={handleChange}
                className="w-full rounded-xl bg-white border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-cyan-500/70"
              >
                {ageGroups.map((a) => (
                  <option key={a}>{a}</option>
                ))}
              </select>
            </div>
          </div>

          {error && (
            <p className="text-xs text-rose-400 bg-rose-500/10 border border-rose-500/40 rounded-xl px-3 py-2 mt-1">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-2 inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-cyan-500 via-sky-500 to-indigo-500 px-4 py-2.5 text-sm font-medium text-slate-950 shadow-lg shadow-cyan-500/30 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? 'Recommending…' : 'Recommend primary promotion'}
          </button>
        </form>

        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-md shadow-slate-200/60">
            <p className="text-xs font-semibold text-slate-200 mb-2">
              Recommended strategy
            </p>
            {result ? (
              <div className="space-y-3">
                <div className="rounded-xl bg-gradient-to-r from-cyan-100 via-cyan-50 to-sky-50 border border-cyan-200 px-3 py-3">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-cyan-700 mb-1">
                    Primary channel
                  </p>
                  <p className="text-sm font-semibold text-slate-900">
                    {result.promotion_type}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="rounded-lg bg-slate-50 border border-slate-200 px-3 py-2">
                    <p className="text-slate-500">Budget band</p>
                    <p className="font-medium text-slate-900">
                      {result.budget_range}
                    </p>
                  </div>
                  <div className="rounded-lg bg-slate-50 border border-slate-200 px-3 py-2">
                    <p className="text-slate-500">Target age</p>
                    <p className="font-medium text-slate-900">
                      {result.target_age_group}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-xs text-slate-500">
                Submit campaign inputs to see the recommended launch vehicle.
              </p>
            )}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-white via-slate-50 to-white p-4 shadow-md shadow-slate-200/60 text-xs">
            <p className="text-[11px] font-semibold text-slate-800 mb-1">
              How to pitch this to the jury
            </p>
            <p className="text-slate-600 mb-1.5">
              Explain that this module uses a curated promotions dataset with
              different genre, budget, and age combinations to learn which
              channels tend to perform best.
            </p>
            <p className="text-slate-600">
              Highlight that the model is deliberately simple (Random Forest on
              dummy data) to keep the focus on explainability and UI clarity,
              not production-scale accuracy.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

function InterestPredictionSection() {
  const [form, setForm] = useState({
    views: 120000,
    likes: 7000,
    mentions: 900,
  })
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: Number(value),
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setResult(null)

    try {
      const res = await fetch(`${API_BASE_URL}/predict-interest`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          views: Number(form.views),
          likes: Number(form.likes),
          mentions: Number(form.mentions),
        }),
      })
      if (!res.ok) throw new Error('Backend error')
      const data = await res.json()
      setResult(data)
    } catch (err) {
      setError('Unable to reach CineIntel backend. Is Flask running?')
    } finally {
      setLoading(false)
    }
  }

  const successPieData = result
    ? [
        { name: 'Success probability', value: result.success_probability },
        { name: 'Risk', value: 100 - result.success_probability },
      ]
    : []

  const gaugeData = result
    ? [{ name: 'Interest', value: result.interest_score, fill: '#22c55e' }]
    : []

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-violet-400/80 mb-1">
            Module · Interest & Campaign Success
          </p>
          <h2 className="text-xl md:text-2xl font-semibold text-slate-900">
            Is the trailer actually working?
          </h2>
          <p className="mt-2 text-sm text-slate-600 max-w-2xl">
            Feed in trailer metrics to estimate audience interest and the
            overall campaign success probability.
          </p>
        </div>
      </div>

      <section className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <form
          onSubmit={handleSubmit}
          className="xl:col-span-1 rounded-2xl border border-slate-200 bg-white p-5 space-y-4 shadow-md shadow-slate-200/60"
        >
          <div className="flex items-center justify-between mb-1">
            <p className="text-sm font-semibold text-slate-900">
              Trailer metrics
            </p>
            <span className="text-[11px] text-slate-500">
              Uses interest.csv
            </span>
          </div>

          <div className="space-y-3">
            <NumberInput
              label="Trailer views"
              name="views"
              value={form.views}
              onChange={handleChange}
            />
            <NumberInput
              label="Likes"
              name="likes"
              value={form.likes}
              onChange={handleChange}
            />
            <NumberInput
              label="Social media mentions"
              name="mentions"
              value={form.mentions}
              onChange={handleChange}
            />
          </div>

          {error && (
            <p className="text-xs text-rose-400 bg-rose-500/10 border border-rose-500/40 rounded-xl px-3 py-2 mt-1">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-2 inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-violet-500 via-fuchsia-500 to-rose-500 px-4 py-2.5 text-sm font-medium text-slate-50 shadow-lg shadow-violet-500/30 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? 'Scoring…' : 'Predict interest & success'}
          </button>
        </form>

        <div className="xl:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-md shadow-slate-200/60 flex flex-col gap-3">
            <p className="text-xs font-semibold text-slate-800">
              Interest score
            </p>
            <div>
              <p className="text-xs text-slate-500 mb-1">
                Engagement relative to similar dummy titles.
              </p>
              <div className="h-3 w-full rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-sky-500"
                  style={{
                    width: `${result ? result.interest_score : 0}%`,
                  }}
                />
              </div>
              <p className="mt-2 text-sm font-semibold text-slate-900">
                {result ? `${result.interest_score}%` : '-- %'} interest
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-md shadow-slate-200/60 flex flex-col gap-3">
            <p className="text-xs font-semibold text-slate-800">
              Campaign success probability
            </p>
            <div className="h-40">
              {successPieData.length ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={successPieData}
                      innerRadius={55}
                      outerRadius={80}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      <Cell fill="#22c55e" />
                      <Cell fill="#e5e7eb" />
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#020617',
                        borderRadius: 12,
                        border: '1px solid rgba(148,163,184,0.5)',
                        padding: '8px 10px',
                        fontSize: 11,
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex items-center justify-center text-xs text-slate-500">
                  Pie chart appears after prediction.
                </div>
              )}
            </div>
            <p className="text-sm font-semibold text-slate-900">
              {result ? `${result.success_probability}%` : '-- %'} chance of
              success
            </p>
          </div>

          <div className="md:col-span-2 rounded-2xl border border-slate-200 bg-gradient-to-br from-white via-slate-50 to-white p-4 shadow-md shadow-slate-200/60 flex flex-col md:flex-row items-center gap-4">
            <div className="flex-1">
              <p className="text-xs font-semibold text-slate-800 mb-1">
                Gauge-style visualization
              </p>
              <p className="text-xs text-slate-600">
                The radial bar acts as a compact gauge chart, ideal for
                presenting interest at a glance during the demo.
              </p>
            </div>
            <div className="w-40 h-28">
              {gaugeData.length ? (
                <ResponsiveContainer width="100%" height="100%">
                  <RadialBarChart
                    innerRadius="70%"
                    outerRadius="100%"
                    data={gaugeData}
                    startAngle={180}
                    endAngle={0}
                  >
                    <RadialBar
                      dataKey="value"
                      cornerRadius={8}
                      clockWise
                      fill="#22c55e"
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#020617',
                        borderRadius: 12,
                        border: '1px solid rgba(148,163,184,0.5)',
                        padding: '8px 10px',
                        fontSize: 11,
                      }}
                    />
                  </RadialBarChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex items-center justify-center text-xs text-slate-500">
                  Gauge appears after prediction.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

function NumberInput({ label, name, value, onChange }) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs text-slate-600">{label}</label>
      <input
        type="number"
        name={name}
        value={value}
        onChange={onChange}
        className="w-full rounded-xl bg-white border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500/70"
      />
    </div>
  )
}

function DistributorConnectSection() {
  const [producerForm, setProducerForm] = useState({
    title: '',
    genre: genres[0],
    budget: 30,
    producerName: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [offers, setOffers] = useState(null)
  const [loadingOffers, setLoadingOffers] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setProducerForm((prev) => ({
      ...prev,
      [name]: name === 'budget' ? Number(value) : value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const loadOffers = async () => {
    setLoadingOffers(true)
    setError('')
    try {
      const res = await fetch(`${API_BASE_URL}/get-distributor-offers`)
      if (!res.ok) throw new Error('Backend error')
      const data = await res.json()
      setOffers(data.offers || [])
    } catch (err) {
      setError('Unable to load offers from backend.')
    } finally {
      setLoadingOffers(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-amber-400/80 mb-1">
            Module · Producer–Distributor Connect
          </p>
          <h2 className="text-xl md:text-2xl font-semibold text-slate-900">
            From script to screen (demo flow)
          </h2>
          <p className="mt-2 text-sm text-slate-600 max-w-2xl">
            Simulate a producer submitting a movie package and view curated
            dummy offers from streaming platforms and theatrical partners.
          </p>
        </div>
      </div>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 shadow-md shadow-slate-200/60"
        >
          <p className="text-sm font-semibold text-slate-900 mb-1">
            Producer submission (demo only)
          </p>

          <div className="space-y-3">
            <div className="space-y-1.5">
              <label className="text-xs text-slate-600">Movie title</label>
              <input
                type="text"
                name="title"
                value={producerForm.title}
                onChange={handleChange}
                placeholder="Eg. Project Phoenix"
                className="w-full rounded-xl bg-white border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/70"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs text-slate-600">Genre</label>
              <select
                name="genre"
                value={producerForm.genre}
                onChange={handleChange}
                className="w-full rounded-xl bg-white border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/70"
              >
                {genres.map((g) => (
                  <option key={g}>{g}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs text-slate-600">
                Budget (₹ Cr · dummy)
              </label>
              <input
                type="number"
                name="budget"
                value={producerForm.budget}
                onChange={handleChange}
                className="w-full rounded-xl bg-white border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/70"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs text-slate-600">Producer name</label>
              <input
                type="text"
                name="producerName"
                value={producerForm.producerName}
                onChange={handleChange}
                placeholder="Eg. Aurora Studios"
                className="w-full rounded-xl bg-white border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/70"
              />
            </div>
          </div>

          <button
            type="submit"
            className="mt-2 inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 px-4 py-2.5 text-sm font-medium text-slate-950 shadow-lg shadow-amber-500/30"
          >
            Submit package (demo)
          </button>

          {submitted && (
            <p className="mt-2 text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2">
              Submission captured locally for demo. Use the panel on the right
              to pull dummy offers sourced from a SQLite table.
            </p>
          )}
        </form>

        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-md shadow-slate-200/60">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs font-semibold text-slate-800">
                Distributor offers (SQLite-backed)
              </p>
              <button
                type="button"
                onClick={loadOffers}
                disabled={loadingOffers}
                className="text-[11px] rounded-lg border border-slate-200 px-2.5 py-1 text-slate-700 hover:border-amber-400/80 hover:text-amber-700 transition disabled:opacity-60"
              >
                {loadingOffers ? 'Loading…' : 'Refresh offers'}
              </button>
            </div>
            {error && (
              <p className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2 mt-1">
                {error}
              </p>
            )}
            <div className="mt-3 grid grid-cols-1 gap-3">
              {(offers || []).length ? (
                offers.map((offer) => (
                  <div
                    key={offer.platform}
                    className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 flex items-start justify-between gap-3"
                  >
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {offer.platform}
                      </p>
                      <p className="text-xs text-slate-600 mt-0.5">
                        {offer.details}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-emerald-700">
                        ₹{offer.offer_crore} Cr
                      </p>
                      <p className="text-[11px] text-slate-500">
                        Indicative demo value
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-xs text-slate-500">
                  Click &quot;Refresh offers&quot; to fetch sample deals from
                  the SQLite database.
                </p>
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-white via-slate-50 to-white p-4 shadow-md shadow-slate-200/60 text-xs">
            <p className="text-[11px] font-semibold text-slate-800 mb-1">
              Talking points for the jury
            </p>
            <p className="text-slate-600">
              This section demonstrates how the same platform can host both ML
              predictions and simple transactional flows. Distributor offers are
              stored in a lightweight SQLite table and exposed via a clean
              Flask API.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default App
