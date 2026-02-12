"use client";

import React from "react";

export default function UsagePage() {
  return (
    <div className="flex flex-col h-full">
      <div className="h-[60px] flex items-center justify-between px-6 border-b border-border bg-white">
        <h1 className="!text-[18px] font-bold text-navy">Usage</h1>
        <button className="px-4 py-2 text-[13px] font-medium border border-border rounded-lg hover:bg-secondary text-navy transition-colors">
          Upgrade Plan
        </button>
      </div>
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-3xl mx-auto px-6 py-8 space-y-6">
          {/* Current Plan */}
          <div className="bg-white rounded-xl border border-border p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="!text-[15px] font-bold text-navy">Current Plan</h2>
              <span className="px-3 py-1 bg-primary/10 text-primary text-[12px] font-semibold rounded-full">Business</span>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-[#f7f8fc] rounded-lg p-4">
                <p className="text-[11px] text-muted-foreground font-medium !text-[11px]">Words Translated</p>
                <p className="!text-[22px] font-bold text-navy mt-1 !opacity-100">12,450</p>
                <p className="text-[11px] text-muted-foreground !text-[11px]">of 50,000</p>
                <div className="w-full bg-border rounded-full h-1.5 mt-2">
                  <div className="bg-primary rounded-full h-1.5" style={{ width: "25%" }} />
                </div>
              </div>
              <div className="bg-[#f7f8fc] rounded-lg p-4">
                <p className="text-[11px] text-muted-foreground font-medium !text-[11px]">Languages</p>
                <p className="!text-[22px] font-bold text-navy mt-1 !opacity-100">5</p>
                <p className="text-[11px] text-muted-foreground !text-[11px]">of 10</p>
                <div className="w-full bg-border rounded-full h-1.5 mt-2">
                  <div className="bg-primary rounded-full h-1.5" style={{ width: "50%" }} />
                </div>
              </div>
              <div className="bg-[#f7f8fc] rounded-lg p-4">
                <p className="text-[11px] text-muted-foreground font-medium !text-[11px]">Team Members</p>
                <p className="!text-[22px] font-bold text-navy mt-1 !opacity-100">4</p>
                <p className="text-[11px] text-muted-foreground !text-[11px]">of 10</p>
                <div className="w-full bg-border rounded-full h-1.5 mt-2">
                  <div className="bg-primary rounded-full h-1.5" style={{ width: "40%" }} />
                </div>
              </div>
            </div>
          </div>

          {/* Monthly Usage Chart (simplified) */}
          <div className="bg-white rounded-xl border border-border p-6">
            <h2 className="!text-[15px] font-bold text-navy mb-4">Monthly Usage</h2>
            <div className="flex items-end gap-3 h-[180px] px-2">
              {[
                { month: "Jul", value: 35 },
                { month: "Aug", value: 42 },
                { month: "Sep", value: 58 },
                { month: "Oct", value: 47 },
                { month: "Nov", value: 63 },
                { month: "Dec", value: 55 },
                { month: "Jan", value: 71 },
                { month: "Feb", value: 25 },
              ].map((bar) => (
                <div key={bar.month} className="flex-1 flex flex-col items-center gap-1.5">
                  <span className="text-[10px] text-muted-foreground font-medium">
                    {Math.round(bar.value * 500)}
                  </span>
                  <div
                    className="w-full bg-primary/80 rounded-t-md transition-all hover:bg-primary"
                    style={{ height: `${bar.value * 2}px` }}
                  />
                  <span className="text-[10px] text-muted-foreground">{bar.month}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Billing */}
          <div className="bg-white rounded-xl border border-border p-6">
            <h2 className="!text-[15px] font-bold text-navy mb-4">Billing</h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between py-2 border-b border-border">
                <span className="text-[13px] text-navy">Next billing date</span>
                <span className="text-[13px] text-navy font-medium">March 1, 2026</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-border">
                <span className="text-[13px] text-navy">Monthly cost</span>
                <span className="text-[13px] text-navy font-medium">$49.00/mo</span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-[13px] text-navy">Payment method</span>
                <span className="text-[13px] text-navy font-medium">Visa ending 4242</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
