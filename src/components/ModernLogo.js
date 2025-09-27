import React from 'react';

export default function ModernLogo({ size = 28, subtitle = 'Campus Navigation' }) {
  return (
    <div className="flex items-center space-x-3 select-none">
      <div
        className="rounded-xl shadow-lg"
        style={{
          width: size + 8,
          height: size + 8,
          background:
            'conic-gradient(from 200deg at 50% 50%, #00e5ff 0deg, #4361ee 120deg, #7c3aed 240deg, #00e5ff 360deg)',
        }}
      />
      <div className="leading-tight">
        <div className="text-white font-extrabold tracking-tight" style={{ fontSize: size }}>
          CampusQuest
        </div>
        {subtitle && (
          <div className="text-xs text-white/70 mt-0.5">
            {subtitle}
          </div>
        )}
      </div>
    </div>
  );
}
