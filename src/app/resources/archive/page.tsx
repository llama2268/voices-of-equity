import PageLayout from '@/components/Layout/PageLayout';
import Reveal from '@/components/Animation/Reveal';
import { Edge, GROUND } from '@/components/Layout/Seam';
import CbiArchive from '@/components/Archive/CbiArchive';
import TopicExplorer from '@/components/Archive/TopicExplorer';
import DocumentaryPlayer from '@/components/Archive/DocumentaryPlayer';
import HashScroll from '@/components/Archive/HashScroll';
import { KindIcon } from '@/components/Archive/kinds';
import { resourcesPage } from '@/content';
import type { ArchiveFeatured } from '@/content/types';

export const metadata = {
  title: 'Equity Archive | Voices of Equity',
  description: resourcesPage.archive.subtitle,
};

function FeaturedCard({ item }: { item: ArchiveFeatured }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-[0_18px_44px_rgba(14,26,51,0.12)]">
      <div className="relative aspect-video bg-[#16264A]">
        {item.videoId ? (
          <iframe
            src={`https://www.youtube.com/embed/${item.videoId}`}
            title={item.title}
            className="absolute inset-0 h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <div className="voe-texture absolute inset-0 flex flex-col items-center justify-center gap-3 text-white">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/10">
              <KindIcon kind="video" className="h-7 w-7" />
            </span>
            <p className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-white/80">Recording coming soon</p>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-7">
        <p className="font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-[#587FDA]">{item.event}</p>
        <h3 className="mt-2 font-display text-xl font-bold leading-snug text-[#171219]">{item.title}</h3>
        <p className="mt-2 text-sm font-semibold text-[#4A5568]">{item.featuring}</p>
        <p className="mt-3 leading-relaxed text-[#4A5568]">{item.description}</p>
      </div>
    </article>
  );
}

function SectionHead({ title, lead }: { title: string; lead: string }) {
  return (
    <Reveal variant="fade">
      <h2 className="voe-display-md font-display text-[#171219]">{title}</h2>
      <p className="voe-lead mb-10 mt-3 max-w-2xl">{lead}</p>
    </Reveal>
  );
}

export default function ArchivePage() {
  const { title, subtitle, featured, topics, cbi, cbiPriorities } = resourcesPage.archive;
  const { episodes, description: docDescription } = resourcesPage.main.content.documentary;

  return (
    <PageLayout
      title={title}
      subtitle={subtitle}
      eyebrow="Equity Archive"
      image="/impact-photos/binghamton-2.jpg"
      imageAlt="A chapter presentation in a classroom"
    >
      <HashScroll />
      <section id="featured" className="voe-section voe-ground-white scroll-mt-24">
        <div className="voe-container">
          <SectionHead
            title="Featured"
            lead="Our newest recordings: the keynote and speaker panel from National Health Equity Week 2026."
          />
          <div className="grid gap-6 lg:grid-cols-2">
            {featured.map((item) => (
              <Reveal key={item.id} variant="up" className="h-full">
                <FeaturedCard item={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="cbi-archive" className="voe-section voe-section--tight-top voe-ground-white scroll-mt-24">
        <div className="voe-container border-t border-[#171219]/10 pt-16 md:pt-20">
          <SectionHead
            title="CBI Archive"
            lead="Every chapter runs a community-based initiative on a health priority identified in its own community's health assessments. Explore what chapters are working on, by region or by priority."
          />
          <CbiArchive entries={cbi} priorities={cbiPriorities} />
        </div>
      </section>

      <Edge from={GROUND.white} size="sm" />
      <section id="educational-topics" className="voe-section voe-section--tight-top voe-ground-blue-soft scroll-mt-24">
        <div className="voe-container">
          <SectionHead
            title="Educational Topics"
            lead="Each topic gathers everything we have on it: videos, curriculum modules, and articles. Filter to see which topics have the kind of material you need."
          />
          <TopicExplorer topics={topics} />
        </div>
      </section>

      <section id="documentary" className="voe-section voe-ground-navy voe-texture scroll-mt-24">
        <div className="voe-container">
          <Reveal variant="fade">
            <h2 className="voe-display-md font-display text-white">B.A.D. Documentary</h2>
            <p className="voe-lead mb-10 mt-3 max-w-2xl">{docDescription}</p>
          </Reveal>
          <DocumentaryPlayer episodes={episodes} />
        </div>
      </section>
    </PageLayout>
  );
}
