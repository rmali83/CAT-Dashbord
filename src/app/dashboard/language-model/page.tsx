"use client";

import React, { useState } from "react";

export default function LanguageModelPage() {
  const [tone, setTone] = useState("neutral");
  const [audience, setAudience] = useState("general");
  const [description, setDescription] = useState(
    "Weglot is a website translation solution that helps businesses reach a global audience. We provide fast, high-quality translations with a focus on user experience and SEO optimization."
  );
  const [instructions, setInstructions] = useState(
    "Always use the metric system.\nKeep slogans and brand names in English.\nUse gender-neutral pronouns in French.\nMaintain a professional but approachable tone."
  );
  const [modelStatus, setModelStatus] = useState<"ready" | "learning">("ready");

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="h-[60px] flex items-center justify-between px-6 border-b border-border bg-white shrink-0">
        <div className="flex items-center gap-3">
          <h1 className="!text-[18px] font-bold text-navy">AI Language Model</h1>
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold ${
              modelStatus === "ready"
                ? "bg-green-50 text-green-600"
                : "bg-amber-50 text-amber-600"
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                modelStatus === "ready" ? "bg-green-400" : "bg-amber-400 animate-pulse"
              }`}
            />
            {modelStatus === "ready" ? "Model Ready" : "Learning..."}
          </span>
        </div>
        <button
          onClick={() => {
            setModelStatus("learning");
            setTimeout(() => setModelStatus("ready"), 3000);
          }}
          className="px-4 py-2 text-[13px] font-medium bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
        >
          Retrain Model
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-3xl mx-auto px-6 py-8 space-y-8">
          {/* Identity Profile */}
          <div className="bg-white rounded-xl border border-border p-6">
            <div className="flex items-center gap-2 mb-5">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary">
                <path d="M12 2a4 4 0 0 0-4 4v2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-2V6a4 4 0 0 0-4-4z" />
                <circle cx="9" cy="13" r="1" /><circle cx="15" cy="13" r="1" />
                <path d="M10 17h4" />
              </svg>
              <h2 className="!text-[16px] font-bold text-navy">Identity Profile</h2>
            </div>

            <div className="space-y-5">
              <div>
                <label className="text-[12px] font-semibold text-navy mb-1.5 block">
                  Brand Description
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full text-[13px] border border-border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none"
                  rows={3}
                />
                <p className="text-[11px] text-muted-foreground mt-1 !text-[11px]">
                  Describe your brand to help the AI understand your context
                </p>
              </div>

              <div className="grid grid-cols-2 gap-5">
                <div>
                  <label className="text-[12px] font-semibold text-navy mb-1.5 block">
                    Tone of Voice
                  </label>
                  <div className="flex gap-2">
                    {["informal", "neutral", "formal"].map((t) => (
                      <button
                        key={t}
                        onClick={() => setTone(t)}
                        className={`flex-1 py-2 text-[12px] font-medium rounded-lg border transition-colors capitalize ${
                          tone === t
                            ? "bg-primary/10 border-primary text-primary"
                            : "border-border text-navy/70 hover:bg-secondary"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-[12px] font-semibold text-navy mb-1.5 block">
                    Audience Level
                  </label>
                  <div className="flex gap-2">
                    {["general", "technical", "non-technical"].map((a) => (
                      <button
                        key={a}
                        onClick={() => setAudience(a)}
                        className={`flex-1 py-2 text-[12px] font-medium rounded-lg border transition-colors capitalize ${
                          audience === a
                            ? "bg-primary/10 border-primary text-primary"
                            : "border-border text-navy/70 hover:bg-secondary"
                        }`}
                      >
                        {a.split("-").join(" ")}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Custom Instructions */}
          <div className="bg-white rounded-xl border border-border p-6">
            <div className="flex items-center gap-2 mb-5">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
                <polyline points="10 9 9 9 8 9" />
              </svg>
              <h2 className="!text-[16px] font-bold text-navy">Custom Instructions</h2>
            </div>
            <textarea
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              className="w-full text-[13px] border border-border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none font-mono"
              rows={6}
            />
            <p className="text-[11px] text-muted-foreground mt-1.5 !text-[11px]">
              Add global rules for the AI to follow when translating (one per line)
            </p>
          </div>

          {/* Model Training Status */}
          <div className="bg-white rounded-xl border border-border p-6">
            <div className="flex items-center gap-2 mb-5">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
              </svg>
              <h2 className="!text-[16px] font-bold text-navy">Training Data</h2>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-[#f7f8fc] rounded-lg p-4 text-center">
                <p className="!text-[24px] font-bold text-primary !opacity-100">847</p>
                <p className="text-[12px] text-muted-foreground mt-1 !text-[12px]">Glossary Terms</p>
              </div>
              <div className="bg-[#f7f8fc] rounded-lg p-4 text-center">
                <p className="!text-[24px] font-bold text-primary !opacity-100">2,341</p>
                <p className="text-[12px] text-muted-foreground mt-1 !text-[12px]">Manual Edits</p>
              </div>
              <div className="bg-[#f7f8fc] rounded-lg p-4 text-center">
                <p className="!text-[24px] font-bold text-primary !opacity-100">94%</p>
                <p className="text-[12px] text-muted-foreground mt-1 !text-[12px]">Quality Score</p>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-3">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[11px] text-muted-foreground font-medium">Model confidence</span>
                  <span className="text-[11px] text-navy font-semibold">92%</span>
                </div>
                <div className="w-full bg-border rounded-full h-2">
                  <div className="bg-gradient-to-r from-primary to-brand-pink rounded-full h-2" style={{ width: "92%" }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
