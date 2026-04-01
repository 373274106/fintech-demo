import { motion } from 'framer-motion';
import { ArrowRight, Radar, ShieldAlert, Search, BarChart3, Building2, Globe2, Sparkles } from 'lucide-react';

export default function FintechDemoLandingPage() {
  const features = [
    {
      icon: Search,
      title: 'Entity Search',
      desc: 'Search companies by name, ticker, or market and move into the analysis workflow.',
    },
    {
      icon: BarChart3,
      title: 'Risk Signals',
      desc: 'Surface leverage, liquidity, debt structure, and other core balance-sheet indicators.',
    },
    {
      icon: ShieldAlert,
      title: 'Alert Layer',
      desc: 'Highlight critical anomalies and support faster attention on high-risk entities.',
    },
  ];

  const previewCards = [
    { label: 'Coverage Markets', value: '40+', note: 'Cross-market screening' },
    { label: 'Entity Records', value: '12.8K', note: 'Mock universe preview' },
    { label: 'Risk Dimensions', value: '8', note: 'Balance-sheet signal groups' },
  ];

  const workflow = [
    'Search or select a company',
    'Review balance sheet risk signals',
    'See score, alerts, and summary output',
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#030611] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(34,211,238,0.10),transparent_25%),radial-gradient(circle_at_82%_18%,rgba(96,165,250,0.10),transparent_25%),radial-gradient(circle_at_50%_70%,rgba(168,85,247,0.10),transparent_28%),linear-gradient(180deg,#02050d_0%,#050a18_55%,#02040a_100%)]" />
      <div className="absolute inset-0 opacity-[0.13] [background-image:linear-gradient(rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:46px_46px]" />
      <div className="absolute left-1/2 top-[35%] h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-cyan-400/10 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-[1450px] px-6 py-6 lg:px-10">
        <header className="flex items-center justify-between rounded-[26px] border border-white/10 bg-white/[0.04] px-5 py-4 backdrop-blur-2xl shadow-[0_0_40px_rgba(0,0,0,0.22)]">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-300/20 bg-gradient-to-br from-cyan-300/20 to-blue-500/20 shadow-[0_0_36px_rgba(34,211,238,0.16)]">
              <Radar className="h-6 w-6 text-cyan-300" />
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-[0.28em] text-white/38">Balance Sheet Risk Intelligence</div>
              <div className="mt-1 text-[1.6rem] font-semibold leading-none tracking-wide">Sentinel</div>
            </div>
          </div>

          <nav className="hidden items-center gap-8 text-sm text-white/62 lg:flex">
            <a href="#" className="transition hover:text-cyan-300">Home</a>
            <a href="#" className="transition hover:text-cyan-300">Platform</a>
            <a href="#" className="transition hover:text-cyan-300">Signals</a>
            <a href="#" className="transition hover:text-cyan-300">Workflow</a>
          </nav>

          <div className="flex items-center gap-3">
            <button className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-white/70 transition hover:bg-white/[0.08]">
              UI Preview
            </button>
            <button className="rounded-2xl bg-gradient-to-r from-cyan-300 to-blue-500 px-4 py-2 text-sm font-semibold text-slate-950 shadow-[0_0_30px_rgba(56,189,248,0.34)]">
              Open Demo
            </button>
          </div>
        </header>

        <section className="grid items-center gap-8 pb-8 pt-10 xl:grid-cols-[1.1fr_0.95fr]">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-cyan-200">
              <Sparkles className="h-3.5 w-3.5" />
              Homepage Concept / Product Entry
            </div>

            <h1 className="mt-6 max-w-5xl text-5xl font-semibold leading-[0.94] tracking-tight md:text-6xl xl:text-[5.8rem]">
              Financial risk intelligence,
              <br />
              built for a <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">modern analysis workflow</span>.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-7 text-white/60 md:text-lg">
              This homepage introduces the product at a system level. It focuses on what the platform helps users do — search entities, review balance sheet signals, and move into risk analysis — without assuming a fixed final output format.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button className="rounded-2xl bg-gradient-to-r from-cyan-300 to-blue-500 px-6 py-3 font-semibold text-slate-950 shadow-[0_0_34px_rgba(56,189,248,0.28)] transition hover:scale-[1.02]">
                Start Exploration
              </button>
              <button className="rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-3 font-medium text-white/80 transition hover:bg-white/[0.08]">
                View Product Flow
              </button>
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {previewCards.map((card) => (
                <div key={card.label} className="rounded-[24px] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl">
                  <div className="text-[11px] uppercase tracking-[0.22em] text-white/35">{card.label}</div>
                  <div className="mt-3 text-3xl font-semibold">{card.value}</div>
                  <div className="mt-2 text-sm text-white/50">{card.note}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="relative"
          >
            <div className="absolute -inset-8 rounded-[42px] bg-gradient-to-br from-cyan-300/14 via-blue-500/8 to-violet-500/14 blur-3xl" />
            <div className="relative rounded-[34px] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-2xl shadow-[0_0_50px_rgba(0,0,0,0.26)]">
              <div className="rounded-[30px] border border-white/10 bg-[#07101f]/90 p-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.24em] text-white/38">Platform Entry</div>
                    <div className="mt-2 text-2xl font-semibold">Search & Analysis Gateway</div>
                  </div>
                  <div className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-300">
                    Concept UI
                  </div>
                </div>

                <div className="mt-6 rounded-[24px] border border-white/10 bg-white/[0.04] p-3">
                  <div className="flex items-center gap-3 rounded-[18px] border border-white/10 bg-[#0a1428] px-4 py-3">
                    <Search className="h-4 w-4 text-white/35" />
                    <input
                      readOnly
                      value="Search company, ticker, market, or region"
                      className="w-full bg-transparent text-sm text-white/48 outline-none"
                    />
                    <button className="rounded-xl bg-gradient-to-r from-cyan-300 to-blue-500 px-4 py-2 text-sm font-semibold text-slate-950">
                      Analyze
                    </button>
                  </div>
                </div>

                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  <div className="rounded-[24px] border border-white/10 bg-white/[0.04] p-5">
                    <div className="flex items-center gap-2 text-sm text-white/70">
                      <Globe2 className="h-4 w-4 text-cyan-300" />
                      Coverage Scope
                    </div>
                    <div className="mt-4 space-y-3">
                      {['Cross-country entity lookup', 'Mock market universe preview', 'Flexible entry point for later workflows'].map((item) => (
                        <div key={item} className="rounded-2xl border border-white/8 bg-[#0a1428] px-3 py-3 text-sm text-white/58">
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-[24px] border border-white/10 bg-white/[0.04] p-5">
                    <div className="flex items-center gap-2 text-sm text-white/70">
                      <Building2 className="h-4 w-4 text-cyan-300" />
                      Sample Result Flow
                    </div>
                    <div className="mt-4 space-y-3">
                      {workflow.map((item, index) => (
                        <div key={item} className="flex items-center gap-3 rounded-2xl border border-white/8 bg-[#0a1428] px-3 py-3 text-sm text-white/62">
                          <div className="flex h-7 w-7 items-center justify-center rounded-full border border-cyan-300/20 bg-cyan-300/10 text-xs text-cyan-200">
                            {index + 1}
                          </div>
                          <div>{item}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 rounded-[26px] border border-cyan-300/12 bg-gradient-to-r from-cyan-300/10 via-blue-500/10 to-violet-500/10 p-5">
                  <div className="text-[11px] uppercase tracking-[0.24em] text-white/35">Why this homepage works</div>
                  <div className="mt-3 text-xl font-semibold">It introduces the system without locking the team into a fixed output structure.</div>
                  <div className="mt-3 text-sm leading-6 text-white/58">
                    This makes the design safer for an early-stage demo, because the homepage explains the product direction and user flow even if the final analysis view changes later.
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        <section className="grid gap-6 pb-8 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="rounded-[30px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-2xl"
          >
            <div className="text-[11px] uppercase tracking-[0.24em] text-white/35">Core Capabilities</div>
            <div className="mt-2 text-3xl font-semibold">What the platform is designed to support</div>

            <div className="mt-6 space-y-4">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div key={feature.title} className="rounded-[24px] border border-white/10 bg-[#08101f]/88 p-5">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-300/20 bg-cyan-300/10">
                        <Icon className="h-5 w-5 text-cyan-300" />
                      </div>
                      <div>
                        <div className="text-xl font-semibold">{feature.title}</div>
                        <div className="mt-2 max-w-xl text-sm leading-6 text-white/55">{feature.desc}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="rounded-[30px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-2xl"
          >
            <div className="text-[11px] uppercase tracking-[0.24em] text-white/35">Design Direction</div>
            <div className="mt-2 text-3xl font-semibold">A trend-forward fintech visual system</div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {[
                ['Premium Dark Interface', 'Dark surfaces, glow layers, and restrained neon accents create a higher-end financial product feel.'],
                ['Flexible Demo Base', 'The homepage can stay valid even if the later analysis pages are simplified or redesigned.'],
                ['Product-first Framing', 'This page explains what the system does before showing any one specific company result.'],
                ['Future-ready Structure', 'The search block and workflow section make it easy to extend into later interactive demos.'],
              ].map(([title, desc]) => (
                <div key={title} className="rounded-[24px] border border-white/10 bg-[#08101f]/88 p-5">
                  <div className="text-lg font-semibold">{title}</div>
                  <div className="mt-2 text-sm leading-6 text-white/55">{desc}</div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-between rounded-[26px] border border-white/10 bg-gradient-to-r from-cyan-300/10 via-blue-500/10 to-violet-500/10 p-5">
              <div>
                <div className="text-[11px] uppercase tracking-[0.22em] text-white/35">Suggested Next Layer</div>
                <div className="mt-2 text-xl font-semibold">Later, this homepage can connect to a separate company analysis page.</div>
              </div>
              <ArrowRight className="h-5 w-5 text-cyan-300" />
            </div>
          </motion.div>
        </section>
      </div>
    </div>
  );
}
