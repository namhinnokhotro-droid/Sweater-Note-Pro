import React from "react";

interface DashboardItemProps {
  key?: React.Key;
  id: string;
  title: string;
  titleBn?: string;
  icon: React.ReactNode;
  isActive: boolean;
  onSelect: () => void;
  index?: number;
}

export default function DashboardItem({
  id,
  title,
  titleBn,
  icon,
  isActive,
  onSelect,
  index = 0,
}: DashboardItemProps) {
  // Map module IDs to premium 3D assets/emojis and gradient color identities for a highly-tactile look
  const premiumAssets: Record<string, { emoji: string; gradient: string; accentColor: string }> = {
    style: {
      emoji: "🎨",
      gradient: "from-amber-400 via-amber-500 to-orange-500",
      accentColor: "bg-amber-50 text-amber-700",
    },
    leward_note: {
      emoji: "📑",
      gradient: "from-sky-400 via-sky-500 to-indigo-500",
      accentColor: "bg-indigo-50 text-indigo-700",
    },
    complete_note: {
      emoji: "📦",
      gradient: "from-emerald-400 via-teal-500 to-emerald-600",
      accentColor: "bg-emerald-50 text-emerald-700",
    },
    chat: {
      emoji: "💬",
      gradient: "from-green-400 via-emerald-500 to-teal-500",
      accentColor: "bg-green-50 text-green-700",
    },
    problem: {
      emoji: "⏳",
      gradient: "from-rose-400 via-red-500 to-rose-600",
      accentColor: "bg-rose-50 text-rose-700",
    },
    qi: {
      emoji: "🎯",
      gradient: "from-cyan-400 via-sky-500 to-blue-600",
      accentColor: "bg-blue-50 text-blue-700",
    },
    calc: {
      emoji: "🧮",
      gradient: "from-violet-400 via-purple-500 to-indigo-600",
      accentColor: "bg-purple-50 text-purple-700",
    },
    salary: {
      emoji: "💵",
      gradient: "from-yellow-400 via-amber-500 to-orange-400",
      accentColor: "bg-amber-50 text-amber-700",
    },
    manpower: {
      emoji: "👷",
      gradient: "from-teal-400 via-cyan-500 to-emerald-500",
      accentColor: "bg-cyan-50 text-cyan-700",
    },
    production: {
      emoji: "📈",
      gradient: "from-purple-400 via-fuchsia-500 to-pink-600",
      accentColor: "bg-fuchsia-50 text-fuchsia-700",
    },
    vip_notes: {
      emoji: "⭐",
      gradient: "from-red-400 via-rose-500 to-amber-400",
      accentColor: "bg-rose-50 text-rose-700",
    },
    supervisor: {
      emoji: "👮",
      gradient: "from-indigo-400 via-blue-500 to-indigo-600",
      accentColor: "bg-indigo-50 text-indigo-700",
    },
  };

  const asset = premiumAssets[id] || {
    emoji: "🔍",
    gradient: "from-slate-400 via-slate-500 to-slate-600",
    accentColor: "bg-slate-50 text-slate-700",
  };

  return (
    <button
      id={`dash-item-${id}`}
      onClick={onSelect}
      style={{ animationDelay: `${index * 40}ms` }}
      className={`animate-fade-in-up relative w-full pt-4 pb-3.5 px-2 rounded-[22px] flex flex-col items-center justify-center text-center transition-all duration-300 outline-none select-none ${
        isActive
          ? "bg-slate-900 border-2 border-indigo-500 text-white shadow-xl scale-[1.04] z-10"
          : "bg-white border border-slate-200/80 hover:border-slate-350 text-slate-800 hover:bg-slate-50/50 hover:scale-[1.01] shadow-3xs"
      }`}
    >
      {/* 3D Category Icon container mirroring the user's loaded mock */}
      <div
        className={`relative w-14 h-14 rounded-[18px] flex items-center justify-center mb-2.5 transition-transform duration-300 ${
          isActive
            ? "bg-gradient-to-br from-indigo-500 to-purple-600 shadow-md shadow-indigo-500/20"
            : "bg-slate-100 border border-slate-200/40 shadow-shrink hover:scale-105"
        }`}
      >
        {/* Colorful glossy shadow behind the emoji */}
        <div className={`absolute -inset-1 blur-sm rounded-[18px] opacity-15 pointer-events-none bg-gradient-to-br ${asset.gradient}`} />

        {/* Big crisp 3D high fidelity emoji */}
        <span className="text-3.5xl select-none z-15 filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.1)] transition-all">
          {asset.emoji}
        </span>

        {/* Small professional icon overlay badge at bottom corner */}
        <div
          className={`absolute -bottom-1 -right-1 p-1 rounded-lg shadow-3xs border z-20 scale-85 ${
            isActive
              ? "bg-amber-400 border-indigo-400 text-slate-900"
              : `${asset.accentColor} border-slate-200/50`
          }`}
        >
          {icon}
        </div>
      </div>

      {/* Text block centered */}
      <div className="w-full px-0.5 space-y-0.5">
        <span
          className={`block font-black leading-tight text-[11.5px] sm:text-[12.5px] tracking-tight ${
            isActive ? "text-white" : "text-slate-800"
          }`}
        >
          {titleBn || title}
        </span>
        {titleBn && (
          <span
            className={`block font-black leading-none text-[8px] sm:text-[9px] tracking-wider uppercase transition-colors opacity-70 ${
              isActive ? "text-indigo-300" : "text-slate-400 font-mono"
            }`}
          >
            {title}
          </span>
        )}
      </div>

      {/* Top micro pin decoration for active state selection visualization */}
      {isActive && (
        <span className="absolute top-1.5 w-4 h-0.5 rounded-full bg-indigo-400 shadow-[0_0_8px_rgba(129,140,248,1)]" />
      )}
    </button>
  );
}

