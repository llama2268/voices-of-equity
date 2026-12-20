'use client';

import Link from 'next/link';
import { useState } from 'react';
import type { ArchiveResource, ArchiveTopic } from '@/content/types';
import { KIND_LABEL, KindIcon, isAvailable } from './kinds';

const FILTERS = [
  { id: 'all', label: 'All topics', kinds: null },
  { id: 'video', label: 'Videos', kinds: ['video'] },
  { id: 'curriculum', label: 'Curriculum', kinds: ['presentation', 'activity'] },
  { id: 'article', label: 'Articles', kinds: ['article'] },
] as const;
type FilterId = (typeof FILTERS)[number]['id'];

const ACCENTS = ['#587FDA', '#2A8D87', '#F47B67'];

function kindsIn(resources: ArchiveResource[]) {
  const ready = resources.filter(isAvailable);
  return Array.from(new Set(ready.map((r) => r.kind))).map((kind) => ({
    kind,
    count: ready.filter((r) => r.kind === kind).length,
  }));
}

function TopicTile({ topic, index }: { topic: ArchiveTopic; index: number }) {
  const accent = ACCENTS[index % ACCENTS.length];
  const open = topic.resources.some(isAvailable);
  const kinds = kindsIn(topic.resources);

  const body = (
    <>
      <span aria-hidden className="absolute inset-x-0 top-0 h-1.5" style={{ background: accent }} />
      <h3 className="font-display text-2xl font-bold tracking-tight text-[#171219] transition-colors duration-300 group-hover:text-[#587FDA]">
        {topic.title}
      </h3>
      <p className="mt-3 leading-relaxed text-[#4A5568]">{topic.description}</p>
      {kinds.length > 0 && (
        <ul className="mt-5 flex flex-wrap gap-2">
          {kinds.map(({ kind, count }) => (
            <li key={kind} className="inline-flex items-center gap-1.5 rounded-full bg-[#F1F5FD] px-2.5 py-1 text-xs text-[#4A5568]">
              <KindIcon kind={kind} className="h-3.5 w-3.5" />
              {count} {KIND_LABEL[kind]}
              {count > 1 ? 's' : ''}
            </li>
          ))}
        </ul>
      )}
      <div className="mt-auto pt-7">
        {open ? (
          <span className="inline-flex items-center gap-2 font-display text-sm font-semibold text-[#587FDA]">
            View Module
            <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </span>
        ) : (
          <span className="font-display text-sm font-semibold text-[#4A5568]/70">Coming soon</span>
        )}
      </div>
    </>
  );

  const shell =
    'voe-card group relative flex h-full flex-col overflow-hidden rounded-3xl bg-white p-7 shadow-[0_12px_32px_rgba(14,26,51,0.08)]';

  return open ? (
    <Link
      href={`/resources/archive/${topic.slug}`}
      className={`${shell} transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_20px_48px_rgba(14,26,51,0.14)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#587FDA] focus-visible:ring-offset-4`}
    >
      {body}
    </Link>
  ) : (
    <div className={`${shell} opacity-80`}>{body}</div>
  );
}

/**
 * Topic boxes, filterable by the kind of material inside them. Filtering
 * keeps the boxes and shows only the topics that have that kind.
 */
export default function TopicExplorer({ topics }: { topics: ArchiveTopic[] }) {
  const [filter, setFilter] = useState<FilterId>('all');
  const kinds = FILTERS.find((f) => f.id === filter)!.kinds as readonly string[] | null;
  const shown = kinds
    ? topics.filter((t) => t.resources.some((r) => isAvailable(r) && kinds.includes(r.kind)))
    : topics;

  return (
    <div>
      <div role="tablist" aria-label="Filter topics by material" className="mb-10 inline-flex flex-wrap gap-1 rounded-3xl bg-white p-1 sm:rounded-full shadow-[0_6px_18px_rgba(14,26,51,0.06)]">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            role="tab"
            type="button"
            aria-selected={filter === f.id}
            onClick={() => setFilter(f.id)}
            className={`rounded-full px-5 py-2 font-display text-sm font-semibold transition-colors ${
              filter === f.id ? 'bg-[#587FDA] text-white' : 'text-[#4A5568] hover:text-[#171219]'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((topic) => (
          <TopicTile key={topic.slug} topic={topic} index={topics.indexOf(topic)} />
        ))}
      </div>
    </div>
  );
}
