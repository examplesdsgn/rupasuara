import React from 'react';

export default function ArtworkVisual({ item }) {
  const bg = item.palette?.[0] || '#18181B';
  const accent = item.palette?.[1] || '#F8F7F4';
  return (
    <div
      className={`relative w-full ${item.aspect || 'aspect-[4/3]'} flex flex-col items-center justify-center p-6 text-center select-none overflow-hidden`}
      style={{ backgroundColor: bg }}
    >
      <div
        className="w-full h-full border-2 border-white/30 flex flex-col items-center justify-center p-4"
        style={{ backgroundColor: `${accent}33` }}
      >
        <span className="font-mono text-[11px] tracking-widest uppercase text-white/80 mb-2">
          {item.year} • {item.medium}
        </span>
        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white leading-tight drop-shadow">
          {item.title}
        </h3>
        <p className="mt-2 text-xs text-white/80 font-sans">{item.creator}</p>
      </div>
    </div>
  );
}
