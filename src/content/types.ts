// Centralized type definitions for all content

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  shortBio: string;
  fullBio: string;
  email: string;
  linkedin: string;
}

/**
 * Board of Advisors: a portrait, a name and a title. An advisor who has
 * sent a biography also gets a profile page behind the card; the others
 * stay static until theirs arrives.
 */
export interface Advisor {
  id: string;
  name: string;
  role: string;
  image: string;
  fullBio?: string;
  email?: string;
  linkedin?: string;
}

export interface Engineer {
  id: string;
  name: string;
  role: string;
  image: string;
  shortBio: string;
  fullBio: string;
  email: string;
  linkedin: string;
}

export interface Media {
  id: string;
  name: string;
  role: string;
  image: string;
  shortBio: string;
  fullBio: string;
  email: string;
  linkedin: string;
}

export interface Education {
  id: string;
  name: string;
  role: string;
  image: string;
  shortBio: string;
  fullBio: string;
  email: string;
  linkedin: string;
}

export interface Outreach {
  id: string;
  name: string;
  role: string;
  image: string;
  shortBio: string;
  fullBio: string;
  email: string;
  linkedin: string;
}

export interface Philanthrophy {
  id: string;
  name: string;
  role: string;
  image: string;
  shortBio: string;
  fullBio: string;
  email: string;
  linkedin: string;
}

export interface VOX {
  id: string;
  name: string;
  role: string;
  image: string;
  shortBio: string;
  fullBio: string;
  email: string;
  linkedin: string;
}

export interface Chapter {
  name: string;
  location: string;
  established: string;
  members?: number;
  image: string;
  achievements?: string[];
  leadership?: {
    president: string;
    vicePresident: string;
    contact: string;
  };
  featured?: boolean;
  slug: string;
  stats?: Array<{ label: string; value: string }>;
  link?: string;
}

export interface Stat {
  value: string;
  label: string;
  description?: string;
}

export interface Initiative {
  title: string;
  description: string;
  icon: string;
  image: string;
}

export interface TimelineEvent {
  year: string | number;
  title?: string;
  description?: string;
  side?: "left" | "right";
}

export interface NavItem {
  title: string;
  href?: string;
  submenu?: Array<{ title: string; href: string }>;
}

export interface Video {
  videoId: string;
  title: string;
  description: string;
}

export interface DocumentaryEpisode {
  episode: number;
  title: string;
  description: string;
  videoId?: string;
  status: "released" | "coming-soon";
}

export interface ResearchPaper {
  title: string;
  authors: string;
  year: string;
  description: string;
  link: string;
}

export interface Guide {
  title: string;
  description: string;
  icon: string;
  link: string;
}

export interface Requirement {
  title: string;
  description: string;
}

export interface ArchiveItem {
  id: string;
  title: string;
  description: string;
  type:
    | "article"
    | "video"
    | "training"
    | "interview"
    | "module"
    | "op-ed"
    | "resource";
  date: string;
  author?: string;
  tags: string[];
  url?: string;
  image?: string;
  featured?: boolean;
  videoId?: string;
  subtitle?: string;
  content?: ArticleSection[];
}

export interface ArticleSection {
  type: "paragraph" | "heading" | "list" | "citation";
  text?: string;
  items?: string[];
}

export interface ChapterReflection {
  chapterName: string;
  president: {
    name: string;
    title: string;
    headshot?: string;
  };
  quote: string;
  images: string[];
  semester: string;
  featured?: boolean;
}


export type StatementSegment = string | { em: string }

export interface StatementPageContent {
  navTitle: string
  title: string
  eyebrow: string
  heading: string
  paragraphs: StatementSegment[][]
  signature: string
  date: string
}

/* ── Equity Archive ─────────────────────────────────────────────────────
   Topics shown as tiles; each opens a module page listing its resources
   in teaching order. A resource with nothing to show yet (no video, file
   or article behind it) is listed as "coming soon". */
export interface ArchiveVersion {
  /** e.g. "Interactive", "Lecture 1", "Lecture 2" */
  label: string;
  file: string;
}

export interface ArchiveResource {
  id: string;
  title: string;
  kind: "video" | "presentation" | "article" | "activity";
  description?: string;
  /** YouTube video id */
  videoId?: string;
  /** Any other embeddable player (e.g. a Drive preview link) */
  embedUrl?: string;
  /** Slide decks / PDFs; more than one entry shows a version switcher */
  versions?: ArchiveVersion[];
  /** On-site article */
  href?: string;
}

export interface ArchiveTopic {
  slug: string;
  title: string;
  description: string;
  resources: ArchiveResource[];
}

export interface ArchiveFeatured {
  id: string;
  /** e.g. "NHEW 2026 · Keynote" */
  event: string;
  title: string;
  featuring: string;
  description: string;
  videoId?: string;
}

export type CbiRegion = "Northeast" | "South" | "Midwest" | "West Coast" | "International";

export interface CbiEntry {
  id: string;
  chapter: string;
  region: CbiRegion;
  /** One of the CBI priority themes */
  priority: string;
  /** Shown first, with partner and concrete work */
  spotlight?: boolean;
  partner?: string;
  summary: string;
}

export interface ArchiveArticleContent {
  title: string;
  subtitle: string;
  author: string;
  date: string;
  sections: ArticleSection[];
}
