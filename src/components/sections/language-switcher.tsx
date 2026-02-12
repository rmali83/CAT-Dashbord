"use client";

import React, { useState } from "react";
import { Globe } from "lucide-react";

const languages = [
  { code: "en", label: "English", flag: "🇬🇧" },
  { code: "fr", label: "Français", flag: "🇫🇷" },
  { code: "de", label: "Deutsch", flag: "🇩🇪" },
  { code: "es", label: "Español", flag: "🇪🇸" },
  { code: "it", label: "Italiano", flag: "🇮🇹" },
  { code: "ja", label: "日本語", flag: "🇯🇵" },
  { code: "nl", label: "Nederlands", flag: "🇳🇱" },
];

const LanguageSwitcher = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState(languages[0]);

  return (
    <div className="fixed bottom-6 right-6 z-[9999]">
      {/* Dropdown list */}
      {isOpen && (
        <div className="absolute bottom-full right-0 mb-2 w-[200px] bg-white border-[3px] border-[#13144d] rounded-lg shadow-[4px_4px_0px_#13144d] overflow-hidden">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => {
                setSelected(lang);
                setIsOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-4 py-2.5 text-left text-[14px] font-medium text-[#13144d] hover:bg-[#f2e2ff] transition-colors ${
                selected.code === lang.code ? "bg-[#f4f8fb]" : ""
              }`}
            >
              <span className="text-[18px]">{lang.flag}</span>
              {lang.label}
            </button>
          ))}
        </div>
      )}

      {/* Toggle button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 bg-white border-[3px] border-[#13144d] shadow-[4px_4px_0px_#13144d] rounded-lg px-4 py-3 text-[14px] font-bold text-[#13144d] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#13144d] transition-all cursor-pointer"
      >
        <Globe className="w-5 h-5 text-[#4b36cc]" />
        <span className="text-[16px] mr-1">{selected.flag}</span>
        {selected.label}
        <svg
          width="10"
          height="6"
          viewBox="0 0 10 6"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`ml-1 transition-transform ${isOpen ? "rotate-180" : ""}`}
        >
          <path
            d="M1 1L5 5L9 1"
            stroke="#13144d"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </div>
  );
};

export default LanguageSwitcher;
