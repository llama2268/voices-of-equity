import ArchiveArticle from '@/components/Archive/ArchiveArticle';
import { tuskegeeArticle } from '@/content/articles/tuskegee-syphilis-study';

export const metadata = {
  title: `${tuskegeeArticle.title} | Voices of Equity`,
  description: tuskegeeArticle.subtitle,
};

const TAGS = ['Medical Mistrust', 'Research Ethics', 'Structural Racism', 'Informed Consent'];

export default function Page() {
  return <ArchiveArticle article={tuskegeeArticle} tags={TAGS} />;
}
