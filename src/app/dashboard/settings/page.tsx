"use client";

import React from "react";

export default function SettingsPage() {
  return (
    <div className="flex flex-col h-full">
      <div className="h-[60px] flex items-center px-6 border-b border-border bg-white">
        <h1 className="!text-[18px] font-bold text-navy">Project Settings</h1>
      </div>
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-2xl mx-auto px-6 py-8 space-y-6">
          <div className="bg-white rounded-xl border border-border p-6">
            <h2 className="!text-[15px] font-bold text-navy mb-4">General</h2>
            <div className="space-y-4">
              <div>
                <label className="text-[12px] font-semibold text-navy block mb-1.5">Project Name</label>
                <input defaultValue="My Website" className="w-full text-[13px] border border-border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary/20" />
              </div>
              <div>
                <label className="text-[12px] font-semibold text-navy block mb-1.5">Website URL</label>
                <input defaultValue="https://mywebsite.com" className="w-full text-[13px] border border-border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary/20" />
              </div>
              <div>
                <label className="text-[12px] font-semibold text-navy block mb-1.5">Original Language</label>
                <select className="w-full text-[13px] border border-border rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-primary/20">
                  <option>English</option>
                  <option>French</option>
                  <option>German</option>
                </select>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-border p-6">
            <h2 className="!text-[15px] font-bold text-navy mb-4">Translation Languages</h2>
            <div className="flex flex-wrap gap-2">
              {["French", "German", "Spanish", "Japanese", "Dutch"].map((lang) => (
                <span key={lang} className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#f7f8fc] rounded-lg text-[13px] text-navy font-medium">
                  {lang}
                  <button className="text-muted-foreground hover:text-red-500">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12" /></svg>
                  </button>
                </span>
              ))}
              <button className="px-3 py-1.5 text-[13px] text-primary font-medium border border-dashed border-primary/30 rounded-lg hover:bg-primary/5">
                + Add Language
              </button>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-border p-6">
            <h2 className="!text-[15px] font-bold text-navy mb-4">URL Structure</h2>
            <div className="space-y-2">
              {["Subdirectory (mysite.com/fr/)", "Subdomain (fr.mysite.com)", "Custom domain (mysite.fr)"].map((opt, i) => (
                <label key={opt} className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-[#f7f8fc] cursor-pointer">
                  <input type="radio" name="url-structure" defaultChecked={i === 0} className="accent-primary" />
                  <span className="text-[13px] text-navy">{opt}</span>
                </label>
              ))}
            </div>
          </div>

          <button className="w-full py-2.5 text-[14px] font-medium bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
            Save Settings
          </button>
        </div>
      </div>
    </div>
  );
}
