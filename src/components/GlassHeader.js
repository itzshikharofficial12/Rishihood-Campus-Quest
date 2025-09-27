import React from 'react';

const tabs = [
  { id: 'home', label: 'Home' },
  { id: 'map', label: 'Map' },
  { id: 'leaderboard', label: 'Leaderboard' },
];

export default function GlassHeader({ currentPage, onNavigate }) {
  return (
    <header className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] sm:w-[640px]">
      {/* Mirror glass container */}
      <div className="relative rounded-2xl border border-white/20 bg-white/10 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.12)] overflow-hidden">
        {/* Subtle mirror sheen */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-1/2 left-0 right-0 h-1/2 bg-white/20 blur-2xl" />
          <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-white/30" />
        </div>

        {/* Tabs */}
        <nav className="relative flex items-center justify-between">
          {tabs.map((t) => {
            const active = currentPage === t.id;
            return (
              <button
                key={t.id}
                onClick={() => onNavigate(t.id)}
                className={`w-1/3 px-4 py-3 sm:py-4 text-sm sm:text-base font-semibold transition-all duration-200 ${
                  active
                    ? 'text-space-black bg-white/80'
                    : 'text-white/90 hover:text-white/100 hover:bg-white/15'
                }`}
                style={{ WebkitTapHighlightColor: 'transparent' }}
              >
                <span className="align-middle">{t.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
