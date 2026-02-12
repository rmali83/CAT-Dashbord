"use client";

import React, { useState } from "react";

const mockPages = [
  { url: "/", title: "Homepage" },
  { url: "/pricing", title: "Pricing" },
  { url: "/features", title: "Features" },
  { url: "/about", title: "About Us" },
  { url: "/contact", title: "Contact" },
  { url: "/blog", title: "Blog" },
];

interface EditableBlock {
  id: number;
  type: "heading" | "paragraph" | "button" | "meta";
  original: string;
  translated: string;
  source: "auto" | "manual";
  x: number;
  y: number;
}

const mockBlocks: EditableBlock[] = [
  { id: 1, type: "heading", original: "Translate your website in minutes", translated: "Traduisez votre site web en minutes", source: "auto", x: 15, y: 12 },
  { id: 2, type: "paragraph", original: "The leading website translation solution. Add multilingual capabilities without any coding.", translated: "La solution leader de traduction de sites web. Ajoutez des capacites multilingues sans aucun codage.", source: "auto", x: 15, y: 22 },
  { id: 3, type: "button", original: "Get Started Free", translated: "Commencez Gratuitement", source: "manual", x: 15, y: 32 },
  { id: 4, type: "heading", original: "Trusted by 70,000+ websites", translated: "Approuve par plus de 70 000 sites web", source: "auto", x: 15, y: 48 },
  { id: 5, type: "paragraph", original: "No code required to integrate. Works with any website technology.", translated: "Aucun code requis pour l'integration. Fonctionne avec toute technologie web.", source: "auto", x: 15, y: 58 },
  { id: 6, type: "button", original: "View Pricing", translated: "Voir les Tarifs", source: "manual", x: 15, y: 68 },
  { id: 7, type: "heading", original: "Enterprise Solutions", translated: "Solutions Entreprise", source: "auto", x: 15, y: 82 },
];

export default function VisualEditorPage() {
  const [currentUrl, setCurrentUrl] = useState("/");
  const [selectedBlock, setSelectedBlock] = useState<EditableBlock | null>(null);
  const [showSeo, setShowSeo] = useState(false);

  return (
    <div className="flex flex-col h-full">
      {/* Top bar */}
      <div className="h-[52px] flex items-center gap-3 px-4 bg-white border-b border-border shrink-0">
        <h1 className="!text-[16px] font-bold text-navy shrink-0">Visual Editor</h1>
        <div className="flex-1 max-w-lg">
          <div className="flex items-center gap-1 bg-[#f7f8fc] rounded-lg border border-border px-3 py-1.5">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-muted-foreground shrink-0">
              <circle cx="12" cy="12" r="10" /><path d="M2 12h20" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
            <select
              value={currentUrl}
              onChange={(e) => setCurrentUrl(e.target.value)}
              className="flex-1 bg-transparent text-[13px] text-navy focus:outline-none"
            >
              {mockPages.map((page) => (
                <option key={page.url} value={page.url}>
                  mywebsite.com{page.url}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="flex items-center gap-2 ml-auto">
          <span className="text-[11px] px-2 py-1 bg-[#f7f8fc] rounded text-muted-foreground font-medium">
            EN → FR
          </span>
          <button
            onClick={() => setShowSeo(!showSeo)}
            className={`px-3 py-1.5 text-[12px] font-medium rounded-lg border transition-colors ${
              showSeo
                ? "bg-primary text-white border-primary"
                : "border-border text-navy hover:bg-secondary"
            }`}
          >
            SEO Tags
          </button>
          <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
            <div className="flex items-center gap-1">
              <div className="w-2.5 h-2.5 rounded-full bg-blue-400" />
              Auto
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
              Manual
            </div>
          </div>
        </div>
      </div>

      {/* SEO Tags drawer */}
      {showSeo && (
        <div className="bg-white border-b border-border px-6 py-4 animate-in slide-in-from-top-2">
          <h3 className="!text-[13px] font-semibold text-navy mb-3">SEO Meta Tags</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                Meta Title
              </label>
              <input
                defaultValue="Weglot - Traduisez votre site web"
                className="w-full mt-1 text-[13px] border border-border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
            <div>
              <label className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                Meta Description
              </label>
              <input
                defaultValue="La solution leader pour traduire votre site web en quelques minutes."
                className="w-full mt-1 text-[13px] border border-border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>
          <button className="mt-3 px-4 py-1.5 text-[12px] font-medium bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
            Save SEO Tags
          </button>
        </div>
      )}

      {/* Visual Editor Canvas */}
      <div className="flex-1 flex overflow-hidden">
        {/* Preview area */}
        <div className="flex-1 overflow-auto bg-[#e8ebf0] p-6">
          <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden min-h-[600px] relative">
            {/* Simulated website header */}
            <div className="bg-navy px-8 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center">
                  <span className="text-white font-bold text-[11px]">W</span>
                </div>
                <span className="text-white font-bold text-[14px]">Weglot</span>
              </div>
              <div className="flex items-center gap-6">
                {["Features", "Pricing", "Integrations", "Docs"].map((item) => (
                  <span key={item} className="text-white/70 text-[13px] cursor-pointer hover:text-white">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Simulated page content with edit pencils */}
            <div className="px-8 py-8 space-y-16">
              {/* Hero section */}
              <div className="text-center space-y-4 py-8">
                {mockBlocks.slice(0, 3).map((block) => (
                  <div key={block.id} className="relative group inline-block w-full">
                    {block.type === "heading" && (
                      <h2 className="!text-[28px] font-bold text-navy">{block.translated}</h2>
                    )}
                    {block.type === "paragraph" && (
                      <p className="!text-[15px] text-navy/70 max-w-xl mx-auto">{block.translated}</p>
                    )}
                    {block.type === "button" && (
                      <div className="inline-block px-6 py-2.5 bg-primary text-white rounded-lg text-[14px] font-medium">
                        {block.translated}
                      </div>
                    )}
                    <button
                      onClick={() => setSelectedBlock(block)}
                      className={`absolute -left-6 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity ${
                        block.source === "manual" ? "bg-red-400" : "bg-blue-400"
                      }`}
                    >
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="white" stroke="white" strokeWidth="2">
                        <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
                      </svg>
                    </button>
                  </div>
                ))}
              </div>

              {/* Trust section */}
              <div className="space-y-4">
                {mockBlocks.slice(3, 6).map((block) => (
                  <div key={block.id} className="relative group">
                    {block.type === "heading" && (
                      <h3 className="!text-[22px] font-bold text-navy">{block.translated}</h3>
                    )}
                    {block.type === "paragraph" && (
                      <p className="!text-[15px] text-navy/70">{block.translated}</p>
                    )}
                    {block.type === "button" && (
                      <div className="inline-block px-5 py-2 bg-navy text-white rounded-lg text-[13px] font-medium">
                        {block.translated}
                      </div>
                    )}
                    <button
                      onClick={() => setSelectedBlock(block)}
                      className={`absolute -left-6 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity ${
                        block.source === "manual" ? "bg-red-400" : "bg-blue-400"
                      }`}
                    >
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="white" stroke="white" strokeWidth="2">
                        <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
                      </svg>
                    </button>
                  </div>
                ))}
              </div>

              {/* Enterprise section */}
              <div className="space-y-4">
                {mockBlocks.slice(6).map((block) => (
                  <div key={block.id} className="relative group">
                    {block.type === "heading" && (
                      <h3 className="!text-[22px] font-bold text-navy">{block.translated}</h3>
                    )}
                    <button
                      onClick={() => setSelectedBlock(block)}
                      className={`absolute -left-6 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity ${
                        block.source === "manual" ? "bg-red-400" : "bg-blue-400"
                      }`}
                    >
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="white" stroke="white" strokeWidth="2">
                        <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Edit panel */}
        {selectedBlock && (
          <div className="w-[320px] border-l border-border bg-white flex flex-col shrink-0">
            <div className="flex items-center justify-between px-4 py-3 border-b border-border">
              <h3 className="!text-[14px] font-semibold text-navy">Edit Translation</h3>
              <button onClick={() => setSelectedBlock(null)} className="text-muted-foreground hover:text-navy p-1">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-4 space-y-4">
              <div>
                <label className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                  Type
                </label>
                <p className="text-[13px] text-navy mt-1 capitalize !text-[13px]">{selectedBlock.type}</p>
              </div>
              <div>
                <label className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                  Original (EN)
                </label>
                <p className="text-[13px] text-navy/80 mt-1 bg-[#f7f8fc] rounded-lg p-2.5 !text-[13px]">
                  {selectedBlock.original}
                </p>
              </div>
              <div>
                <label className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                  Translation (FR)
                </label>
                <textarea
                  defaultValue={selectedBlock.translated}
                  className="w-full mt-1 text-[13px] border border-border rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none"
                  rows={3}
                />
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold ${
                    selectedBlock.source === "manual"
                      ? "bg-red-50 text-red-600"
                      : "bg-blue-50 text-blue-600"
                  }`}
                >
                  {selectedBlock.source === "manual" ? "Manual" : "Automatic"}
                </span>
              </div>
              <div className="flex gap-2">
                <button className="flex-1 py-2 text-[13px] font-medium bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
                  Save
                </button>
                <button className="px-4 py-2 text-[13px] font-medium border border-border rounded-lg hover:bg-secondary transition-colors text-navy">
                  Reset
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
