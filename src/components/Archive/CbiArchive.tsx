'use client';

import { useState } from 'react';
import type { CbiEntry, CbiRegion } from '@/content/types';

const REGIONS: CbiRegion[] = ['Northeast', 'South', 'Midwest', 'West Coast', 'International'];
const VIEWS = [
  { id: 'spotlight', label: 'Spotlight' },
  { id: 'region', label: 'By region' },
  { id: 'priority', label: 'By priority' },
] as const;
type View = (typeof VIEWS)[number]['id'];

function CbiCard({ entry }: { entry: CbiEntry }) {
  return (
    <article
      className={`flex h-full flex-col rounded-3xl p-6 ${
        entry.spotlight
          ? 'bg-white shadow-[0_12px_32px_rgba(14,26,51,0.10)]'
          : 'border border-[#171219]/[0.08] bg-white'
      }`}
    >
      <p className="font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-[#587FDA]">{entry.region}</p>
      <h4 className="mt-2 font-display text-lg font-bold leading-snug text-[#171219]">{entry.chapter}</h4>
      <span className="mt-3 self-start rounded-full bg-[#DFF2F0] px-3 py-1 text-xs font-medium text-[#23736E]">
        {entry.priority}
      </span>
      <p className="mt-4 text-sm leading-relaxed text-[#4A5568]">{entry.summary}</p>
      {entry.partner && (
        <p className="mt-auto pt-5 text-xs text-[#4A5568]/90">
          <span className="font-display font-semibold uppercase tracking-[0.12em] text-[#171219]/60">Partner</span>{' '}
          {entry.partner}
        </p>
      )}
    </article>
  );
}

function Group({ title, entries }: { title: string; entries: CbiEntry[] }) {
  if (entries.length === 0) return null;
  return (
    <div className="border-t border-[#171219]/10 pt-8 first:border-t-0 first:pt-0">
      <div className="mb-5 flex items-baseline gap-3">
        <h3 className="font-display text-xl font-bold text-[#171219]">{title}</h3>
        <span className="text-sm text-[#4A5568]">
          {entries.length} chapter{entries.length === 1 ? '' : 's'}
        </span>
      </div>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {entries.map((e) => (
          <CbiCard key={e.id} entry={e} />
        ))}
      </div>
    </div>
  );
}

/**
 * One box per chapter's community-based initiative. Spotlight shows the
 * most developed ones; the other views show every chapter, grouped.
 */
export default function CbiArchive({ entries, priorities }: { entries: CbiEntry[]; priorities: string[] }) {
  const [view, setView] = useState<View>('spotlight');
  const byName = (a: CbiEntry, b: CbiEntry) => a.chapter.localeCompare(b.chapter);

  return (
    <div>
      <div role="tablist" aria-label="Browse community-based initiatives" className="mb-10 inline-flex flex-wrap gap-1 rounded-3xl bg-[#F1F5FD] p-1 sm:rounded-full">
        {VIEWS.map((v) => (
          <button
            key={v.id}
            role="tab"
            type="button"
            aria-selected={view === v.id}
            onClick={() => setView(v.id)}
            className={`rounded-full px-5 py-2 font-display text-sm font-semibold transition-colors ${
              view === v.id ? 'bg-[#587FDA] text-white' : 'text-[#4A5568] hover:text-[#171219]'
            }`}
          >
            {v.label}
          </button>
        ))}
      </div>

      {view === 'spotlight' && (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {entries
            .filter((e) => e.spotlight)
            .map((e) => (
              <CbiCard key={e.id} entry={e} />
            ))}
        </div>
      )}

      {view === 'region' && (
        <div className="space-y-10">
          {REGIONS.map((r) => (
            <Group key={r} title={r} entries={entries.filter((e) => e.region === r).sort(byName)} />
          ))}
        </div>
      )}

      {view === 'priority' && (
        <div className="space-y-10">
          {priorities.map((p) => (
            <Group key={p} title={p} entries={entries.filter((e) => e.priority === p).sort(byName)} />
          ))}
        </div>
      )}
    </div>
  );
}
