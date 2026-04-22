"use client";

import { useEffect, useMemo, useRef, useState } from "react";

const fmt = (v) => (v >= 1000 ? `${(v / 1000).toFixed(v >= 10000 ? 0 : 1)}k` : `${Math.round(v)}`);
const fmtHours = (h) => (h >= 24 ? `${Math.round(h / 24)}d` : `${Math.round(h)}h`);
const money = (v) => `$${fmt(v)}`;
const effortCost = { Low: 2500, Medium: 5000, High: 9000 };

function shortThesis(text) {
  if (!text) return "";
  const sentence = text.split(".")[0]?.trim() || text.trim();
  return sentence.length > 120 ? `${sentence.slice(0, 117).trim()}...` : sentence;
}

function useAnimatedNumber(target, duration = 850) {
  const [value, setValue] = useState(target);
  useEffect(() => {
    let frame = 0;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(target * eased);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    setValue(0);
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, duration]);
  return value;
}

function Section({ kicker, children }) {
  return (
    <div className="mb-8">
      <p className="text-xs font-semibold text-[#7c3aed] uppercase tracking-widest mb-4">{kicker}</p>
      {children}
    </div>
  );
}

function Card({ children, className = "" }) {
  return (
    <div className={`bg-[#0a0a1a] border border-white/10 rounded-2xl p-6 ${className}`}>
      {children}
    </div>
  );
}

function CollapseCard({ title, badge, children }) {
  const [open, setOpen] = useState(true);
  return (
    <Card>
      <button
        className="w-full flex items-center justify-between"
        onClick={() => setOpen((v) => !v)}
      >
        <h3 className="text-white font-semibold">{title}</h3>
        <div className="flex items-center gap-3">
          {badge && <span className="text-xs text-[#a1a1aa] px-2 py-1 rounded-full bg-white/5">{badge}</span>}
          <span className="text-[#a1a1aa] text-lg font-light">{open ? "−" : "+"}</span>
        </div>
      </button>
      {open && <div className="mt-4">{children}</div>}
    </Card>
  );
}

export default function AuditReport({ result, onClose }) {
  const report = result?.full_report;
  const summary = result?.summary;
  const impact = result?.impact;
  const roadmapRef = useRef(null);
  const [otherOptionsOpen, setOtherOptionsOpen] = useState(false);
  const [leakageMoreOpen, setLeakageMoreOpen] = useState(false);

  if (!report) {
    return (
      <div className="flex flex-col items-center justify-center py-32 gap-4">
        <div className="w-6 h-6 border-2 border-[#7c3aed] border-t-transparent rounded-full animate-spin" />
        <p className="text-[#a1a1aa]">Generating your report…</p>
      </div>
    );
  }

  const { as_is_analysis, prioritization, financial_model, risk_assessment, roadmap } = report;
  const visibleInitiatives = prioritization.initiatives.slice(0, 2);
  const renderedIssues = as_is_analysis.loss_rows.length + Math.min(as_is_analysis.manual_work_rows.length, 1);
  const totalBenefits = financial_model.benefits.reduce((s, r) => s + r.amount, 0);
  const totalInvestments = financial_model.investments.reduce((s, r) => s + r.amount, 0);
  const netBenefits = totalBenefits - totalInvestments;
  const maxFinancialValue = Math.max(totalBenefits, totalInvestments, Math.abs(netBenefits), 1);

  const currentRevenue = impact?.current?.revenue || summary?.monthly_revenue || 0;
  const revenueGain = impact?.gain?.revenue_gain || 0;
  const costSaving = impact?.gain?.cost_saving || 0;
  const totalGain = impact?.gain?.total || summary?.expected_gain || 0;
  const revenueLed = revenueGain > costSaving * 1.2;
  const efficiencyLed = costSaving > revenueGain * 1.2;
  const headlineValue = revenueLed ? `+${money(revenueGain)}` : efficiencyLed ? `${fmtHours(summary?.time_saved_hours || 0)}` : `+${money(totalGain)}`;
  const heroSummary = shortThesis(summary?.executive_thesis);

  const animatedGain = useAnimatedNumber(totalGain);
  const animatedBenefits = useAnimatedNumber(totalBenefits);
  const animatedInvestments = useAnimatedNumber(totalInvestments);
  const animatedNet = useAnimatedNumber(Math.abs(netBenefits));

  const benchmarkComparisons = useMemo(() => {
    return as_is_analysis.metrics
      .map((metric) => {
        const status = metric.gap?.toLowerCase().includes("below") || metric.gap?.toLowerCase().includes("slower") ? "behind"
          : metric.gap?.toLowerCase().includes("above") || metric.gap?.toLowerCase().includes("faster") ? "ahead" : "at";
        const cue = status === "behind" ? "Gap to close" : status === "ahead" ? "Ahead of peers" : "On par";
        return { ...metric, status, cue };
      })
      .sort((a, b) => {
        const score = { behind: 0, at: 1, ahead: 2 };
        return score[a.status] - score[b.status];
      })
      .slice(0, 2);
  }, [as_is_analysis.metrics]);

  const priorityView = useMemo(() => {
    return [...visibleInitiatives]
      .sort((a, b) => a.priority_rank - b.priority_rank)
      .map((initiative) => {
        const monthlyImpact = Math.max(initiative.impact, 1);
        const estimatedPayback = effortCost[initiative.effort] / monthlyImpact;
        return { ...initiative, monthlyImpact, estimatedPayback, displayImpact: initiative.impact >= 15000 ? "High" : initiative.impact >= 5000 ? "Medium" : "Focused" };
      });
  }, [visibleInitiatives]);

  const leakageRows = useMemo(() => {
    const rows = [
      ...as_is_analysis.loss_rows.map((loss) => ({ title: loss.label, description: loss.formula, amount: loss.amount, kind: "value" })),
      ...as_is_analysis.manual_work_rows.slice(0, 1).map((work) => ({ title: "Manual routine work", description: `${work.hours_per_month.toFixed(0)} hours per month are still spent on repetitive admin work.`, amount: work.cost_per_month, kind: "efficiency" })),
    ].filter((row) => row.amount > 0).sort((a, b) => b.amount - a.amount);
    return rows.map((row, idx) => ({ ...row, color: idx === 0 ? "border-red-500/30 bg-red-500/5" : idx === 1 ? "border-amber-500/30 bg-amber-500/5" : "border-blue-500/30 bg-blue-500/5" }));
  }, [as_is_analysis]);

  const topRisks = useMemo(() => {
    const score = { Low: 1, Medium: 2, High: 3 };
    return [...risk_assessment.risks]
      .sort((a, b) => score[b.impact] + score[b.probability] - (score[a.impact] + score[a.probability]))
      .slice(0, 4);
  }, [risk_assessment.risks]);

  const leadingOption = priorityView[0];
  const supportingOptions = priorityView.slice(1, 2);

  const bestChoiceReasons = useMemo(() => {
    if (!leadingOption?.priority_reason) return [];
    return leadingOption.priority_reason.split(/[.;]/).map((s) => s.trim()).filter(Boolean).slice(1, 3);
  }, [leadingOption]);

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#7c3aed]/10 text-[#a78bfa] text-xs font-medium border border-[#7c3aed]/20 mb-3">
            AI Opportunity Diagnostic Report
          </span>
          <h1 className="text-3xl md:text-4xl font-bold text-white">
            <span className="text-[#22c55e]">+{fmt(animatedGain)}/mo</span> potential
          </h1>
          {heroSummary && <p className="text-[#a1a1aa] mt-2 max-w-lg">{heroSummary}</p>}
        </div>
        {onClose && (
          <button onClick={onClose} className="text-[#a1a1aa] hover:text-white text-2xl leading-none ml-4">✕</button>
        )}
      </div>

      {/* Executive metrics */}
      <div className="grid grid-cols-3 gap-3 mb-8">
        {[
          { label: "Monthly impact", value: headlineValue },
          { label: "Payback", value: financial_model.kpis.find((k) => k.label.includes("Payback"))?.value || "N/A" },
          { label: "Start here", value: leadingOption?.title || summary?.best_action || "Priority action" },
        ].map((m) => (
          <div key={m.label} className="bg-[#0a0a1a] border border-white/10 rounded-xl p-4">
            <p className="text-[#a1a1aa] text-xs mb-1">{m.label}</p>
            <p className="text-white font-semibold text-sm truncate">{m.value}</p>
          </div>
        ))}
      </div>

      <button
        onClick={() => roadmapRef.current?.scrollIntoView({ behavior: "smooth" })}
        className="w-full mb-8 px-6 py-3 rounded-xl bg-[#7c3aed] text-white font-semibold hover:bg-[#6d28d9] transition-all"
      >
        Jump to launch plan
      </button>

      {/* 2. Problem – Value leakage */}
      <Section kicker="2. Problem">
        <CollapseCard title="Value leakage" badge={`${renderedIssues} issues`}>
          <div className="space-y-3">
            {leakageRows.slice(0, 1).map((row, idx) => (
              <div key={idx} className={`p-4 rounded-xl border ${row.color}`}>
                <div className="flex items-start justify-between gap-4 mb-2">
                  <div>
                    <span className="text-xs text-[#a1a1aa] font-medium uppercase tracking-wide">Main issue</span>
                    <h4 className="text-white font-semibold mt-1">{row.title}</h4>
                  </div>
                  <p className="text-white font-bold whitespace-nowrap">{money(row.amount)}/mo</p>
                </div>
                <p className="text-[#a1a1aa] text-sm">{row.description}</p>
              </div>
            ))}
            {leakageRows.length > 1 && (
              <div>
                <button
                  type="button"
                  onClick={() => setLeakageMoreOpen((v) => !v)}
                  className="flex items-center gap-2 text-[#a1a1aa] text-sm hover:text-white transition-colors"
                >
                  <span>Other issues ({leakageRows.length - 1})</span>
                  <span className="text-lg font-light">{leakageMoreOpen ? "−" : "+"}</span>
                </button>
                {leakageMoreOpen && (
                  <div className="mt-3 space-y-2">
                    {leakageRows.slice(1).map((row, idx) => (
                      <div key={idx} className={`p-3 rounded-xl border ${row.color} flex items-center justify-between gap-4`}>
                        <div>
                          <p className="text-white text-sm font-semibold">{row.title}</p>
                          <p className="text-[#a1a1aa] text-xs">{row.description}</p>
                        </div>
                        <p className="text-white text-sm font-bold whitespace-nowrap">{money(row.amount)}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </CollapseCard>
      </Section>

      {/* 3. Solution – Best move */}
      <Section kicker="3. Solution">
        <CollapseCard title="Best move" badge={`${visibleInitiatives.length} options`}>
          {leadingOption && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl border border-[#7c3aed]/30 bg-[#7c3aed]/5">
                <span className="text-xs text-[#7c3aed] font-semibold uppercase tracking-wide">Best choice</span>
                <div className="flex items-start justify-between gap-4 mt-2">
                  <h4 className="text-white font-semibold">{leadingOption.title}</h4>
                  <p className="text-[#22c55e] font-bold whitespace-nowrap">+{money(leadingOption.impact)}/mo</p>
                </div>
                {bestChoiceReasons.length > 0 && (
                  <ul className="mt-3 space-y-1">
                    {bestChoiceReasons.map((r, i) => (
                      <li key={i} className="text-[#a1a1aa] text-sm flex gap-2">
                        <span className="text-[#7c3aed]">·</span>{r}
                      </li>
                    ))}
                  </ul>
                )}
                <div className="flex gap-2 mt-3">
                  <span className="text-xs px-2 py-1 rounded-full bg-white/5 text-[#a1a1aa]">{leadingOption.effort} effort</span>
                  <span className="text-xs px-2 py-1 rounded-full bg-[#7c3aed]/20 text-[#a78bfa]">Start here</span>
                </div>
              </div>

              {supportingOptions.length > 0 && (
                <div>
                  <button
                    type="button"
                    onClick={() => setOtherOptionsOpen((v) => !v)}
                    className="flex items-center gap-2 text-[#a1a1aa] text-sm hover:text-white transition-colors"
                  >
                    <span>Other options ({supportingOptions.length})</span>
                    <span className="text-lg font-light">{otherOptionsOpen ? "−" : "+"}</span>
                  </button>
                  {otherOptionsOpen && (
                    <div className="mt-3 space-y-2">
                      {supportingOptions.map((initiative, idx) => (
                        <div key={initiative.id} className="p-3 rounded-xl border border-white/10 flex items-center justify-between gap-4">
                          <div>
                            <p className="text-white text-sm font-semibold">{idx + 2}. {initiative.title}</p>
                            <p className="text-[#a1a1aa] text-xs">{initiative.priority_reason}</p>
                          </div>
                          <p className="text-[#22c55e] text-sm font-bold whitespace-nowrap">+{money(initiative.impact)}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </CollapseCard>
      </Section>

      {/* 4. Benchmark */}
      <Section kicker="4. Benchmark">
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold">Why this move</h3>
            <span className="text-xs text-[#a1a1aa]">Current vs leader</span>
          </div>
          <div className="space-y-4">
            {benchmarkComparisons.map((metric, idx) => (
              <div key={idx} className="border-t border-white/5 pt-4 first:border-0 first:pt-0">
                <div className="flex items-start justify-between gap-4 mb-1">
                  <p className="text-white text-sm font-semibold">{metric.label}</p>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${metric.status === "behind" ? "bg-red-500/10 text-red-400" : metric.status === "ahead" ? "bg-green-500/10 text-green-400" : "bg-white/5 text-[#a1a1aa]"}`}>
                    {metric.cue}
                  </span>
                </div>
                <p className="text-[#a1a1aa] text-xs mb-2">{metric.gap || "Observed level recorded"}</p>
                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <p className="text-[#a1a1aa] text-xs">Current</p>
                    <p className="text-white text-sm font-bold">{metric.value}</p>
                  </div>
                  <span className="text-[#a1a1aa]">→</span>
                  <div className="text-center">
                    <p className="text-[#a1a1aa] text-xs">Leader</p>
                    <p className="text-[#22c55e] text-sm font-bold">{metric.benchmark || "N/A"}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </Section>

      {/* 5. Plan – Roadmap */}
      <Section kicker="5. Plan">
        <div ref={roadmapRef} className="space-y-3">
          <div className="flex items-baseline justify-between mb-2">
            <h3 className="text-white font-semibold">Launch plan</h3>
            <p className="text-[#a1a1aa] text-sm">Pilot in days, not months.</p>
          </div>
          {roadmap.phases.map((phase, idx) => (
            <div key={idx} className={`p-4 rounded-xl border ${idx === 0 ? "border-[#7c3aed]/40 bg-[#7c3aed]/5" : "border-white/10 bg-white/5"}`}>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    {idx === 0 && <span className="text-xs px-2 py-0.5 rounded-full bg-[#7c3aed]/20 text-[#a78bfa]">Recommended first</span>}
                    <span className="text-xs text-[#a1a1aa]">{phase.timeline}</span>
                  </div>
                  <h4 className="text-white font-semibold">{phase.title}</h4>
                  <p className="text-[#a1a1aa] text-sm mt-1">{phase.description}</p>
                </div>
              </div>
              {phase.deliverables?.length > 0 && (
                <ul className="mt-3 space-y-1">
                  {phase.deliverables.slice(0, 3).map((d, i) => (
                    <li key={i} className="text-[#a1a1aa] text-xs flex gap-2">
                      <span className="text-[#7c3aed]">·</span>{d}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
          {report.recommended_solution?.technical_requirements?.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-2">
              <span className="text-xs text-[#a1a1aa] mr-1">What we need from you:</span>
              {report.recommended_solution.technical_requirements.slice(0, 3).map((item, idx) => (
                <span key={idx} className="text-xs px-2 py-1 rounded-full bg-white/5 border border-white/10 text-[#a1a1aa]">{item}</span>
              ))}
            </div>
          )}
        </div>
      </Section>

      {/* 6. ROI */}
      <Section kicker="6. ROI">
        <CollapseCard
          title="ROI snapshot"
          badge={`${financial_model.kpis.find((k) => k.label.includes("ROI"))?.value || "N/A"} ROI`}
        >
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="text-[#a1a1aa] text-xs mb-1">Year-one upside</p>
                <p className="text-white font-bold text-lg">{money(animatedBenefits)}</p>
              </div>
              <div>
                <p className="text-[#a1a1aa] text-xs mb-1">Payback</p>
                <p className="text-white font-bold text-lg">{financial_model.kpis.find((k) => k.label.includes("Payback"))?.value || "N/A"}</p>
              </div>
            </div>
            <div className="space-y-2">
              {[
                { label: "Required investment", value: animatedInvestments, raw: totalInvestments, color: "bg-red-400" },
                { label: "Year-one return", value: animatedBenefits, raw: totalBenefits, color: "bg-green-400" },
                { label: "Net value", value: animatedNet, raw: Math.abs(netBenefits), color: "bg-[#f59e0b]" },
              ].map((row) => (
                <div key={row.label} className="flex items-center gap-3">
                  <span className="text-[#a1a1aa] text-xs w-32 shrink-0">{row.label}</span>
                  <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div className={`h-full ${row.color} rounded-full transition-all duration-700`} style={{ width: `${Math.max(8, (row.raw / maxFinancialValue) * 100)}%` }} />
                  </div>
                  <span className="text-white text-xs font-semibold w-16 text-right">{netBenefits < 0 && row.label === "Net value" ? `-${money(row.value)}` : money(row.value)}</span>
                </div>
              ))}
            </div>
            <p className="text-[#71717a] text-xs">{money(totalGain)}/month expected impact</p>
          </div>
        </CollapseCard>
      </Section>

      {/* 7. Risks */}
      {risk_assessment.risks.length > 0 && (
        <Section kicker="7. Risk">
          <CollapseCard title="Key risks" badge={`${risk_assessment.risks.length} risks`}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {topRisks.map((risk, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-white/5 border border-white/10">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <p className="text-white text-sm font-semibold">{risk.title}</p>
                    <span className={`text-xs px-1.5 py-0.5 rounded shrink-0 ${risk.impact === "High" ? "bg-red-500/20 text-red-400" : risk.impact === "Medium" ? "bg-amber-500/20 text-amber-400" : "bg-white/10 text-[#a1a1aa]"}`}>
                      {risk.impact}
                    </span>
                  </div>
                  <p className="text-[#a1a1aa] text-xs">{risk.mitigation}</p>
                </div>
              ))}
            </div>
          </CollapseCard>
        </Section>
      )}

      {/* 8. CTA */}
      <Section kicker="8. Decision">
        <div className="p-6 rounded-2xl border border-[#7c3aed]/30 bg-[#7c3aed]/5 text-center">
          <p className="text-xs text-[#a78bfa] font-semibold uppercase tracking-widest mb-2">Decision</p>
          <h2 className="text-white text-2xl font-bold mb-4">Book a Call</h2>
          <a
            href="/contact"
            className="inline-block px-8 py-3 rounded-xl bg-[#7c3aed] text-white font-semibold hover:bg-[#6d28d9] transition-all"
          >
            Book a Call
          </a>
          <div className="mt-4">
            <button onClick={onClose} className="text-[#a1a1aa] text-sm hover:text-white transition-colors">
              Start over
            </button>
          </div>
        </div>
      </Section>
    </div>
  );
}
