import ArchiveArticle from '@/components/Archive/ArchiveArticle';
import { sterilizationArticle } from '@/content/articles/forced-sterilization-native-american-women';

export const metadata = {
  title: `${sterilizationArticle.title} | Voices of Equity`,
  description: sterilizationArticle.subtitle,
};

const TAGS = ['Indian Health Service', 'Reproductive Health', 'Informed Consent', 'Native Health'];

export default function Page() {
  return <ArchiveArticle article={sterilizationArticle} tags={TAGS} />;
}
