'use client';

import Link from 'next/link';
import { useState } from 'react';
import type { ArchiveResource } from '@/content/types';
import { KIND_LABEL, KindIcon, isAvailable } from './kinds';

const actionClass =
  'inline-flex items-center gap-2 rounded-full border border-[#171219]/15 bg-white px-4 py-2 font-display text-sm font-semibold text-[#171219] transition-colors hover:border-[#587FDA] hover:text-[#587FDA]';

/**
 * A topic's resources, Khan Academy style: the ordered list down the
 * side, the selected resource embedded beside it. Nothing opens in a new
 * tab unless the reader asks for it with the buttons under the embed.
 */
export default function ModuleViewer({ resources }: { resources: ArchiveResource[] }) {
  const firstReady = Math.max(0, resources.findIndex(isAvailable));
  const [index, setIndex] = useState(firstReady);
  const [version, setVersion] = useState(0);

  const current = resources[index]!;
  const versions = current.versions ?? [];
  const file = versions[Math.min(version, Math.max(versions.length - 1, 0))];

  const select = (i: number) => {
    setIndex(i);
    setVersion(0);
  };

  const step = (dir: 1 | -1) => {
    for (let i = index + dir; i >= 0 && i < resources.length; i += dir) {
      if (isAvailable(resources[i]!)) return i;
    }
    return -1;
  };
  const prev = step(-1);
  const next = step(1);

  const videoSrc = current.videoId ? `https://www.youtube.com/embed/${current.videoId}` : current.embedUrl;
  const videoLink = current.videoId
    ? `https://www.youtube.com/watch?v=${current.videoId}`
    : current.embedUrl?.replace(/\/preview$/, '/view');

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)] lg:gap-10">
      {/* ─── Lesson list ─────────────────────────────────────────────── */}
      <nav aria-label="Module resources" className="lg:sticky lg:top-28 lg:self-start">
        <p className="voe-eyebrow mb-4">In this module</p>
        <ol className="overflow-hidden rounded-3xl bg-white shadow-[0_12px_32px_rgba(14,26,51,0.08)]">
          {resources.map((r, i) => {
            const ready = isAvailable(r);
            const active = i === index;
            return (
              <li key={r.id} className={i === 0 ? '' : 'border-t border-[#171219]/[0.07]'}>
                <button
                  type="button"
                  disabled={!ready}
                  aria-current={active ? 'true' : undefined}
                  onClick={() => select(i)}
                  className={`flex w-full items-start gap-3.5 px-5 py-4 text-left transition-colors ${
                    active ? 'bg-[#E6EDFC]' : ready ? 'hover:bg-[#F8FAFE]' : 'cursor-not-allowed'
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                      active
                        ? 'bg-[#587FDA] text-white'
                        : ready
                          ? 'bg-[#F1F5FD] text-[#587FDA]'
                          : 'bg-[#F1F5FD] text-[#4A5568]/50'
                    }`}
                  >
                    <KindIcon kind={r.kind} />
                  </span>
                  <span className="min-w-0">
                    <span
                      className={`block font-display text-[15px] font-semibold leading-snug ${
                        ready ? 'text-[#171219]' : 'text-[#4A5568]/70'
                      }`}
                    >
                      {r.title}
                    </span>
                    <span className="mt-0.5 block text-xs text-[#4A5568]/80">
                      {KIND_LABEL[r.kind]}
                      {!ready && ' · Coming soon'}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>

      {/* ─── Viewer ──────────────────────────────────────────────────── */}
      <div className="min-w-0">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="voe-eyebrow mb-2">
              {KIND_LABEL[current.kind]} · {index + 1} of {resources.length}
            </p>
            <h2 className="voe-display-sm font-display text-[#171219]">{current.title}</h2>
          </div>
          {versions.length > 1 && (
            <div role="tablist" aria-label="Presentation version" className="flex gap-1 rounded-full bg-[#F1F5FD] p-1">
              {versions.map((v, i) => (
                <button
                  key={v.label}
                  role="tab"
                  type="button"
                  aria-selected={i === version}
                  onClick={() => setVersion(i)}
                  className={`rounded-full px-4 py-1.5 font-display text-sm font-semibold transition-colors ${
                    i === version ? 'bg-[#587FDA] text-white' : 'text-[#4A5568] hover:text-[#171219]'
                  }`}
                >
                  {v.label}
                </button>
              ))}
            </div>
          )}
        </div>
        {current.description && <p className="mt-3 max-w-2xl leading-relaxed text-[#4A5568]">{current.description}</p>}

        <div className="mt-6">
          {!isAvailable(current) ? (
            <div className="rounded-3xl border border-dashed border-[#171219]/15 bg-[#F8FAFE] px-8 py-16 text-center">
              <p className="font-display text-lg font-bold text-[#171219]">Coming soon</p>
              <p className="mt-2 text-[#4A5568]">This resource is still being prepared.</p>
            </div>
          ) : current.kind === 'article' && current.href ? (
            <div className="rounded-3xl bg-[#F1F5FD] p-8 md:p-10">
              <p className="max-w-xl leading-relaxed text-[#4A5568]">
                This article opens on its own page so it can be read in full.
              </p>
              <Link href={current.href} className="voe-btn voe-btn--primary mt-6">
                Read the article
              </Link>
            </div>
          ) : videoSrc ? (
            <>
              <div className="relative aspect-video overflow-hidden rounded-2xl bg-[#171219] shadow-[0_18px_44px_rgba(14,26,51,0.16)]">
                <iframe
                  key={videoSrc}
                  src={videoSrc}
                  title={current.title}
                  className="absolute inset-0 h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              {videoLink && (
                <div className="mt-4 flex flex-wrap gap-3">
                  <a href={videoLink} target="_blank" rel="noopener noreferrer" className={actionClass}>
                    Open in new tab ↗
                  </a>
                </div>
              )}
            </>
          ) : file ? (
            <>
              <div className="overflow-hidden rounded-2xl bg-[#F1F5FD] shadow-[0_18px_44px_rgba(14,26,51,0.16)]">
                <iframe
                  key={file.file}
                  src={`${encodeURI(file.file)}#view=FitH&navpanes=0`}
                  title={`${current.title} (${file.label})`}
                  className="block h-[70vh] min-h-[420px] w-full"
                />
              </div>
              <div className="mt-4 flex flex-wrap gap-3">
                <a href={encodeURI(file.file)} target="_blank" rel="noopener noreferrer" className={actionClass}>
                  Open in new tab ↗
                </a>
                <a href={encodeURI(file.file)} download className={actionClass}>
                  Download ↓
                </a>
              </div>
            </>
          ) : null}
        </div>

        <div className="mt-10 flex justify-between gap-4 border-t border-[#171219]/10 pt-6">
          <button
            type="button"
            disabled={prev < 0}
            onClick={() => select(prev)}
            className="font-display text-sm font-semibold text-[#587FDA] transition-colors hover:text-[#4A6FCC] disabled:invisible"
          >
            ← Previous
          </button>
          <button
            type="button"
            disabled={next < 0}
            onClick={() => select(next)}
            className="font-display text-sm font-semibold text-[#587FDA] transition-colors hover:text-[#4A6FCC] disabled:invisible"
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  );
}
