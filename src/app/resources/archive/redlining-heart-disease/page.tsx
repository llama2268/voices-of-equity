import ArchiveArticle from '@/components/Archive/ArchiveArticle';
import { redliningArticle } from '@/content/articles/redlining-heart-disease';

export const metadata = {
  title: `${redliningArticle.title} | Voices of Equity`,
  description: redliningArticle.subtitle,
};

const TAGS = ['Redlining', 'Cardiovascular Health', 'Structural Racism', 'Environmental Justice', 'Social Determinants'];

export default function Page() {
  return <ArchiveArticle article={redliningArticle} tags={TAGS} />;
}
