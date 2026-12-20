import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageHero from '@/components/Layout/PageHero';
import ModuleViewer from '@/components/Archive/ModuleViewer';
import { isAvailable } from '@/components/Archive/kinds';
import { resourcesPage } from '@/content';

const topics = resourcesPage.archive.topics;

function openTopics() {
  return topics.filter((t) => t.resources.some(isAvailable));
}

export function generateStaticParams() {
  return openTopics().map((t) => ({ topic: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ topic: string }> }) {
  const { topic: slug } = await params;
  const topic = topics.find((t) => t.slug === slug);
  return topic
    ? { title: `${topic.title} | Equity Archive | Voices of Equity`, description: topic.description }
    : {};
}

export default async function ArchiveTopicPage({ params }: { params: Promise<{ topic: string }> }) {
  const { topic: slug } = await params;
  const open = openTopics();
  const at = open.findIndex((t) => t.slug === slug);
  const topic = open[at];
  if (!topic) notFound();

  const nextTopic = open[(at + 1) % open.length]!;

  return (
    <main className="min-h-screen">
      <PageHero
        eyebrow="Equity Archive · Module"
        title={topic.title}
        subtitle={topic.description}
        height="min-h-[46vh]"
      />

      <section className="voe-section voe-ground-white">
        <div className="voe-container">
          <Link
            href="/resources/archive"
            className="group mb-10 inline-flex items-center gap-2 font-display text-sm font-semibold text-[#587FDA] transition-colors hover:text-[#4A6FCC]"
          >
            <span aria-hidden className="transition-transform duration-300 group-hover:-translate-x-1">←</span>
            All topics
          </Link>

          <ModuleViewer key={topic.slug} resources={topic.resources} />
        </div>
      </section>

      {nextTopic.slug !== topic.slug && (
        <section className="voe-section voe-ground-blue-deep voe-texture">
          <div className="voe-container text-center">
            <p className="voe-eyebrow mb-3">Up next</p>
            <h2 className="voe-display-md font-display mb-8 text-white">{nextTopic.title}</h2>
            <Link href={`/resources/archive/${nextTopic.slug}`} className="voe-btn voe-btn--on-dark">
              View Module
            </Link>
          </div>
        </section>
      )}
    </main>
  );
}
