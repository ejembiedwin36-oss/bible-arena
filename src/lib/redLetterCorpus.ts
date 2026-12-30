import { useEffect, useState } from 'react';
import type { RedLetterSegment } from './redLetter';

type Span = { start: number; end: number };
type AnnotatedVerse = { text: string; spans: Span[]; addedWords?: Span[] };
type CorpusBook = Record<string, Record<string, AnnotatedVerse>>;
export type RedLetterLoadState = { data: CorpusBook | null; loading: boolean; error: boolean };

// Bundled at build time, not fetched from GitHub in the reader's browser.
// This prevents external network failures from silently hiding all red letters.
const loaders: Record<string, () => Promise<{ default: CorpusBook }>> = {
  matthew: () => import('../data/redLetters/Matthew.json'),
  mark: () => import('../data/redLetters/Mark.json'),
  luke: () => import('../data/redLetters/Luke.json'),
  john: () => import('../data/redLetters/John.json'),
  acts: () => import('../data/redLetters/Acts.json'),
  '1 corinthians': () => import('../data/redLetters/1Corinthians.json'),
  '2 corinthians': () => import('../data/redLetters/2Corinthians.json'),
  revelation: () => import('../data/redLetters/Revelation.json'),
};
// WEB annotations are curated separately; never reuse KJV offsets for translated text.
const webLoaders: Record<string, () => Promise<{ default: CorpusBook }>> = {
  matthew: () => import('../data/webRedLetters/Matthew.json'),
  john: () => import('../data/webRedLetters/John.json'),
};
const asvLoaders: Record<string, () => Promise<{ default: CorpusBook }>> = {
  matthew: () => import('../data/asvRedLetters/Matthew.json'),
  john: () => import('../data/asvRedLetters/John.json'),
};
const yltLoaders: Record<string, () => Promise<{ default: CorpusBook }>> = {
  matthew: () => import('../data/yltRedLetters/Matthew.json'),
  john: () => import('../data/yltRedLetters/John.json'),
};
// BSB John annotations are reviewed chapter-by-chapter; unannotated verses remain normal text.
// Never fall back to KJV offsets or the database's whole-verse marker for another translation.
const bsbLoaders: Record<string, () => Promise<{ default: CorpusBook }>> = {
  matthew: () => import('../data/bsbRedLetters/Matthew.json'),
  john: () => import('../data/bsbRedLetters/John.json'),
};
const loadersByVersion: Record<string, Record<string, () => Promise<{ default: CorpusBook }>>> = {
  KJV: loaders,
  WEB: webLoaders,
  ASV: asvLoaders,
  BSB: bsbLoaders,
  YLT: yltLoaders,
};
export function supportsRedLetterVersion(version: string): boolean {
  return Object.prototype.hasOwnProperty.call(loadersByVersion, version.toUpperCase());
}

const cache = new Map<string, Promise<CorpusBook | null>>();
async function loadBook(book: string, version: string): Promise<CorpusBook | null> {
  const key = book.toLowerCase();
  const versionLoaders = loadersByVersion[version];
  if (!versionLoaders) return null;
  const loader = versionLoaders[key];
  if (!loader) return null;
  const cacheKey = `${version}:${key}`;
  if (!cache.has(cacheKey)) cache.set(cacheKey, loader().then((module) => module.default).catch(() => null));
  return (await cache.get(cacheKey)) ?? null;
}

export function useRedLetterBook(book: string | undefined, enabled: boolean, version = 'KJV'): RedLetterLoadState {
  const [state, setState] = useState<RedLetterLoadState>({ data: null, loading: false, error: false });
  useEffect(() => {
    let active = true;
    const versionLoaders = loadersByVersion[version];
    const supported = Boolean(book && versionLoaders?.[book.toLowerCase()]);
    setState({ data: null, loading: enabled && supported, error: false });
    if (enabled && book && supported) void loadBook(book, version).then((data) => {
      if (active) setState({ data, loading: false, error: !data });
    });
    return () => { active = false; };
  }, [book, enabled, version]);
  return state;
}

export function alignRedLetters(source: string, displayed: string, spans: Span[], addedWords: Span[] = []): RedLetterSegment[] {
  if (source !== displayed) return [{ text: displayed, red: false }];
  const characters = Array.from(displayed);
  const valid = [...spans, ...addedWords].every((span) =>
    Number.isInteger(span.start) && Number.isInteger(span.end) &&
    span.start >= 0 && span.end <= characters.length && span.start < span.end,
  );
  if (!valid) return [{ text: displayed, red: false }];
  const red = Array(characters.length).fill(false) as boolean[];
  for (const span of spans) for (let i = span.start; i < span.end; i++) red[i] = true;
  // Translator-added KJV words within marked speech should also be red.
  // Never extend coloring across narration or outside marked speech.
  for (const word of addedWords) {
    let left = word.start;
    while (left > 0 && /\s/.test(characters[left - 1])) left--;
    let right = word.end;
    while (right < characters.length && /\s/.test(characters[right])) right++;
    if (left > 0 && right < characters.length && red[left - 1] && red[right]) {
      for (let i = left; i < right; i++) red[i] = true;
    }
  }
  const result: RedLetterSegment[] = [];
  for (let i = 0; i < characters.length; i++) {
    const previous = result[result.length - 1];
    if (previous && previous.red === red[i]) previous.text += characters[i];
    else result.push({ text: characters[i], red: red[i] });
  }
  return result;
}

export function redLetterVerse(data: CorpusBook | null, chapter: number, verse: number, displayed: string): RedLetterSegment[] {
  const annotation = data?.[String(chapter)]?.[String(verse)];
  return annotation ? alignRedLetters(annotation.text, displayed, annotation.spans, annotation.addedWords) : [{ text: displayed, red: false }];
}
