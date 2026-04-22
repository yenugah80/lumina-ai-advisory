"use client";

import { useEffect, useMemo, useState } from "react";
import {
  BUSINESS_MODELS,
  CONNECTABLE_OPTIONS,
  CUSTOMER_CHANNELS,
  DELAY_BUCKETS,
  GOALS_OPTIONS,
  GROWTH_CHANNELS,
  INDUSTRIES,
  ROLES,
  STEPS,
  STRUCTURED_LEVELS,
  TEAM_SIZES,
  TIME_BUCKETS,
  classifyArchetype,
  getFrictionFields,
  getRevenueFields,
  getSystemsOptions,
  getWorkflows,
  getWorkloadLabels,
} from "@/lib/auditData";
import AuditReport from "./AuditReport";

const EMPTY_FORM = {
  business: { industry: "", business_model: "", team_size: "", user_role: "", primary_growth_channel: "", main_customer_channel: "" },
  revenue: { clients_per_month: 0, avg_check: 0, conversion_rate: 0, monthly_revenue: 0, response_time: "", followups_per_lead: "", unanswered_leads: "", booking_confirmation_time: "", doc_processing_volume: 0, order_exception_rate: "" },
  activities: [],
  tasks: [],
  decision_tasks: [],
  data: { systems: [], history_available: null, messages_available: null, documents_available: null, system_of_record_exists: null, integration_level: "partial", structured_level: "", connectable: "" },
  problems: [],
  goals: [],
};

const DEFAULT_DETAIL = { source: "", next_step: "", owner: "manager", volume_per_month: 100, time_bucket: "1to5", delay_bucket: "minutes" };

const TIME_MAP = { lt1: 0.5, "1to5": 3, "5to15": 10, "15plus": 20 };
const RATE_MAP = { founder: 50, manager: 25, sales_team: 20, support_team: 15, ops_team: 25 };

function inputPlaceholder(label) {
  const lower = label.toLowerCase();
  if (lower.includes("(%)") || lower.includes("rate")) return "18";
  if (lower.includes("($)") || lower.includes("revenue") || lower.includes("value") || lower.includes("profit") || lower.includes("commission") || lower.includes("fee")) return "2500";
  if (lower.includes("month")) return "120";
  if (lower.includes("documents")) return "300";
  return "25";
}

function formatWorkflowOptionLabel(label) {
  if (label === "Mixed") return "Multiple sources";
  if (label === "Route") return "Assign next owner";
  if (label === "Handoff") return "Hand off";
  if (label === "Close") return "Close case";
  return label;
}

function formatSystemLabel(label) {
  if (label === "CRM") return "CRM or pipeline tool";
  if (label === "Docs") return "Shared docs";
  if (label === "Database") return "Database or back-office system";
  if (label === "Portal") return "Portal or form";
  if (label === "Mixed") return "Multiple channels";
  if (label === "Call system") return "Phone or call system";
  return label;
}

const hasPercentSuffix = (label) => label.includes("(%)");

export default function AuditForm() {
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [selectedWorkflows, setSelectedWorkflows] = useState([]);
  const [workflowDetails, setWorkflowDetails] = useState({});
  const [form, setForm] = useState(EMPTY_FORM);

  const archetype = classifyArchetype(form.business.industry, form.business.business_model, form.business.primary_growth_channel);
  const revenueFields = getRevenueFields(form.business.industry, archetype);
  const frictionFields = getFrictionFields(form.business.industry, archetype);
  const workflows = getWorkflows(form.business.industry, archetype);
  const primaryWorkflowId = selectedWorkflows[0] || "";
  const systemsOptions = useMemo(() => {
    if (!primaryWorkflowId) return getSystemsOptions(form.business.industry);
    return getSystemsOptions(form.business.industry, primaryWorkflowId);
  }, [form.business.industry, primaryWorkflowId]);

  useEffect(() => {
    setForm((prev) => ({ ...prev, revenue: { ...EMPTY_FORM.revenue } }));
  }, [archetype]);

  useEffect(() => {
    setSelectedWorkflows([]);
    setWorkflowDetails({});
  }, [form.business.industry, archetype]);

  const updateBusiness = (key, value) => setForm((prev) => ({ ...prev, business: { ...prev.business, [key]: value } }));
  const updateRevenue = (key, value) => setForm((prev) => ({ ...prev, revenue: { ...prev.revenue, [key]: value } }));
  const updateData = (key, value) => setForm((prev) => ({ ...prev, data: { ...prev.data, [key]: value } }));

  const canProceed = () => {
    if (step === 0) return !!form.business.industry && !!form.business.business_model && !!form.business.team_size && !!form.business.primary_growth_channel && !!form.business.main_customer_channel;
    if (step === 1) {
      const common = form.revenue.clients_per_month > 0 && form.revenue.conversion_rate > 0 && form.revenue.avg_check > 0;
      if (!common) return false;
      return frictionFields.every((field) => {
        const value = form.revenue[field.key];
        return field.kind === "number" ? Number(value || 0) > 0 : !!value;
      });
    }
    if (step === 2) return selectedWorkflows.length === 1 && selectedWorkflows.every((id) => { const d = workflowDetails[id]; return d && d.source && d.next_step && d.owner; });
    if (step === 3) return selectedWorkflows.length > 0 && selectedWorkflows.every((id) => { const d = workflowDetails[id]; return d && d.volume_per_month > 0 && d.time_bucket && d.delay_bucket; });
    if (step === 4) return form.data.systems.length > 0 && !!form.data.structured_level && !!form.data.connectable && form.goals.length > 0;
    return true;
  };

  const toggleWorkflow = (id) => {
    setSelectedWorkflows((prev) => (prev[0] === id ? [] : [id]));
    if (!workflowDetails[id]) setWorkflowDetails((prev) => ({ ...prev, [id]: { ...DEFAULT_DETAIL } }));
  };

  const updateDetail = (id, key, value) => setWorkflowDetails((prev) => ({ ...prev, [id]: { ...prev[id], [key]: value } }));

  const runAnalysis = async () => {
    const tasks = selectedWorkflows.flatMap((id) => {
      const wf = workflows.find((item) => item.id === id);
      const d = workflowDetails[id];
      if (!wf || !d) return [];
      return [{
        workflow_id: id,
        task_type: wf.task_type,
        activity: wf.activity,
        time_per_task_min: TIME_MAP[d.time_bucket] || 3,
        frequency_per_day: (d.volume_per_month || 0) / 30,
        role: d.owner,
        salary_monthly: (RATE_MAP[d.owner] || 25) * 160,
        repeatability: 0.85,
        variability: 0.3,
        data_type: wf.data_type,
        criticality: d.delay_bucket === "days" ? "client_loss" : d.delay_bucket === "hours" ? "revenue_loss" : "delay",
        delay_bucket: d.delay_bucket,
      }];
    });

    const cleanedRevenue = {
      clients_per_month: form.revenue.clients_per_month || 0,
      avg_check: form.revenue.avg_check || 0,
      conversion_rate: form.revenue.conversion_rate || 0,
      monthly_revenue: form.revenue.monthly_revenue || 0,
      response_time: form.revenue.response_time || null,
      followups_per_lead: form.revenue.followups_per_lead || null,
      unanswered_leads: form.revenue.unanswered_leads || null,
      booking_confirmation_time: form.revenue.booking_confirmation_time || null,
      doc_processing_volume: form.revenue.doc_processing_volume || null,
      order_exception_rate: form.revenue.order_exception_rate || null,
    };

    const finalForm = {
      ...form,
      revenue: cleanedRevenue,
      activities: [...new Set(selectedWorkflows.map((id) => workflows.find((item) => item.id === id)?.activity || "").filter(Boolean))],
      tasks,
      data: {
        ...form.data,
        messages_available: !!form.business.main_customer_channel,
        documents_available: selectedWorkflows.some((id) => { const wf = workflows.find((item) => item.id === id); return wf?.data_type === "documents"; }),
        history_available: form.data.structured_level === "yes" ? true : form.data.structured_level === "no" ? false : null,
        system_of_record_exists: form.data.connectable === "yes" ? true : form.data.connectable === "no" ? false : null,
        integration_level: form.data.connectable === "yes" ? "api" : form.data.connectable === "no" ? "none" : "partial",
      },
    };

    setLoading(true);
    setError("");
    try {
      const sessionRes = await fetch("/api/audit/sessions", { method: "POST", headers: { "Content-Type": "application/json" } });
      if (!sessionRes.ok) throw new Error("Failed to create session");
      const session = await sessionRes.json();

      await fetch(`/api/audit/sessions/${session.id}/form`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(finalForm),
      });

      const analyzeRes = await fetch(`/api/audit/sessions/${session.id}/analyze`, { method: "POST" });
      if (!analyzeRes.ok) throw new Error("Analysis failed");
      const analyzed = await analyzeRes.json();
      setResult(analyzed.analysis_result);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setResult(null);
    setStep(0);
    setForm(EMPTY_FORM);
    setSelectedWorkflows([]);
    setWorkflowDetails({});
    setError("");
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-32 gap-8">
        <div className="relative w-20 h-20">
          <div className="absolute inset-0 rounded-full border-2 border-[#7c3aed]/30 animate-ping" />
          <div className="absolute inset-2 rounded-full bg-[#7c3aed]/20 animate-pulse" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-3 h-3 rounded-full bg-[#7c3aed]" />
          </div>
        </div>
        <div className="text-center">
          <p className="text-white font-semibold text-lg mb-1">Building your workflow case</p>
          <p className="text-[#a1a1aa] text-sm">Scoring workflows, sizing economics, ranking solutions…</p>
        </div>
      </div>
    );
  }

  if (result?.full_report) {
    return <AuditReport result={result} onClose={reset} />;
  }

  const currentStep = STEPS[step];
  const progress = Math.round(((step + 1) / STEPS.length) * 100);

  return (
    <div className="max-w-3xl mx-auto">
      {/* Step header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <p className="text-[#7c3aed] text-sm font-medium mb-1">Step {step + 1} of {STEPS.length}</p>
          <h2 className="text-2xl font-bold text-white">{currentStep.title}</h2>
          <p className="text-[#a1a1aa] text-sm mt-1">{currentStep.subtitle}</p>
        </div>
        <div className="text-right shrink-0 ml-4">
          <p className="text-[#a1a1aa] text-xs mb-1">Progress</p>
          <p className="text-2xl font-bold text-white">{progress}%</p>
        </div>
      </div>

      {/* Progress bar */}
      <div className="flex gap-1.5 mb-8">
        {STEPS.map((_, idx) => (
          <div key={idx} className={`h-1 flex-1 rounded-full transition-all duration-300 ${idx <= step ? "bg-[#7c3aed]" : "bg-white/10"}`} />
        ))}
      </div>

      {/* Form panel */}
      <div className="bg-[#0a0a1a] border border-white/10 rounded-2xl p-6 md:p-8">

        {/* Step 0 – Business snapshot */}
        {step === 0 && (
          <div className="space-y-8">
            <div>
              <p className="text-xs font-semibold text-[#a1a1aa] uppercase tracking-widest mb-4">Company</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[["Industry", "industry", INDUSTRIES], ["Business model", "business_model", BUSINESS_MODELS], ["Team size", "team_size", TEAM_SIZES]].map(([label, key, opts]) => (
                  <label key={key} className="flex flex-col gap-1.5">
                    <span className="text-sm text-[#a1a1aa]">{label}</span>
                    <select
                      value={form.business[key]}
                      onChange={(e) => updateBusiness(key, e.target.value)}
                      className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#7c3aed] transition-colors"
                    >
                      <option value="">Select</option>
                      {opts.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                    </select>
                  </label>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#a1a1aa] uppercase tracking-widest mb-4">How new business starts</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="text-sm text-[#a1a1aa]">Where does most new business come from?</span>
                  <select
                    value={form.business.primary_growth_channel}
                    onChange={(e) => updateBusiness("primary_growth_channel", e.target.value)}
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#7c3aed] transition-colors"
                  >
                    <option value="">Select</option>
                    {GROWTH_CHANNELS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                  </select>
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-sm text-[#a1a1aa]">Main customer interaction channel</span>
                  <select
                    value={form.business.main_customer_channel}
                    onChange={(e) => updateBusiness("main_customer_channel", e.target.value)}
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#7c3aed] transition-colors"
                  >
                    <option value="">Select</option>
                    {CUSTOMER_CHANNELS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                  </select>
                </label>
              </div>
            </div>
          </div>
        )}

        {/* Step 1 – Revenue and flow */}
        {step === 1 && (
          <div className="space-y-8">
            <div>
              <p className="text-xs font-semibold text-[#a1a1aa] uppercase tracking-widest mb-1">Revenue flow</p>
              <p className="text-[#71717a] text-sm mb-4">{revenueFields.intro || "Use one typical month of this flow."}</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="text-sm text-[#a1a1aa]">{revenueFields.volume}</span>
                  <input
                    type="number" min="0" placeholder={inputPlaceholder(revenueFields.volume)}
                    value={form.revenue.clients_per_month || ""}
                    onChange={(e) => updateRevenue("clients_per_month", e.target.value === "" ? 0 : Math.max(0, Number(e.target.value)))}
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#7c3aed] transition-colors"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-sm text-[#a1a1aa]">{revenueFields.conversion}</span>
                  <div className="relative">
                    <input
                      type="number" step="0.01" min="0" max="100" placeholder={inputPlaceholder(revenueFields.conversion)}
                      value={form.revenue.conversion_rate ? form.revenue.conversion_rate * 100 : ""}
                      onChange={(e) => updateRevenue("conversion_rate", e.target.value === "" ? 0 : Math.min(100, Math.max(0, Number(e.target.value))) / 100)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 pr-8 text-white text-sm focus:outline-none focus:border-[#7c3aed] transition-colors"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[#a1a1aa] text-sm">%</span>
                  </div>
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-sm text-[#a1a1aa]">{revenueFields.avg}</span>
                  <input
                    type="number" min="0" placeholder={inputPlaceholder(revenueFields.avg)}
                    value={form.revenue.avg_check || ""}
                    onChange={(e) => updateRevenue("avg_check", e.target.value === "" ? 0 : Math.max(0, Number(e.target.value)))}
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#7c3aed] transition-colors"
                  />
                </label>
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#a1a1aa] uppercase tracking-widest mb-4">What slows this flow down</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {frictionFields.map((field) => (
                  <label key={field.key} className="flex flex-col gap-1.5">
                    <span className="text-sm text-[#a1a1aa]">{field.label}</span>
                    {field.kind === "select" ? (
                      <select
                        value={form.revenue[field.key] || ""}
                        onChange={(e) => updateRevenue(field.key, e.target.value)}
                        className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#7c3aed] transition-colors"
                      >
                        <option value="">Select</option>
                        {(field.options || []).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                      </select>
                    ) : hasPercentSuffix(field.label) ? (
                      <div className="relative">
                        <input
                          type="number" min="0" max="100" placeholder={inputPlaceholder(field.label)}
                          value={form.revenue[field.key] || ""}
                          onChange={(e) => updateRevenue(field.key, e.target.value === "" ? 0 : Math.max(0, Number(e.target.value)))}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 pr-8 text-white text-sm focus:outline-none focus:border-[#7c3aed] transition-colors"
                        />
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[#a1a1aa] text-sm">%</span>
                      </div>
                    ) : (
                      <input
                        type="number" min="0" placeholder={inputPlaceholder(field.label)}
                        value={form.revenue[field.key] || ""}
                        onChange={(e) => updateRevenue(field.key, e.target.value === "" ? 0 : Math.max(0, Number(e.target.value)))}
                        className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#7c3aed] transition-colors"
                      />
                    )}
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 2 – Core workflows */}
        {step === 2 && (
          <div className="space-y-6">
            <div>
              <p className="text-xs font-semibold text-[#a1a1aa] uppercase tracking-widest mb-1">Primary workflow</p>
              <p className="text-[#71717a] text-sm mb-4">
                {workflows.length > 0 ? "Pick the one workflow hurting value most right now." : "Select an industry first."}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {workflows.map((wf) => (
                  <button
                    key={wf.id}
                    type="button"
                    onClick={() => toggleWorkflow(wf.id)}
                    className={`text-left p-4 rounded-xl border transition-all ${
                      selectedWorkflows.includes(wf.id)
                        ? "border-[#7c3aed] bg-[#7c3aed]/10"
                        : "border-white/10 bg-white/5 hover:border-white/20"
                    }`}
                  >
                    <p className="text-white font-semibold text-sm mb-1">{wf.title}</p>
                    <p className="text-[#a1a1aa] text-xs">{wf.desc}</p>
                  </button>
                ))}
              </div>
              <p className="text-[#71717a] text-xs mt-3">
                {primaryWorkflowId ? "✓ Primary workflow selected" : "Choose 1 workflow"}
              </p>
            </div>

            {selectedWorkflows.map((id) => {
              const wf = workflows.find((item) => item.id === id);
              const detail = workflowDetails[id] || DEFAULT_DETAIL;
              if (!wf) return null;
              return (
                <div key={id} className="border-t border-white/10 pt-6">
                  <p className="text-xs font-semibold text-[#a1a1aa] uppercase tracking-widest mb-4">Workflow: {wf.title}</p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {wf.details.map((field) => (
                      <label key={field.key} className="flex flex-col gap-1.5">
                        <span className="text-sm text-[#a1a1aa]">{field.label}</span>
                        <select
                          value={detail[field.key] || ""}
                          onChange={(e) => updateDetail(id, field.key, e.target.value)}
                          className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#7c3aed] transition-colors"
                        >
                          <option value="">Select</option>
                          {field.options.map(([v, l]) => <option key={v} value={v}>{formatWorkflowOptionLabel(l)}</option>)}
                        </select>
                      </label>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Step 3 – Workload */}
        {step === 3 && selectedWorkflows.map((id) => {
          const wf = workflows.find((item) => item.id === id);
          const detail = workflowDetails[id];
          const labels = getWorkloadLabels(form.business.industry, id, archetype);
          if (!wf || !detail) return null;
          return (
            <div key={id} className="space-y-6">
              <div>
                <p className="text-white font-semibold mb-1">{wf.title}</p>
                <p className="text-[#a1a1aa] text-sm mb-1">{wf.desc}</p>
                <p className="text-[#71717a] text-xs">{ROLES.find((r) => r[0] === detail.owner)?.[1] || detail.owner}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="text-sm text-[#a1a1aa]">{labels.volume}</span>
                  <input
                    type="number" min="0" placeholder={inputPlaceholder(labels.volume)}
                    value={detail.volume_per_month || ""}
                    onChange={(e) => updateDetail(id, "volume_per_month", e.target.value === "" ? 0 : Math.max(0, Number(e.target.value)))}
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#7c3aed] transition-colors"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-sm text-[#a1a1aa]">{labels.time}</span>
                  <select
                    value={detail.time_bucket}
                    onChange={(e) => updateDetail(id, "time_bucket", e.target.value)}
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#7c3aed] transition-colors"
                  >
                    {TIME_BUCKETS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                  </select>
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-sm text-[#a1a1aa]">Who does most of this work?</span>
                  <select
                    value={detail.owner}
                    onChange={(e) => updateDetail(id, "owner", e.target.value)}
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#7c3aed] transition-colors"
                  >
                    {ROLES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                  </select>
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-sm text-[#a1a1aa]">{labels.speed}</span>
                  <select
                    value={detail.delay_bucket}
                    onChange={(e) => updateDetail(id, "delay_bucket", e.target.value)}
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#7c3aed] transition-colors"
                  >
                    {DELAY_BUCKETS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                  </select>
                </label>
              </div>
            </div>
          );
        })}

        {/* Step 4 – Systems and goal */}
        {step === 4 && (
          <div className="space-y-8">
            <div>
              <p className="text-xs font-semibold text-[#a1a1aa] uppercase tracking-widest mb-1">Systems</p>
              <p className="text-[#71717a] text-sm mb-4">Pick the main systems used in this workflow.</p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {systemsOptions.map(([v, l]) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => updateData("systems", form.data.systems.includes(v) ? form.data.systems.filter((s) => s !== v) : [...form.data.systems, v])}
                    className={`text-left p-3 rounded-xl border transition-all ${
                      form.data.systems.includes(v)
                        ? "border-[#7c3aed] bg-[#7c3aed]/10"
                        : "border-white/10 bg-white/5 hover:border-white/20"
                    }`}
                  >
                    <p className="text-white text-sm font-medium">{formatSystemLabel(l)}</p>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-[#a1a1aa] uppercase tracking-widest mb-4">Readiness</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="text-sm text-[#a1a1aa]">Is the workflow data structured and consistent?</span>
                  <select
                    value={form.data.structured_level}
                    onChange={(e) => updateData("structured_level", e.target.value)}
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#7c3aed] transition-colors"
                  >
                    <option value="">Select</option>
                    {STRUCTURED_LEVELS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                  </select>
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-sm text-[#a1a1aa]">Can these systems be connected?</span>
                  <select
                    value={form.data.connectable}
                    onChange={(e) => updateData("connectable", e.target.value)}
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#7c3aed] transition-colors"
                  >
                    <option value="">Select</option>
                    {CONNECTABLE_OPTIONS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                  </select>
                </label>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-[#a1a1aa] uppercase tracking-widest mb-4">Priority</p>
              <div className="grid grid-cols-2 gap-3">
                {GOALS_OPTIONS.map(([v, l]) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setForm({ ...form, goals: [v] })}
                    className={`text-left p-4 rounded-xl border transition-all ${
                      form.goals.includes(v)
                        ? "border-[#f59e0b] bg-[#f59e0b]/10"
                        : "border-white/10 bg-white/5 hover:border-white/20"
                    }`}
                  >
                    <p className="text-white text-sm font-medium">{l}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Error message */}
      {error && (
        <div className="mt-4 p-4 rounded-xl bg-red-500/10 border border-red-500/20">
          <p className="text-red-400 text-sm">{error}</p>
        </div>
      )}

      {/* Navigation */}
      <div className="flex items-center justify-between mt-6">
        {step > 0 ? (
          <button
            onClick={() => setStep(step - 1)}
            className="px-6 py-3 rounded-xl border border-white/10 text-[#a1a1aa] text-sm hover:border-white/20 hover:text-white transition-all"
          >
            Back
          </button>
        ) : <div />}

        {step < STEPS.length - 1 ? (
          <button
            onClick={() => canProceed() && setStep(step + 1)}
            disabled={!canProceed()}
            className="px-8 py-3 rounded-xl bg-[#7c3aed] text-white text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#6d28d9] transition-all"
          >
            Continue
          </button>
        ) : (
          <button
            onClick={runAnalysis}
            disabled={!canProceed()}
            className="px-8 py-3 rounded-xl bg-linear-to-r from-[#7c3aed] to-[#f59e0b] text-white text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-90 transition-all"
          >
            Run full analysis
          </button>
        )}
      </div>
    </div>
  );
}
