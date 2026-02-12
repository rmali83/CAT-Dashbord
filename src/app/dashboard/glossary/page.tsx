"use client";

import React, { useState } from "react";

const mockGlossary = [
  { id: 1, term: "website", translations: { FR: "site web", DE: "Webseite", ES: "sitio web" }, caseSensitive: false },
  { id: 2, term: "Weglot", translations: { FR: "Weglot", DE: "Weglot", ES: "Weglot" }, caseSensitive: true },
  { id: 3, term: "integration", translations: { FR: "integration", DE: "Integration", ES: "integracion" }, caseSensitive: false },
  { id: 4, term: "dashboard", translations: { FR: "tableau de bord", DE: "Dashboard", ES: "panel de control" }, caseSensitive: false },
  { id: 5, term: "API", translations: { FR: "API", DE: "API", ES: "API" }, caseSensitive: true },
  { id: 6, term: "multilingual", translations: { FR: "multilingue", DE: "mehrsprachig", ES: "multilingue" }, caseSensitive: false },
];

export default function GlossaryPage() {
  const [search, setSearch] = useState("");

  const filtered = mockGlossary.filter((g) =>
    g.term.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full">
      <div className="h-[60px] flex items-center justify-between px-6 border-b border-border bg-white">
        <h1 className="!text-[18px] font-bold text-navy">Glossary</h1>
        <button className="px-4 py-2 text-[13px] font-medium bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
          + Add Term
        </button>
      </div>
      <div className="px-6 py-3 bg-white border-b border-border">
        <input
          type="text"
          placeholder="Search glossary..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-md text-[13px] border border-border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
      </div>
      <div className="flex-1 overflow-y-auto">
        <table className="w-full">
          <thead className="bg-[#f7f8fc] sticky top-0">
            <tr>
              <th className="px-6 py-2.5 text-left text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">Term</th>
              <th className="px-3 py-2.5 text-left text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">French</th>
              <th className="px-3 py-2.5 text-left text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">German</th>
              <th className="px-3 py-2.5 text-left text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">Spanish</th>
              <th className="px-3 py-2.5 text-left text-[11px] font-semibold text-muted-foreground uppercase tracking-wider w-[100px]">Options</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-border">
            {filtered.map((item) => (
              <tr key={item.id} className="hover:bg-[#f7f8fc]">
                <td className="px-6 py-3 text-[13px] font-medium text-navy">
                  {item.term}
                  {item.caseSensitive && (
                    <span className="ml-2 text-[10px] px-1.5 py-0.5 bg-amber-50 text-amber-600 rounded font-semibold">
                      Case Sensitive
                    </span>
                  )}
                </td>
                <td className="px-3 py-3 text-[13px] text-navy/70">{item.translations.FR}</td>
                <td className="px-3 py-3 text-[13px] text-navy/70">{item.translations.DE}</td>
                <td className="px-3 py-3 text-[13px] text-navy/70">{item.translations.ES}</td>
                <td className="px-3 py-3">
                  <button className="text-[12px] text-primary hover:underline">Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
