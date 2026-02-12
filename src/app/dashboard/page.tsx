"use client";

import React, { useState } from "react";

type TranslationStatus = "active" | "inactive" | "reviewed";
type TranslationSource = "automatic" | "manual" | "genai";

interface TranslationItem {
  id: number;
  original: string;
  translated: string;
  language: string;
  status: TranslationStatus;
  source: TranslationSource;
  url: string;
  lastEdited: string;
}

const mockTranslations: TranslationItem[] = [
  { id: 1, original: "Translate your website in minutes", translated: "Traduisez votre site web en minutes", language: "FR", status: "active", source: "genai", url: "/", lastEdited: "2 hours ago" },
  { id: 2, original: "Get started for free", translated: "Commencez gratuitement", language: "FR", status: "active", source: "automatic", url: "/", lastEdited: "1 day ago" },
  { id: 3, original: "Pricing", translated: "Tarifs", language: "FR", status: "reviewed", source: "manual", url: "/pricing", lastEdited: "3 days ago" },
  { id: 4, original: "No code required", translated: "Aucun code requis", language: "FR", status: "active", source: "genai", url: "/features", lastEdited: "5 hours ago" },
  { id: 5, original: "Trusted by 70,000+ websites", translated: "Approuve par plus de 70 000 sites web", language: "FR", status: "active", source: "automatic", url: "/", lastEdited: "1 week ago" },
  { id: 6, original: "Contact us", translated: "Contactez-nous", language: "FR", status: "reviewed", source: "manual", url: "/contact", lastEdited: "2 weeks ago" },
  { id: 7, original: "Enterprise solutions", translated: "Solutions entreprise", language: "FR", status: "active", source: "genai", url: "/enterprise", lastEdited: "4 hours ago" },
  { id: 8, original: "Integrations", translated: "Integrations", language: "FR", status: "inactive", source: "automatic", url: "/integrations", lastEdited: "3 days ago" },
  { id: 9, original: "Documentation", translated: "Documentation", language: "FR", status: "active", source: "automatic", url: "/docs", lastEdited: "6 hours ago" },
  { id: 10, original: "Try the Visual Editor", translated: "Essayez l'editeur visuel", language: "FR", status: "active", source: "genai", url: "/features/visual-editor", lastEdited: "1 day ago" },
  { id: 11, original: "Boost your SEO", translated: "Boostez votre SEO", language: "FR", status: "reviewed", source: "manual", url: "/features/seo", lastEdited: "5 days ago" },
  { id: 12, original: "Automatic translation", translated: "Traduction automatique", language: "FR", status: "active", source: "automatic", url: "/features", lastEdited: "2 days ago" },
];

const languages = [
  { code: "FR", name: "French", flag: "🇫🇷", count: 1842 },
  { code: "DE", name: "German", flag: "🇩🇪", count: 1756 },
  { code: "ES", name: "Spanish", flag: "🇪🇸", count: 1698 },
  { code: "JA", name: "Japanese", flag: "🇯🇵", count: 1534 },
  { code: "NL", name: "Dutch", flag: "🇳🇱", count: 1421 },
];

function SourceBadge({ source }: { source: TranslationSource }) {
  const styles = {
    automatic: "bg-blue-50 text-blue-600",
    manual: "bg-green-50 text-green-600",
    genai: "bg-purple-50 text-purple-600",
  };
  const labels = { automatic: "Auto", manual: "Manual", genai: "GenAI" };
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold ${styles[source]}`}>
      {source === "genai" && (
        <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" className="mr-1">
          <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
        </svg>
      )}
      {labels[source]}
    </span>
  );
}

function StatusDot({ status }: { status: TranslationStatus }) {
  const colors = {
    active: "bg-green-400",
    inactive: "bg-gray-300",
    reviewed: "bg-blue-400",
  };
  return <span className={`inline-block w-2 h-2 rounded-full ${colors[status]}`} />;
}

export default function TranslationsPage() {
  const [search, setSearch] = useState("");
  const [exactSearch, setExactSearch] = useState(false);
  const [selectedLang, setSelectedLang] = useState("FR");
  const [filterSource, setFilterSource] = useState<string>("all");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [sidePanelItem, setSidePanelItem] = useState<TranslationItem | null>(null);
  const [sidePanelTab, setSidePanelTab] = useState<"info" | "urls" | "history">("info");

  const filtered = mockTranslations.filter((t) => {
    const matchSearch = exactSearch
      ? t.original.includes(search) || t.translated.includes(search)
      : t.original.toLowerCase().includes(search.toLowerCase()) ||
        t.translated.toLowerCase().includes(search.toLowerCase());
    const matchSource = filterSource === "all" || t.source === filterSource;
    const matchStatus = filterStatus === "all" || t.status === filterStatus;
    return matchSearch && matchSource && matchStatus;
  });

  const toggleSelect = (id: number) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const toggleAll = () => {
    if (selectedIds.length === filtered.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filtered.map((t) => t.id));
    }
  };

  return (
    <div className="flex h-full">
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="h-[60px] flex items-center justify-between px-6 border-b border-border bg-white">
          <div className="flex items-center gap-3">
            <h1 className="!text-[18px] font-bold text-navy">Translations</h1>
            <span className="text-[12px] text-muted-foreground bg-[#f7f8fc] px-2 py-0.5 rounded-full font-medium">
              {filtered.length} strings
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1.5 text-[13px] font-medium rounded-lg border border-border hover:bg-secondary text-navy transition-colors">
              Export
            </button>
            <button className="px-3 py-1.5 text-[13px] font-medium rounded-lg border border-border hover:bg-secondary text-navy transition-colors">
              Import
            </button>
          </div>
        </div>

        {/* Language Tabs */}
        <div className="flex items-center gap-1 px-6 py-3 bg-white border-b border-border overflow-x-auto">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => setSelectedLang(lang.code)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[13px] font-medium transition-colors whitespace-nowrap ${
                selectedLang === lang.code
                  ? "bg-primary/10 text-primary"
                  : "text-navy/60 hover:bg-secondary"
              }`}
            >
              <span>{lang.flag}</span>
              <span>{lang.name}</span>
              <span className="text-[11px] opacity-60">{lang.count}</span>
            </button>
          ))}
        </div>

        {/* Search & Filters */}
        <div className="flex items-center gap-3 px-6 py-3 bg-white border-b border-border">
          <div className="relative flex-1 max-w-md">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
            <input
              type="text"
              placeholder="Search translations..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-[13px] border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white"
            />
          </div>
          <label className="flex items-center gap-1.5 text-[12px] text-muted-foreground cursor-pointer">
            <input
              type="checkbox"
              checked={exactSearch}
              onChange={(e) => setExactSearch(e.target.checked)}
              className="rounded border-border accent-primary"
            />
            Exact
          </label>
          <select
            value={filterSource}
            onChange={(e) => setFilterSource(e.target.value)}
            className="text-[13px] border border-border rounded-lg px-2.5 py-2 bg-white text-navy focus:outline-none focus:ring-2 focus:ring-primary/20"
          >
            <option value="all">All sources</option>
            <option value="automatic">Automatic</option>
            <option value="manual">Manual</option>
            <option value="genai">GenAI</option>
          </select>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="text-[13px] border border-border rounded-lg px-2.5 py-2 bg-white text-navy focus:outline-none focus:ring-2 focus:ring-primary/20"
          >
            <option value="all">All statuses</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="reviewed">Reviewed</option>
          </select>
        </div>

        {/* Table */}
        <div className="flex-1 overflow-y-auto">
          <table className="w-full">
            <thead className="bg-[#f7f8fc] sticky top-0">
              <tr className="text-left">
                <th className="w-10 px-6 py-2.5">
                  <input
                    type="checkbox"
                    checked={selectedIds.length === filtered.length && filtered.length > 0}
                    onChange={toggleAll}
                    className="rounded border-border accent-primary"
                  />
                </th>
                <th className="px-3 py-2.5 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                  Original
                </th>
                <th className="px-3 py-2.5 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                  Translation ({selectedLang})
                </th>
                <th className="px-3 py-2.5 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider w-[80px]">
                  Source
                </th>
                <th className="px-3 py-2.5 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider w-[70px]">
                  Status
                </th>
                <th className="px-3 py-2.5 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider w-[100px]">
                  Edited
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-border">
              {filtered.map((item) => (
                <tr
                  key={item.id}
                  className={`hover:bg-[#f7f8fc] cursor-pointer transition-colors ${
                    sidePanelItem?.id === item.id ? "bg-primary/5" : ""
                  }`}
                  onClick={() => {
                    setSidePanelItem(item);
                    setSidePanelTab("info");
                  }}
                >
                  <td className="px-6 py-3" onClick={(e) => e.stopPropagation()}>
                    <input
                      type="checkbox"
                      checked={selectedIds.includes(item.id)}
                      onChange={() => toggleSelect(item.id)}
                      className="rounded border-border accent-primary"
                    />
                  </td>
                  <td className="px-3 py-3 text-[13px] text-navy font-medium max-w-[250px] truncate">
                    {item.original}
                  </td>
                  <td className="px-3 py-3 text-[13px] text-navy/70 max-w-[250px] truncate">
                    {item.translated}
                  </td>
                  <td className="px-3 py-3">
                    <SourceBadge source={item.source} />
                  </td>
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-1.5">
                      <StatusDot status={item.status} />
                      <span className="text-[11px] text-muted-foreground capitalize">{item.status}</span>
                    </div>
                  </td>
                  <td className="px-3 py-3 text-[12px] text-muted-foreground">{item.lastEdited}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Bulk actions bar */}
        {selectedIds.length > 0 && (
          <div className="flex items-center justify-between px-6 py-3 bg-navy text-white border-t border-border">
            <span className="text-[13px] font-medium">{selectedIds.length} selected</span>
            <div className="flex items-center gap-2">
              <button className="px-3 py-1.5 text-[12px] font-medium rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
                Set Active
              </button>
              <button className="px-3 py-1.5 text-[12px] font-medium rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
                Set Inactive
              </button>
              <button className="px-3 py-1.5 text-[12px] font-medium rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
                Apply AI Model
              </button>
              <button className="px-3 py-1.5 text-[12px] font-medium rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
                Assign
              </button>
              <button
                className="px-3 py-1.5 text-[12px] font-medium rounded-lg bg-white/20 hover:bg-white/30 transition-colors"
                onClick={() => setSelectedIds([])}
              >
                Clear
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Side Panel */}
      {sidePanelItem && (
        <div className="w-[340px] border-l border-border bg-white flex flex-col shrink-0">
          <div className="flex items-center justify-between px-4 py-3 border-b border-border">
            <h3 className="!text-[14px] font-semibold text-navy">Details</h3>
            <button
              onClick={() => setSidePanelItem(null)}
              className="text-muted-foreground hover:text-navy p-1"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-border">
            {(["info", "urls", "history"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setSidePanelTab(tab)}
                className={`flex-1 py-2.5 text-[12px] font-medium capitalize transition-colors ${
                  sidePanelTab === tab
                    ? "text-primary border-b-2 border-primary"
                    : "text-muted-foreground hover:text-navy"
                }`}
              >
                {tab === "info" ? "Information" : tab === "urls" ? "URLs" : "History"}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto p-4">
            {sidePanelTab === "info" && (
              <div className="space-y-4">
                <div>
                  <label className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                    Original
                  </label>
                  <p className="text-[13px] text-navy mt-1 !text-[13px]">{sidePanelItem.original}</p>
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                    Translation ({selectedLang})
                  </label>
                  <textarea
                    defaultValue={sidePanelItem.translated}
                    className="w-full mt-1 text-[13px] border border-border rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none"
                    rows={2}
                  />
                </div>
                <div className="flex items-center gap-4">
                  <div>
                    <label className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                      Source
                    </label>
                    <div className="mt-1">
                      <SourceBadge source={sidePanelItem.source} />
                    </div>
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                      Status
                    </label>
                    <div className="mt-1 flex items-center gap-1.5">
                      <StatusDot status={sidePanelItem.status} />
                      <span className="text-[12px] text-navy capitalize">{sidePanelItem.status}</span>
                    </div>
                  </div>
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                    Last Edited
                  </label>
                  <p className="text-[13px] text-muted-foreground mt-1 !text-[13px]">{sidePanelItem.lastEdited}</p>
                </div>
                <button className="w-full py-2 text-[13px] font-medium bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
                  Save Changes
                </button>
              </div>
            )}
            {sidePanelTab === "urls" && (
              <div className="space-y-2">
                <p className="text-[12px] text-muted-foreground mb-3 !text-[12px]">Pages where this string appears:</p>
                <div className="space-y-1.5">
                  {[sidePanelItem.url, `${sidePanelItem.url}about`, `${sidePanelItem.url}features`]
                    .filter((u, i) => i === 0 || Math.random() > 0.4)
                    .map((url, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#f7f8fc] text-[12px] text-navy"
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-muted-foreground shrink-0">
                          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                          <polyline points="15 3 21 3 21 9" />
                          <line x1="10" y1="14" x2="21" y2="3" />
                        </svg>
                        <span className="truncate">{url}</span>
                      </div>
                    ))}
                </div>
              </div>
            )}
            {sidePanelTab === "history" && (
              <div className="space-y-3">
                <div className="flex items-start gap-2.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                  <div>
                    <p className="text-[12px] text-navy font-medium !text-[12px] !opacity-100">Translation updated</p>
                    <p className="text-[11px] text-muted-foreground !text-[11px]">{sidePanelItem.lastEdited} by GenAI Model</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-border mt-1.5 shrink-0" />
                  <div>
                    <p className="text-[12px] text-navy font-medium !text-[12px] !opacity-100">Auto-translated</p>
                    <p className="text-[11px] text-muted-foreground !text-[11px]">2 weeks ago by System</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-border mt-1.5 shrink-0" />
                  <div>
                    <p className="text-[12px] text-navy font-medium !text-[12px] !opacity-100">String detected</p>
                    <p className="text-[11px] text-muted-foreground !text-[11px]">1 month ago by Crawler</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
