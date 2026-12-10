'use client';

import { useState } from 'react';
import type { DocumentaryEpisode } from '@/content/types';

export default function DocumentaryPlayer({ episodes }: { episodes: DocumentaryEpisode[] }) {
  const released = episodes.filter((e) => e.videoId);
  const [current, setCurrent] = useState(released[0]);
  if (!current) return null;

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
      <div className="relative aspect-video overflow-hidden rounded-2xl bg-[#171219] shadow-[0_18px_44px_rgba(14,26,51,0.25)]">
        <iframe
          key={current.videoId}
          src={`https://www.youtube.com/embed/${current.videoId}`}
          title={current.title}
          className="absolute inset-0 h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
      <ol className="max-h-[420px] space-y-2 overflow-y-auto rounded-2xl bg-white/[0.06] p-3 ring-1 ring-white/15">
        {released.map((ep) => {
          const active = ep.episode === current.episode;
          return (
            <li key={ep.episode}>
              <button
                type="button"
                onClick={() => setCurrent(ep)}
                aria-current={active ? 'true' : undefined}
                className={`flex w-full items-center gap-3 rounded-xl p-2.5 text-left transition-colors ${
                  active ? 'bg-white text-[#171219]' : 'text-white hover:bg-white/10'
                }`}
              >
                <img
                  src={`https://img.youtube.com/vi/${ep.videoId}/mqdefault.jpg`}
                  alt=""
                  className="h-12 w-20 flex-shrink-0 rounded-md object-cover"
                />
                <span className="min-w-0">
                  <span className={`block font-display text-[11px] font-semibold uppercase tracking-[0.16em] ${active ? 'text-[#587FDA]' : 'text-white/70'}`}>
                    Episode {ep.episode}
                  </span>
                  <span className="block truncate text-sm font-semibold">{ep.title}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
