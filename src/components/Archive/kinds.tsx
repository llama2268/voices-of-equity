import type { ArchiveResource } from '@/content/types';

export const KIND_LABEL: Record<ArchiveResource['kind'], string> = {
  video: 'Video',
  presentation: 'Presentation',
  article: 'Article',
  activity: 'Activity',
};

export function isAvailable(r: ArchiveResource) {
  return Boolean(r.videoId || r.embedUrl || r.versions?.length || r.href);
}

export function KindIcon({ kind, className = 'h-4 w-4' }: { kind: ArchiveResource['kind']; className?: string }) {
  const common = {
    className,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  };
  switch (kind) {
    case 'video':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M10 8.5v7l6-3.5-6-3.5z" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'presentation':
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="12" rx="2" />
          <path d="M12 16v4M8 20h8" />
        </svg>
      );
    case 'article':
      return (
        <svg {...common}>
          <path d="M6 3h9l4 4v14H6z" />
          <path d="M9 11h7M9 15h7M9 7h3" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M10 3h4v3a2 2 0 1 0 4 0h3v5h-3a2 2 0 1 0 0 4h3v6H3v-6h3a2 2 0 1 0 0-4H3V6h3a2 2 0 1 0 4 0V3z" />
        </svg>
      );
  }
}
