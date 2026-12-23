import { loadFullText, scanFullText } from './fulltext';
import type { Lang } from '@/i18n/config';

let latest = 0;
self.onmessage = async ({ data }: MessageEvent<{ id: number; lang: Lang; query: string }>) => {
  latest = data.id;
  const corpus = await loadFullText(data.lang);
  if (latest === data.id) self.postMessage({ id: data.id, hits: scanFullText(corpus, data.query) });
};
