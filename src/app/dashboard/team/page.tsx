"use client";

import React from "react";

const teamMembers = [
  { name: "John Doe", email: "john@mywebsite.com", role: "Admin", avatar: "JD", lastActive: "Just now" },
  { name: "Sarah Miller", email: "sarah@mywebsite.com", role: "Editor", avatar: "SM", lastActive: "2 hours ago" },
  { name: "Mike Chen", email: "mike@mywebsite.com", role: "Translator", avatar: "MC", lastActive: "1 day ago" },
  { name: "Anna Schmidt", email: "anna@mywebsite.com", role: "Translator", avatar: "AS", lastActive: "3 days ago" },
];

export default function TeamPage() {
  return (
    <div className="flex flex-col h-full">
      <div className="h-[60px] flex items-center justify-between px-6 border-b border-border bg-white">
        <h1 className="!text-[18px] font-bold text-navy">Team</h1>
        <button className="px-4 py-2 text-[13px] font-medium bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
          + Invite Member
        </button>
      </div>
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-3xl mx-auto px-6 py-8 space-y-3">
          {teamMembers.map((m) => (
            <div key={m.email} className="bg-white rounded-xl border border-border p-4 flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <span className="text-primary text-[13px] font-bold">{m.avatar}</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[14px] font-medium text-navy !text-[14px] !opacity-100">{m.name}</p>
                <p className="text-[12px] text-muted-foreground !text-[12px]">{m.email}</p>
              </div>
              <span className="px-2.5 py-1 rounded-lg bg-[#f7f8fc] text-[12px] font-medium text-navy">{m.role}</span>
              <span className="text-[11px] text-muted-foreground w-[80px] text-right">{m.lastActive}</span>
              <button className="text-muted-foreground hover:text-navy p-1">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /><circle cx="5" cy="12" r="1" />
                </svg>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
