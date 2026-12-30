import { describe, expect, it } from 'vitest';
import { alignRedLetters, redLetterVerse, supportsRedLetterVersion } from './redLetterCorpus';
import john from '../data/redLetters/John.json';
import matthew from '../data/redLetters/Matthew.json';
import asvMatthew from '../data/asvRedLetters/Matthew.json';
import bsbMatthew from '../data/bsbRedLetters/Matthew.json';
import yltMatthew from '../data/yltRedLetters/Matthew.json';


describe('red-letter edition support', () => {
  it.each(['KJV', 'WEB', 'ASV', 'BSB', 'YLT'])('supports %s in the active Reader', (version) => {
    expect(supportsRedLetterVersion(version)).toBe(true);
  });

  it('does not enable unsupported editions', () => {
    expect(supportsRedLetterVersion('UNKNOWN')).toBe(false);
    expect(supportsRedLetterVersion('')).toBe(false);
  });
});

describe('KJV red-letter marker alignment', () => {
  it('bundles the John 4:10 and 4:14 red-letter passages locally', () => {
    for (const verseNumber of ['10', '14']) {
      const verse = john['4'][verseNumber as '10' | '14'];
      expect(redLetterVerse(john, 4, Number(verseNumber), verse.text).some((part) => part.red)).toBe(true);
    }
  });

  it('bundles Matthew 5:8 red letters locally', () => {
    const verse = matthew['5']['8'];
    expect(redLetterVerse(matthew, 5, 8, verse.text)).toEqual([{ text: verse.text, red: true }]);
  });
  it('highlights Matthew 5:8 while preserving the exact verse', () => {
    const verse = 'Blessed are the pure in heart: for they shall see God.';
    const parts = alignRedLetters(verse, verse, [{ start: 0, end: 7 }, { start: 12, end: 54 }]);
    expect(parts.map((part) => part.text).join('')).toBe(verse);
    expect(parts.filter((part) => part.red).map((part) => part.text).join('')).toBe('Blessedthe pure in heart: for they shall see God.');
  });

  it('keeps translated words red within Jesus speech but not in narration', () => {
    const verse = 'Narration: Blessed are the poor in spirit: for theirs is the kingdom of heaven.';
    const start = verse.indexOf('Blessed');
    const parts = alignRedLetters(verse, verse, [{ start, end: start + 7 }, { start: start + 12, end: verse.length }], [{ start: start + 8, end: start + 11 }]);
    expect(parts).toEqual([{ text: 'Narration: ', red: false }, { text: verse.slice(start), red: true }]);
  });

  it('does not color narration outside Jesus speech', () => {
    const verse = 'Jesus said, Peace be unto you.';
    const parts = alignRedLetters(verse, verse, [{ start: 12, end: verse.length }]);
    expect(parts[0]).toEqual({ text: 'Jesus said, ', red: false });
    expect(parts[1].red).toBe(true);
  });

  it('refuses mismatched text and invalid offsets', () => {
    expect(alignRedLetters('KJV wording', 'other wording', [{ start: 0, end: 3 }])).toEqual([{ text: 'other wording', red: false }]);
    expect(alignRedLetters('text', 'text', [{ start: 0, end: 99 }])).toEqual([{ text: 'text', red: false }]);
  });
});

import webMatthew from '../data/webRedLetters/Matthew.json';
import webJohn from '../data/webRedLetters/John.json';

describe('WEB red-letter annotations', () => {
  it('highlights Jesus speech in Matthew 5:8 with exact WEB text', () => {
    const verse = webMatthew['5']['8'];
    expect(redLetterVerse(webMatthew, 5, 8, verse.text)).toEqual([{ text: verse.text, red: true }]);
  });
  it('keeps John 3:3 narration black and speech red', () => {
    const verse = webJohn['3']['3'];
    const parts = redLetterVerse(webJohn, 3, 3, verse.text);
    expect(parts[0]).toEqual({ text: 'Jesus answered him, “', red: false });
    expect(parts.some(part => part.red)).toBe(true);
    expect(parts.map(part => part.text).join('')).toBe(verse.text);
  });
  it('does not invent WEB red letters in unreviewed verses', () => {
    expect(redLetterVerse(webJohn, 3, 2, 'Nicodemus spoke')).toEqual([{ text: 'Nicodemus spoke', red: false }]);
  });
  it('does not apply red letters when WEB wording changes', () => {
    expect(redLetterVerse(webMatthew, 5, 8, 'Changed wording')).toEqual([{ text: 'Changed wording', red: false }]);
  });
});


import yltJohn from '../data/yltRedLetters/John.json';

describe('YLT red-letter annotations', () => {
  it('highlights the exact YLT wording of John 3:16', () => {
    const verse = yltJohn['3']['16'];
    const parts = redLetterVerse(yltJohn, 3, 16, verse.text);
    expect(parts).toEqual([{ text: verse.text, red: true }]);
    expect(parts.map((part) => part.text).join('')).toBe(verse.text);
  });

  it('does not apply YLT red letters when the displayed wording differs', () => {
    const parts = redLetterVerse(yltJohn, 3, 16, 'A different translation wording.');
    expect(parts).toEqual([{ text: 'A different translation wording.', red: false }]);
  });

  it('leaves unannotated YLT verses in normal text', () => {
    expect(redLetterVerse(yltJohn, 3, 15, 'Unannotated YLT verse.')).toEqual([
      { text: 'Unannotated YLT verse.', red: false },
    ]);
  });
});


import asvJohn from '../data/asvRedLetters/John.json';

describe('ASV red-letter annotations', () => {
  it('highlights the exact ASV wording of John 3:16', () => {
    const verse = asvJohn['3']['16'];
    expect(redLetterVerse(asvJohn, 3, 16, verse.text)).toEqual([{ text: verse.text, red: true }]);
  });
  it('does not colour ASV text when the displayed wording differs', () => {
    expect(redLetterVerse(asvJohn, 3, 16, 'Different wording')).toEqual([
      { text: 'Different wording', red: false },
    ]);
  });
});


import bsbJohn from '../data/bsbRedLetters/John.json';

describe('John chapter 1 translation-specific red-letter spans', () => {
  const cases = [
    { version: 'ASV', corpus: asvJohn, annotation: asvJohn['1']['38'], spoken: 'What seek ye?' },
    { version: 'WEB', corpus: webJohn, annotation: webJohn['1']['38'], spoken: '“What are you looking for?”' },
    { version: 'YLT', corpus: yltJohn, annotation: yltJohn['1']['38'], spoken: "'What seek ye?'" },
    { version: 'BSB', corpus: bsbJohn, annotation: bsbJohn['1']['38'], spoken: '“What do you want?”' },
  ];

  it.each(cases)('$version highlights Jesus words without colouring the surrounding dialogue', ({ corpus, annotation, spoken }) => {
    const parts = redLetterVerse(corpus, 1, 38, annotation.text);
    expect(parts.map((part) => part.text).join('')).toBe(annotation.text);
    expect(parts.filter((part) => part.red).map((part) => part.text).join('')).toBe(spoken);
    expect(parts.some((part) => !part.red)).toBe(true);
  });

  it('highlights the exact BSB wording in John 1:51', () => {
    const annotated = bsbJohn['1']['51'];
    const parts = redLetterVerse(bsbJohn, 1, 51, annotated.text);
    expect(parts.filter((part) => part.red).map((part) => part.text).join('')).toBe(
      '“Truly, truly, I tell you, you will all see heaven open and the angels of God ascending and descending on the Son of Man.”',
    );
  });

  it('does not colour a John 1 verse that has not been annotated', () => {
    expect(redLetterVerse(bsbJohn, 1, 1, 'In the beginning was the Word.')).toEqual([
      { text: 'In the beginning was the Word.', red: false },
    ]);
  });
});


import webJohn2 from '../data/webRedLetters/John.json';
import asvJohn2 from '../data/asvRedLetters/John.json';
import yltJohn2 from '../data/yltRedLetters/John.json';

describe('John chapter 2 translation-specific red-letter spans', () => {
  const chapter2Cases = [
    { version: 'KJV', corpus: john, spoken: {
      4: 'Woman, what have I to do with thee? mine hour is not yet come.',
      7: 'Fill the waterpots with water.',
      8: 'Draw out now, and bear unto the governor of the feast.',
      16: "Take these things hence; make not my Father's house an house of merchandise.",
      19: 'Destroy this temple, and in three days I will raise it up.',
    }},
    { version: 'WEB', corpus: webJohn2, spoken: {
      4: '“Woman, what does that have to do with you and me? My hour has not yet come.”',
      7: '“Fill the water pots with water.”',
      8: '“Now draw some out, and take it to the ruler of the feast.”',
      16: '“Take these things out of here! Don’t make my Father’s house a marketplace!”',
      19: '“Destroy this temple, and in three days I will raise it up.”',
    }},
    { version: 'ASV', corpus: asvJohn2, spoken: {
      4: 'Woman, what have I to do with thee? mine hour is not yet come.',
      7: 'Fill the waterpots with water.',
      8: 'Draw out now, and bear unto the ruler of the feast.',
      16: 'Take these things hence; make not my Father’s house a house of merchandise.',
      19: 'Destroy this temple, and in three days I will raise it up.',
    }},
    { version: 'YLT', corpus: yltJohn2, spoken: {
      4: "'What — to me and to thee, woman? not yet is mine hour come.'",
      7: "'Fill the water-jugs with water;'",
      8: "'Draw out, now, and bear to the director of the apartment;'",
      16: "'Take these things hence; make not the house of my Father a house of merchandise.'",
      19: "'Destroy this sanctuary, and in three days I will raise it up.'",
    }},
    { version: 'BSB', corpus: bsbJohn, spoken: {
      4: '“Woman, what is that to you and to Me?”“My hour has not yet come.”',
      7: '“Fill the jars with water.”',
      8: '“Now draw some out,”“and take it to the master of the banquet.”',
      16: '“Get these out of here! How dare you turn My Father’s house into a marketplace!”',
      19: '“Destroy this temple, and in three days I will raise it up again.”',
    }},
  ];

  it.each(chapter2Cases)('$version highlights only Jesus’ words in reviewed John 2 verses', ({ corpus, spoken }) => {
    for (const verseNumber of [4, 7, 8, 16, 19]) {
      const annotation = corpus['2'][verseNumber as 4 | 7 | 8 | 16 | 19];
      expect(annotation, `missing annotation for John 2:${verseNumber}`).toBeDefined();
      const parts = redLetterVerse(corpus, 2, verseNumber, annotation.text);
      expect(parts.map((part) => part.text).join('')).toBe(annotation.text);
      expect(parts.filter((part) => part.red).map((part) => part.text).join('')).toBe((spoken as Record<number, string>)[verseNumber]);
      expect(parts.some((part) => !part.red)).toBe(true);
    }
  });

  it('leaves Mary’s words in John 2:5 uncoloured in every version', () => {
    for (const corpus of [john, webJohn2, asvJohn2, yltJohn2, bsbJohn]) {
      expect(redLetterVerse(corpus, 2, 5, 'Mary said, Do whatever he tells you.')).toEqual([
        { text: 'Mary said, Do whatever he tells you.', red: false },
      ]);
    }
  });
});



type ChapterCorpus = Record<string, Record<string, { text: string; spans: { start: number; end: number }[] }>>;

const typedJohnCorpus = john as unknown as ChapterCorpus;
const typedWebJohnCorpus = webJohn as unknown as ChapterCorpus;
const typedAsvJohnCorpus = asvJohn as unknown as ChapterCorpus;
const typedBsbJohnCorpus = bsbJohn as unknown as ChapterCorpus;
const typedYltJohnCorpus = yltJohn as unknown as ChapterCorpus;

const john3Versions = [
  { version: 'KJV', corpus: john },
  { version: 'WEB', corpus: webJohn },
  { version: 'ASV', corpus: asvJohn },
  { version: 'BSB', corpus: bsbJohn },
  { version: 'YLT', corpus: yltJohn },
] as const;
const john3ReviewedVerses = [3, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21] as const;

describe('John chapter 3 translation-specific red-letter spans', () => {
  it.each(john3Versions)('$version has reviewed Jesus-speech spans in John 3', ({ corpus }) => {
    const typedCorpus = corpus as unknown as ChapterCorpus;
    for (const verseNumber of john3ReviewedVerses) {
      const annotation = typedCorpus['3'][String(verseNumber)];
      expect(annotation, `missing John 3:${verseNumber} annotation`).toBeDefined();
      const parts = redLetterVerse(corpus, 3, verseNumber, annotation.text);
      expect(parts.map((part) => part.text).join('')).toBe(annotation.text);
      expect(parts.some((part) => part.red)).toBe(true);
    }
  });

  it('keeps Jesus’ opening words separate from the attribution in ASV, WEB, and YLT', () => {
    const expected = [
      { corpus: asvJohn, text: 'Verily, verily, I say unto thee, Except one be born anew, he cannot see the kingdom of God.' },
      { corpus: webJohn, text: 'Most certainly, I tell you, unless one is born anew, he can’t see God’s Kingdom.”' },
      { corpus: yltJohn, text: "'Verily, verily, I say to thee, If any one may not be born from above, he is not able to see the reign of God;'" },
    ];
    for (const item of expected) {
      const parts = redLetterVerse(item.corpus, 3, 3, item.corpus['3']['3'].text);
      expect(parts.filter((part) => part.red).map((part) => part.text).join('')).toBe(item.text);
      expect(parts.some((part) => !part.red)).toBe(true);
    }
  });

  it('highlights both BSB speech portions in John 3:10 but not “said Jesus”', () => {
    const verse = typedBsbJohnCorpus['3']['10'];
    const parts = redLetterVerse(bsbJohn, 3, 10, verse.text);
    expect(parts.filter((part) => part.red).map((part) => part.text).join('')).toBe(
      '“You are Israel’s teacher,”“and you do not understand these things?',
    );
    expect(parts.some((part) => part.text.includes('said Jesus') && !part.red)).toBe(true);
  });

  it('does not colour the BSB section heading appended after John 3:21', () => {
    const verse = typedBsbJohnCorpus['3']['21'];
    const parts = redLetterVerse(bsbJohn, 3, 21, verse.text);
    const redText = parts.filter((part) => part.red).map((part) => part.text).join('');
    expect(redText).toBe('But whoever practices the truth comes into the Light, so that it may be seen clearly that what he has done has been accomplished in God.”');
    expect(redText).not.toContain('John’s Testimony about Jesus');
  });

  it('leaves Nicodemus’ replies and the following narration uncoloured', () => {
    for (const { corpus } of john3Versions) {
      const typedCorpus = corpus as unknown as ChapterCorpus;
      for (const verseNumber of [4, 9, 22]) {
        const text = typedCorpus['3'][String(verseNumber)]?.text ?? 'Unannotated verse';
        expect(redLetterVerse(corpus, 3, verseNumber, text).some((part) => part.red)).toBe(false);
      }
    }
  });
});


const john4ReviewedVerses = [7, 10, 13, 14, 16, 17, 18, 21, 22, 23, 24, 26, 32, 34, 35, 36, 37, 38, 48, 50, 53] as const;

describe('John chapter 4 translation-specific red-letter spans', () => {
  it.each(john3Versions)('$version has reviewed Jesus-speech spans in John 4', ({ corpus }) => {
    const typedCorpus = corpus as unknown as ChapterCorpus;
    for (const verseNumber of john4ReviewedVerses) {
      const annotation = typedCorpus['4'][String(verseNumber)];
      expect(annotation, `missing John 4:${verseNumber} annotation`).toBeDefined();
      const parts = redLetterVerse(corpus, 4, verseNumber, annotation.text);
      expect(parts.map((part) => part.text).join('')).toBe(annotation.text);
      expect(parts.some((part) => part.red)).toBe(true);
    }
  });

  it('highlights only Jesus’ reply in John 4:17 across translations', () => {
    const expected = [
      { corpus: john, text: 'Thou hast well said, I have no husband:' },
      { corpus: webJohn, text: '“You said well, ‘I have no husband,’' },
      { corpus: asvJohn, text: 'Thou saidst well, I have no husband:' },
      { corpus: yltJohn, text: "'Well didst thou say — A husband I have not;" },
      { corpus: bsbJohn, text: '“You are correct to say that you have no husband.' },
    ];
    for (const item of expected) {
      const verse = (item.corpus as unknown as ChapterCorpus)['4']['17'];
      const parts = redLetterVerse(item.corpus, 4, 17, verse.text);
      expect(parts.filter((part) => part.red).map((part) => part.text).join('')).toBe(item.text);
      expect(parts.some((part) => !part.red)).toBe(true);
    }
  });

  it('keeps BSB attribution separate in John 4:21 and 4:50', () => {
    const verse21 = typedBsbJohnCorpus['4']['21'];
    const red21 = redLetterVerse(bsbJohn, 4, 21, verse21.text).filter((part) => part.red).map((part) => part.text).join('');
    expect(red21).toBe('“Believe Me, woman,”“a time is coming when you will worship the Father neither on this mountain nor in Jerusalem.');
    const verse50 = typedBsbJohnCorpus['4']['50'];
    const red50 = redLetterVerse(bsbJohn, 4, 50, verse50.text).filter((part) => part.red).map((part) => part.text).join('');
    expect(red50).toBe('“Go,”“Your son will live.”');
  });

  it('does not colour the BSB section heading after John 4:38', () => {
    const verse = typedBsbJohnCorpus['4']['38'];
    const red = redLetterVerse(bsbJohn, 4, 38, verse.text).filter((part) => part.red).map((part) => part.text).join('');
    expect(red).toBe('I sent you to reap what you have not worked for; others have done the hard work, and now you have taken up their labor.”');
    expect(red).not.toContain('Many Samaritans Believe');
  });

  it('highlights the reported spoken words in John 4:53 only', () => {
    const expected = [
      { corpus: john, text: 'Thy son liveth:' },
      { corpus: webJohn, text: '“Your son lives.”' },
      { corpus: asvJohn, text: 'Thy son liveth' },
      { corpus: yltJohn, text: "'Thy son doth live,'" },
      { corpus: bsbJohn, text: '“Your son will live.”' },
    ];
    for (const item of expected) {
      const verse = (item.corpus as unknown as ChapterCorpus)['4']['53'];
      const parts = redLetterVerse(item.corpus, 4, 53, verse.text);
      expect(parts.filter((part) => part.red).map((part) => part.text).join('')).toBe(item.text);
    }
  });

  it('leaves unannotated John 4:9 in normal text', () => {
    for (const { corpus } of john3Versions) {
      const text = (corpus as unknown as ChapterCorpus)['4']['9']?.text ?? 'Unannotated verse';
      expect(redLetterVerse(corpus, 4, 9, text).some((part) => part.red)).toBe(false);
    }
  });
});


const john5ReviewedVerses = [6, 8, 14, 17, ...Array.from({ length: 29 }, (_, i) => i + 19)];

describe('John chapter 5 translation-specific red-letter spans', () => {
  it.each(john3Versions)('$version has reviewed Jesus-speech spans in John 5', ({ corpus }) => {
    const typedCorpus = corpus as unknown as ChapterCorpus;
    for (const verseNumber of john5ReviewedVerses) {
      const annotation = typedCorpus['5'][String(verseNumber)];
      expect(annotation, `missing John 5:${verseNumber} annotation`).toBeDefined();
      const parts = redLetterVerse(corpus, 5, verseNumber, annotation.text);
      expect(parts.map((part) => part.text).join('')).toBe(annotation.text);
      expect(parts.some((part) => part.red)).toBe(true);
    }
  });

  it('highlights Jesus’ question in John 5:6 without colouring the narration', () => {
    const expected = [
      { corpus: john, text: 'Wilt thou be made whole?' },
      { corpus: webJohn, text: '“Do you want to be made well?”' },
      { corpus: asvJohn, text: 'Wouldest thou be made whole?' },
      { corpus: yltJohn, text: "'Dost thou wish to become whole?'" },
      { corpus: bsbJohn, text: '“Do you want to get well?”' },
    ];
    for (const item of expected) {
      const verse = (item.corpus as unknown as ChapterCorpus)['5']['6'];
      const parts = redLetterVerse(item.corpus, 5, 6, verse.text);
      expect(parts.filter((part) => part.red).map((part) => part.text).join('')).toBe(item.text);
      expect(parts.some((part) => !part.red)).toBe(true);
    }
  });

  it('excludes BSB section headings from John 5:30 and 5:38', () => {
    const verse30 = typedBsbJohnCorpus['5']['30'];
    const red30 = redLetterVerse(bsbJohn, 5, 30, verse30.text).filter((part) => part.red).map((part) => part.text).join('');
    expect(red30).toBe('I can do nothing by Myself; I judge only as I hear. And My judgment is just, because I do not seek My own will, but the will of Him who sent Me.');
    expect(red30).not.toContain('Testimonies about Jesus');
    const verse38 = typedBsbJohnCorpus['5']['38'];
    const red38 = redLetterVerse(bsbJohn, 5, 38, verse38.text).filter((part) => part.red).map((part) => part.text).join('');
    expect(red38).toBe('nor does His word abide in you, because you do not believe the One He sent.');
    expect(red38).not.toContain('The Witness of Scripture');
  });

  it('leaves the non-speech verses John 5:9, 15, and 18 uncoloured', () => {
    for (const { corpus } of john3Versions) {
      const typedCorpus = corpus as unknown as ChapterCorpus;
      for (const verseNumber of [9, 15, 18]) {
        const text = typedCorpus['5'][String(verseNumber)]?.text ?? 'Unannotated verse';
        expect(redLetterVerse(corpus, 5, verseNumber, text).some((part) => part.red)).toBe(false);
      }
    }
  });
});


const john6ReviewedVerses = [5, 10, 12, 20, 26, 27, 29, 32, 33, 35, 36, 37, 38, 39, 40, 43, 44, 45, 46, 47, 48, 49, 50, 51, 53, 54, 55, 56, 57, 58, 61, 62, 63, 64, 65, 67, 70] as const;

describe('John chapter 6 translation-specific red-letter spans', () => {
  it.each(john3Versions)('$version has reviewed Jesus-speech spans in John 6', ({ corpus }) => {
    const typedCorpus = corpus as unknown as ChapterCorpus;
    for (const verseNumber of john6ReviewedVerses) {
      const annotation = typedCorpus['6'][String(verseNumber)];
      expect(annotation, `missing John 6:${verseNumber} annotation`).toBeDefined();
      const parts = redLetterVerse(corpus, 6, verseNumber, annotation.text);
      expect(parts.map((part) => part.text).join('')).toBe(annotation.text);
      expect(parts.some((part) => part.red)).toBe(true);
    }
  });

  it('keeps attribution separate in John 6:5, 10, 26, and 43', () => {
    const cases = [
      { corpus: webJohn, verse: 5, spoken: 'Where are we to buy bread, that these may eat?”', attribution: 'said to Philip' },
      { corpus: asvJohn, verse: 5, spoken: 'Whence are we to buy bread, that these may eat?', attribution: 'saith unto Philip' },
      { corpus: yltJohn, verse: 5, spoken: "Whence shall we buy loaves, that these may eat?'", attribution: 'saith unto Philip' },
      { corpus: bsbJohn, verse: 10, spoken: '“Have the people sit down,”', attribution: 'Jesus said' },
      { corpus: webJohn, verse: 26, spoken: 'Most certainly I tell you, you seek me, not because you saw signs, but because you ate of the loaves, and were filled.', attribution: 'Jesus answered them' },
      { corpus: bsbJohn, verse: 43, spoken: '“Stop grumbling among yourselves,”', attribution: 'Jesus replied' },
    ];
    for (const item of cases) {
      const annotation = (item.corpus as unknown as ChapterCorpus)['6'][String(item.verse)];
      const parts = redLetterVerse(item.corpus, 6, item.verse, annotation.text);
      expect(parts.filter(part => part.red).map(part => part.text).join('')).toBe(item.spoken);
      expect(parts.some(part => !part.red && part.text.includes(item.attribution))).toBe(true);
    }
  });

  it('does not colour BSB John 6:58 section heading or John 6:64 narration', () => {
    const verse58 = typedBsbJohnCorpus['6']['58'];
    const red58 = redLetterVerse(bsbJohn, 6, 58, verse58.text).filter(part => part.red).map(part => part.text).join('');
    expect(red58).toBe('This is the bread that came down from heaven. Unlike your fathers, who ate the manna and died, the one who eats this bread will live forever.”');
    expect(red58).not.toContain('Many Disciples Turn Back');
    const verse64 = typedBsbJohnCorpus['6']['64'];
    const red64 = redLetterVerse(bsbJohn, 6, 64, verse64.text).filter(part => part.red).map(part => part.text).join('');
    expect(red64).toBe('However, there are some of you who do not believe.”');
    expect(red64).not.toContain('For Jesus had known');
  });

  it('leaves John 6:28, 31, 34, 60, 66, 68, 69, and 71 uncoloured', () => {
    for (const { corpus } of john3Versions) {
      for (const verseNumber of [28, 31, 34, 60, 66, 68, 69, 71]) {
        const text = (corpus as unknown as ChapterCorpus)['6'][String(verseNumber)]?.text ?? 'Unannotated verse';
        expect(redLetterVerse(corpus, 6, verseNumber, text).some(part => part.red)).toBe(false);
      }
    }
  });
});


const john7ReviewedVerses = [6, 7, 8, 16, 17, 18, 19, 21, 22, 23, 24, 28, 29, 33, 34, 37, 38] as const;

describe('John chapter 7 translation-specific red-letter spans', () => {
  const versions = [
    { version: 'KJV', corpus: john },
    { version: 'WEB', corpus: webJohn },
    { version: 'ASV', corpus: asvJohn },
    { version: 'BSB', corpus: bsbJohn },
    { version: 'YLT', corpus: yltJohn },
  ];

  it.each(versions)('$version has reviewed Jesus-speech spans in John 7', ({ corpus }) => {
    const typedCorpus = corpus as unknown as ChapterCorpus;
    for (const verseNumber of john7ReviewedVerses) {
      const annotation = typedCorpus['7'][String(verseNumber)];
      expect(annotation, `missing John 7:${verseNumber} annotation`).toBeDefined();
      const parts = redLetterVerse(corpus, 7, verseNumber, annotation.text);
      expect(parts.map(part => part.text).join('')).toBe(annotation.text);
      expect(parts.some(part => part.red)).toBe(true);
    }
  });

  it('keeps verse attributions outside the red text in John 7:6, 16, 21, 28, 33, and 37', () => {
    const cases = [
      { corpus: webJohn, verse: 6, speech: 'My time has not yet come, but your time is always ready.', attribution: 'Jesus therefore said to them' },
      { corpus: asvJohn, verse: 16, speech: 'My teaching is not mine, but his that sent me.', attribution: 'Jesus therefore answered them' },
      { corpus: yltJohn, verse: 21, speech: 'One work I did, and ye all wonder,', attribution: 'Jesus answered and said to them' },
      { corpus: bsbJohn, verse: 28, speech: 'You know Me, and you know where I am from. I have not come of My own accord, but He who sent Me is true. You do not know Him,', attribution: 'Then Jesus, still teaching' },
      { corpus: webJohn, verse: 33, speech: 'I will be with you a little while longer, then I go to him who sent me.', attribution: 'Then Jesus said' },
      { corpus: asvJohn, verse: 37, speech: 'If any man thirst, let him come unto me and drink.', attribution: 'Jesus stood and cried, saying' },
    ];
    for (const item of cases) {
      const annotation = (item.corpus as unknown as ChapterCorpus)['7'][String(item.verse)];
      const parts = redLetterVerse(item.corpus, 7, item.verse, annotation.text);
      expect(parts.filter(part => part.red).map(part => part.text).join('')).toBe(item.speech);
      expect(parts.some(part => !part.red && part.text.includes(item.attribution))).toBe(true);
    }
  });

  it('keeps BSB John 7:16 speaker attribution separate and excludes the 7:24 section heading', () => {
    const verse16 = typedBsbJohnCorpus['7']['16'];
    const red16 = redLetterVerse(bsbJohn, 7, 16, verse16.text).filter(part => part.red).map(part => part.text).join('');
    expect(red16).toBe('“My teaching is not My own,”“ It comes from Him who sent Me.');
    expect(redLetterVerse(bsbJohn, 7, 16, verse16.text).some(part => !part.red && part.text.includes('Jesus replied'))).toBe(true);
    const verse24 = typedBsbJohnCorpus['7']['24'];
    const red24 = redLetterVerse(bsbJohn, 7, 24, verse24.text).filter(part => part.red).map(part => part.text).join('');
    expect(red24).toBe('Stop judging by outward appearances, and start judging justly.”');
    expect(red24).not.toContain('Is Jesus the Christ?');
  });

  it('leaves other speakers and narration in John 7 uncoloured', () => {
    for (const { corpus } of versions) {
      for (const verseNumber of [20, 25, 26, 27, 30, 31, 32, 35, 36, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53]) {
        const verse = (corpus as unknown as ChapterCorpus)['7'][String(verseNumber)]?.text ?? 'Unannotated verse';
        expect(redLetterVerse(corpus, 7, verseNumber, verse).some(part => part.red)).toBe(false);
      }
    }
  });
});

const john8ReviewedVerses = [12, 21, 23, 24, 28, 31, 32, 34, 36, 51, 56, 58] as const;

describe('John chapter 8 translation-specific red-letter spans', () => {
  const versions = [
    { version: 'KJV', corpus: john },
    { version: 'WEB', corpus: webJohn },
    { version: 'ASV', corpus: asvJohn },
    { version: 'BSB', corpus: bsbJohn },
    { version: 'YLT', corpus: yltJohn },
  ];

  it.each(versions)('$version has reviewed Jesus-speech spans in John 8', ({ corpus }) => {
    const typedCorpus = corpus as unknown as ChapterCorpus;
    for (const verseNumber of john8ReviewedVerses) {
      const annotation = typedCorpus['8'][String(verseNumber)];
      expect(annotation, `missing John 8:${verseNumber} annotation`).toBeDefined();
      const parts = redLetterVerse(corpus, 8, verseNumber, annotation.text);
      expect(parts.map(part => part.text).join('')).toBe(annotation.text);
      expect(parts.some(part => part.red)).toBe(true);
    }
  });

  it('keeps speaker introductions outside the red spans in John 8', () => {
    const cases = [
      { corpus: webJohn, verse: 12, attribution: 'Jesus spoke to them, saying' },
      { corpus: asvJohn, verse: 28, attribution: 'Jesus therefore said' },
      { corpus: yltJohn, verse: 21, attribution: 'therefore said Jesus again to them' },
    ];
    for (const item of cases) {
      const annotation = (item.corpus as unknown as ChapterCorpus)['8'][String(item.verse)];
      const parts = redLetterVerse(item.corpus, 8, item.verse, annotation.text);
      expect(parts.some(part => !part.red && part.text.includes(item.attribution))).toBe(true);
    }
  });

  it('splits BSB John 8:58 around the speaker attribution', () => {
    const verse = typedBsbJohnCorpus['8']['58'];
    const parts = redLetterVerse(bsbJohn, 8, 58, verse.text);
    const red = parts.filter(part => part.red).map(part => part.text).join('');
    expect(red).toBe('“Truly, truly, I tell you,”“before Abraham was born, I am! ”');
    expect(parts.some(part => !part.red && part.text.includes('Jesus declared'))).toBe(true);
  });

  it('does not apply John 8 red letters when the displayed text differs', () => {
    expect(redLetterVerse(webJohn, 8, 12, 'Changed wording')).toEqual([{ text: 'Changed wording', red: false }]);
  });
  it('includes the complete final clause in John 8:23 across translations', () => {
    const cases = [
      { corpus: webJohn, spoken: 'You are from beneath. I am from above. You are of this world. I am not of this world.' },
      { corpus: asvJohn, spoken: 'Ye are from beneath; I am from above: ye are of this world; I am not of this world.' },
      { corpus: bsbJohn, spoken: 'You are from below; I am from above. You are of this world; I am not of this world.' },
      { corpus: yltJohn, spoken: 'Ye are from beneath, I am from above; ye are of this world, I am not of this world;' },
    ];
    for (const item of cases) {
      const verse = (item.corpus as unknown as ChapterCorpus)['8']['23'];
      const red = redLetterVerse(item.corpus, 8, 23, verse.text).filter(part => part.red).map(part => part.text).join('');
      expect(red).toBe(item.spoken);
    }
  });

});
const john9ReviewedVerses = [3, 4, 5, 7, 35, 37, 39, 41] as const;

describe('John chapter 9 translation-specific red-letter spans', () => {
  const versions = [
    { version: 'KJV', corpus: john },
    { version: 'WEB', corpus: webJohn },
    { version: 'ASV', corpus: asvJohn },
    { version: 'BSB', corpus: bsbJohn },
    { version: 'YLT', corpus: yltJohn },
  ];

  it.each(versions)('$version has reviewed Jesus-speech spans in John 9', ({ corpus }) => {
    const typedCorpus = corpus as unknown as ChapterCorpus;
    for (const verseNumber of john9ReviewedVerses) {
      const annotation = typedCorpus['9'][String(verseNumber)];
      expect(annotation, `missing John 9:${verseNumber} annotation`).toBeDefined();
      const parts = redLetterVerse(corpus, 9, verseNumber, annotation.text);
      expect(parts.map(part => part.text).join('')).toBe(annotation.text);
      expect(parts.some(part => part.red)).toBe(true);
    }
  });

  it('keeps speaker introductions and the Siloam explanation outside the red spans', () => {
    const verse3 = typedWebJohnCorpus['9']['3'];
    const parts3 = redLetterVerse(webJohn, 9, 3, verse3.text);
    expect(parts3.some(part => !part.red && part.text.includes('Jesus answered'))).toBe(true);

    const verse7 = typedWebJohnCorpus['9']['7'];
    const red7 = redLetterVerse(webJohn, 9, 7, verse7.text).filter(part => part.red).map(part => part.text).join('');
    expect(red7).toBe('Go, wash in the pool of Siloam”');
    expect(red7).not.toContain('Sent');
  });

  it('splits BSB John 9:37 and 9:41 around Jesus attribution', () => {
    const verse37 = typedBsbJohnCorpus['9']['37'];
    const red37 = redLetterVerse(bsbJohn, 9, 37, verse37.text).filter(part => part.red).map(part => part.text).join('');
    expect(red37).toBe('“You have already seen Him,”“He is the One speaking with you.”');
    expect(redLetterVerse(bsbJohn, 9, 37, verse37.text).some(part => !part.red && part.text.includes('Jesus answered'))).toBe(true);

    const verse41 = typedBsbJohnCorpus['9']['41'];
    const red41 = redLetterVerse(bsbJohn, 9, 41, verse41.text).filter(part => part.red).map(part => part.text).join('');
    expect(red41).toBe('“If you were blind,”“you would not be guilty of sin. But since you claim you can see, your guilt remains.”');
    expect(red41).not.toContain('Jesus replied');
  });

  it('does not apply John 9 red letters when the displayed text differs', () => {
    expect(redLetterVerse(yltJohn, 9, 3, 'Changed wording')).toEqual([{ text: 'Changed wording', red: false }]);
  });
});

const john10ReviewedVerses = [1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18] as const;

describe('John chapter 10:1-18 translation-specific red-letter spans', () => {
  const versions = [
    { version: 'KJV', corpus: john },
    { version: 'WEB', corpus: webJohn },
    { version: 'ASV', corpus: asvJohn },
    { version: 'BSB', corpus: bsbJohn },
    { version: 'YLT', corpus: yltJohn },
  ];

  it.each(versions)('$version has reviewed Jesus-speech spans in John 10:1-18', ({ corpus }) => {
    const typedCorpus = corpus as unknown as ChapterCorpus;
    for (const verseNumber of john10ReviewedVerses) {
      const annotation = typedCorpus['10'][String(verseNumber)];
      expect(annotation, `missing John 10:${verseNumber} annotation`).toBeDefined();
      const parts = redLetterVerse(corpus, 10, verseNumber, annotation.text);
      expect(parts.map(part => part.text).join('')).toBe(annotation.text);
      expect(parts.some(part => part.red)).toBe(true);
    }
  });

  it('keeps the John 10:7 speaker introduction outside the red text', () => {
    const cases = [
      { corpus: webJohn, attribution: 'Jesus therefore said to them again' },
      { corpus: asvJohn, attribution: 'Jesus therefore said unto them again' },
      { corpus: bsbJohn, attribution: 'So He said to them again' },
      { corpus: yltJohn, attribution: 'Jesus said therefore again to them' },
    ];
    for (const item of cases) {
      const verse = (item.corpus as unknown as ChapterCorpus)['10']['7'];
      const parts = redLetterVerse(item.corpus, 10, 7, verse.text);
      expect(parts.some(part => !part.red && part.text.includes(item.attribution))).toBe(true);
      expect(parts.some(part => part.red)).toBe(true);
    }
  });

  it('does not apply John 10 red letters when the displayed text differs', () => {
    expect(redLetterVerse(webJohn, 10, 7, 'Changed wording')).toEqual([{ text: 'Changed wording', red: false }]);
  });
});

const john10LaterReviewedVerses = [25, 26, 27, 28, 29, 30, 32, 34, 35, 36, 37, 38] as const;

describe('John chapter 10:25-38 translation-specific red-letter spans', () => {
  const versions = [
    { version: 'KJV', corpus: john },
    { version: 'WEB', corpus: webJohn },
    { version: 'ASV', corpus: asvJohn },
    { version: 'BSB', corpus: bsbJohn },
    { version: 'YLT', corpus: yltJohn },
  ];

  it.each(versions)('$version has reviewed Jesus-speech spans in John 10:25-38', ({ corpus }) => {
    const typedCorpus = corpus as unknown as ChapterCorpus;
    for (const verseNumber of john10LaterReviewedVerses) {
      const annotation = typedCorpus['10'][String(verseNumber)];
      expect(annotation, `missing John 10:${verseNumber} annotation`).toBeDefined();
      const parts = redLetterVerse(corpus, 10, verseNumber, annotation.text);
      expect(parts.map(part => part.text).join('')).toBe(annotation.text);
      expect(parts.some(part => part.red)).toBe(true);
    }
  });

  it('splits BSB John 10:25 around Jesus replied and keeps attribution uncoloured', () => {
    const verse = typedBsbJohnCorpus['10']['25'];
    const parts = redLetterVerse(bsbJohn, 10, 25, verse.text);
    const red = parts.filter(part => part.red).map(part => part.text).join('');
    expect(red).toBe('“I already told you,”“but you did not believe. The works I do in My Father’s name testify on My behalf.');
    expect(parts.some(part => !part.red && part.text.includes('Jesus replied'))).toBe(true);
  });

  it('keeps speaker introductions outside the red text in John 10:32 and 10:34', () => {
    const cases = [
      { corpus: webJohn, verse: 32, attribution: 'Jesus answered them' },
      { corpus: bsbJohn, verse: 32, attribution: 'But Jesus responded' },
      { corpus: yltJohn, verse: 34, attribution: 'Jesus answered them' },
    ];
    for (const item of cases) {
      const verse = (item.corpus as unknown as ChapterCorpus)['10'][String(item.verse)];
      const parts = redLetterVerse(item.corpus, 10, item.verse, verse.text);
      expect(parts.some(part => !part.red && part.text.includes(item.attribution))).toBe(true);
    }
  });

  it('does not apply later John 10 red letters when the displayed text differs', () => {
    expect(redLetterVerse(bsbJohn, 10, 25, 'Changed wording')).toEqual([{ text: 'Changed wording', red: false }]);
  });
});

const john11ReviewedVerses = [4, 7, 9, 10, 11, 14, 15, 23, 25, 26, 34, 39, 40, 41, 42, 43, 44] as const;

describe('John chapter 11 translation-specific red-letter spans', () => {
  const versions = [
    { version: 'KJV', corpus: john },
    { version: 'WEB', corpus: webJohn },
    { version: 'ASV', corpus: asvJohn },
    { version: 'BSB', corpus: bsbJohn },
    { version: 'YLT', corpus: yltJohn },
  ];

  it.each(versions)('$version has reviewed Jesus-speech spans in John 11', ({ corpus }) => {
    const typedCorpus = corpus as unknown as ChapterCorpus;
    for (const verseNumber of john11ReviewedVerses) {
      const annotation = typedCorpus['11'][String(verseNumber)];
      expect(annotation, `missing John 11:${verseNumber} annotation`).toBeDefined();
      const parts = redLetterVerse(corpus, 11, verseNumber, annotation.text);
      expect(parts.map(part => part.text).join('')).toBe(annotation.text);
      expect(parts.some(part => part.red)).toBe(true);
    }
  });

  it('keeps speaker introductions and other speakers out of John 11 red text', () => {
    const verse9 = typedWebJohnCorpus['11']['9'];
    expect(redLetterVerse(webJohn, 11, 9, verse9.text).some(part => !part.red && part.text.includes('Jesus answered'))).toBe(true);

    const verse34 = typedBsbJohnCorpus['11']['34'];
    const red34 = redLetterVerse(bsbJohn, 11, 34, verse34.text).filter(part => part.red).map(part => part.text).join('');
    expect(red34).toBe('“Where have you put him?”');
    expect(red34).not.toContain('Come and see');
    expect(redLetterVerse(bsbJohn, 11, 34, verse34.text).some(part => !part.red && part.text.includes('He asked'))).toBe(true);

    const verse39 = typedBsbJohnCorpus['11']['39'];
    const red39 = redLetterVerse(bsbJohn, 11, 39, verse39.text).filter(part => part.red).map(part => part.text).join('');
    expect(red39).toBe('“Take away the stone,”');
    expect(red39).not.toContain('Lord, by now he stinks');

    const verse44 = typedBsbJohnCorpus['11']['44'];
    const red44 = redLetterVerse(bsbJohn, 11, 44, verse44.text).filter(part => part.red).map(part => part.text).join('');
    expect(red44).toBe('Unwrap him and let him go,”');
    expect(red44).not.toContain('The Plot to Kill Jesus');
  });

  it('does not apply John 11 red letters when the displayed text differs', () => {
    expect(redLetterVerse(asvJohn, 11, 43, 'Changed wording')).toEqual([{ text: 'Changed wording', red: false }]);
  });
});

const john12ReviewedVerses = [7, 8, 23, 24, 25, 26, 27, 28, 30, 31, 32, 35, 36, 44, 45, 46, 47, 48, 49, 50] as const;

describe('John chapter 12 translation-specific red-letter spans', () => {
  const versions = [
    { version: 'KJV', corpus: john },
    { version: 'WEB', corpus: webJohn },
    { version: 'ASV', corpus: asvJohn },
    { version: 'BSB', corpus: bsbJohn },
    { version: 'YLT', corpus: yltJohn },
  ];

  it.each(versions)('$version has reviewed Jesus-speech spans in John 12', ({ corpus }) => {
    const typedCorpus = corpus as unknown as ChapterCorpus;
    for (const verseNumber of john12ReviewedVerses) {
      const annotation = typedCorpus['12'][String(verseNumber)];
      expect(annotation, `missing John 12:${verseNumber} annotation`).toBeDefined();
      const parts = redLetterVerse(corpus, 12, verseNumber, annotation.text);
      expect(parts.map(part => part.text).join('')).toBe(annotation.text);
      expect(parts.some(part => part.red)).toBe(true);
    }
  });

  it('splits BSB John 12:7 and excludes the John 12:8 section heading', () => {
    const verse7 = typedBsbJohnCorpus['12']['7'];
    const parts7 = redLetterVerse(bsbJohn, 12, 7, verse7.text);
    const red7 = parts7.filter(part => part.red).map(part => part.text).join('');
    expect(red7).toBe('“Leave her alone,”“She has kept this perfume in preparation for the day of My burial.');
    expect(parts7.some(part => !part.red && part.text.includes('Jesus replied'))).toBe(true);

    const verse8 = typedBsbJohnCorpus['12']['8'];
    const red8 = redLetterVerse(bsbJohn, 12, 8, verse8.text).filter(part => part.red).map(part => part.text).join('');
    expect(red8).toBe('The poor you will always have with you, but you will not always have Me.”');
    expect(red8).not.toContain('The Plot to Kill Lazarus');
  });

  it('stops Jesus speech before the heavenly voice and narration in John 12:28 and 12:36', () => {
    const verse28 = typedWebJohnCorpus['12']['28'];
    const red28 = redLetterVerse(webJohn, 12, 28, verse28.text).filter(part => part.red).map(part => part.text).join('');
    expect(red28).toBe('Father, glorify your name!”');
    expect(red28).not.toContain('I have both glorified it');

    const verse36 = typedBsbJohnCorpus['12']['36'];
    const red36 = redLetterVerse(bsbJohn, 12, 36, verse36.text).filter(part => part.red).map(part => part.text).join('');
    expect(red36).toBe('While you have the Light, believe in the Light, so that you may become sons of light.”');
    expect(red36).not.toContain('After Jesus had spoken');
  });

  it('keeps the John 12:44 speaker introduction outside the red text', () => {
    const verse = typedWebJohnCorpus['12']['44'];
    const parts = redLetterVerse(webJohn, 12, 44, verse.text);
    expect(parts.some(part => !part.red && part.text.includes('Jesus cried out and said'))).toBe(true);
    expect(parts.some(part => part.red)).toBe(true);
  });

  it('does not apply John 12 red letters when the displayed text differs', () => {
    expect(redLetterVerse(yltJohn, 12, 50, 'Changed wording')).toEqual([{ text: 'Changed wording', red: false }]);
  });
});

const john13ReviewedVerses = [7, 8, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 26, 27, 31, 32, 33, 34, 35, 36, 38] as const;

describe('John chapter 13 translation-specific red-letter spans', () => {
  const versions = [
    { version: 'KJV', corpus: john },
    { version: 'WEB', corpus: webJohn },
    { version: 'ASV', corpus: asvJohn },
    { version: 'BSB', corpus: bsbJohn },
    { version: 'YLT', corpus: yltJohn },
  ];

  it.each(versions)('$version has reviewed Jesus-speech spans in John 13', ({ corpus }) => {
    const typedCorpus = corpus as unknown as ChapterCorpus;
    for (const verseNumber of john13ReviewedVerses) {
      const annotation = typedCorpus['13'][String(verseNumber)];
      expect(annotation, `missing John 13:${verseNumber} annotation`).toBeDefined();
      const parts = redLetterVerse(corpus, 13, verseNumber, annotation.text);
      expect(parts.map(part => part.text).join('')).toBe(annotation.text);
      expect(parts.some(part => part.red)).toBe(true);
    }
  });

  it('keeps Peter’s words and Jesus speaker attributions uncoloured in John 13:8 and 13:36', () => {
    const verse8 = typedBsbJohnCorpus['13']['8'];
    const red8 = redLetterVerse(bsbJohn, 13, 8, verse8.text).filter(part => part.red).map(part => part.text).join('');
    expect(red8).toBe('Unless I wash you, you have no part with Me.”');
    expect(redLetterVerse(bsbJohn, 13, 8, verse8.text).some(part => !part.red && part.text.includes('Never shall You wash my feet'))).toBe(true);

    const verse36 = typedBsbJohnCorpus['13']['36'];
    const parts36 = redLetterVerse(bsbJohn, 13, 36, verse36.text);
    expect(parts36.some(part => !part.red && part.text.includes('Simon Peter asked'))).toBe(true);
    expect(parts36.some(part => !part.red && part.text.includes('Jesus answered'))).toBe(true);
  });

  it('excludes narration and section headings in John 13:11, 13:17, and 13:26', () => {
    const verse11 = typedBsbJohnCorpus['13']['11'];
    expect(redLetterVerse(bsbJohn, 13, 11, verse11.text).filter(part => part.red).map(part => part.text).join('')).toBe('“Not all of you are clean.”');

    const verse17 = typedBsbJohnCorpus['13']['17'];
    const red17 = redLetterVerse(bsbJohn, 13, 17, verse17.text).filter(part => part.red).map(part => part.text).join('');
    expect(red17).toBe('If you know these things, you will be blessed if you do them.');
    expect(red17).not.toContain('Jesus Predicts His Betrayal');

    const verse26 = typedBsbJohnCorpus['13']['26'];
    const red26 = redLetterVerse(bsbJohn, 13, 26, verse26.text).filter(part => part.red).map(part => part.text).join('');
    expect(red26).toBe('It is the one to whom I give this morsel after I have dipped it.”');
    expect(red26).not.toContain('Then He dipped the morsel');
  });

  it('splits BSB John 13:38 around Jesus replied', () => {
    const verse = typedBsbJohnCorpus['13']['38'];
    const parts = redLetterVerse(bsbJohn, 13, 38, verse.text);
    const red = parts.filter(part => part.red).map(part => part.text).join('');
    expect(red).toBe('“Will you lay down your life for Me?”“Truly, truly, I tell you, before the rooster crows, you will deny Me three times.’’');
    expect(parts.some(part => !part.red && part.text.includes('Jesus replied'))).toBe(true);
  });

  it('does not apply John 13 red letters when the displayed text differs', () => {
    expect(redLetterVerse(webJohn, 13, 34, 'Changed wording')).toEqual([{ text: 'Changed wording', red: false }]);
  });
});

const john14ReviewedVerses = [1, 2, 3, 4, 6, 7, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 23, 24, 25, 26, 27, 28, 29, 30, 31] as const;

describe('John chapter 14 translation-specific red-letter spans', () => {
  const versions = [
    { version: 'KJV', corpus: john },
    { version: 'WEB', corpus: webJohn },
    { version: 'ASV', corpus: asvJohn },
    { version: 'BSB', corpus: bsbJohn },
    { version: 'YLT', corpus: yltJohn },
  ];

  it.each(versions)('$version has reviewed Jesus-speech spans in John 14', ({ corpus }) => {
    const typedCorpus = corpus as unknown as ChapterCorpus;
    for (const verseNumber of john14ReviewedVerses) {
      const annotation = typedCorpus['14'][String(verseNumber)];
      expect(annotation, `missing John 14:${verseNumber} annotation`).toBeDefined();
      const parts = redLetterVerse(corpus, 14, verseNumber, annotation.text);
      expect(parts.map(part => part.text).join('')).toBe(annotation.text);
      expect(parts.some(part => part.red)).toBe(true);
    }
  });

  it('keeps BSB John 14 section headings outside the red text', () => {
    const verse4 = typedBsbJohnCorpus['14']['4'];
    const red4 = redLetterVerse(bsbJohn, 14, 4, verse4.text).filter(part => part.red).map(part => part.text).join('');
    expect(red4).toBe('You know the way to the place where I am going. ”');
    expect(red4).not.toContain('The Way, the Truth, and the Life');

    const verse14 = typedBsbJohnCorpus['14']['14'];
    const red14 = redLetterVerse(bsbJohn, 14, 14, verse14.text).filter(part => part.red).map(part => part.text).join('');
    expect(red14).toBe('If you ask Me for anything in My name, I will do it.');
    expect(red14).not.toContain('Jesus Promises the Holy Spirit');

    const verse26 = typedBsbJohnCorpus['14']['26'];
    const red26 = redLetterVerse(bsbJohn, 14, 26, verse26.text).filter(part => part.red).map(part => part.text).join('');
    expect(red26).toBe('But the Advocate, the Holy Spirit, whom the Father will send in My name, will teach you all things and will remind you of everything I have told you.');
    expect(red26).not.toContain('Peace I Leave with You');
  });

  it('keeps the John 14:6 speaker introduction outside the red text', () => {
    const verse = typedBsbJohnCorpus['14']['6'];
    const parts = redLetterVerse(bsbJohn, 14, 6, verse.text);
    expect(parts.some(part => !part.red && part.text.includes('Jesus answered'))).toBe(true);
    expect(parts.some(part => part.red)).toBe(true);
  });

  it('does not apply John 14 red letters when the displayed text differs', () => {
    expect(redLetterVerse(webJohn, 14, 23, 'Changed wording')).toEqual([{ text: 'Changed wording', red: false }]);
  });
});

const john15ReviewedVerses = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27] as const;

describe('John chapter 15 translation-specific red-letter spans', () => {
  const versions = [
    { version: 'KJV', corpus: john },
    { version: 'WEB', corpus: webJohn },
    { version: 'ASV', corpus: asvJohn },
    { version: 'BSB', corpus: bsbJohn },
    { version: 'YLT', corpus: yltJohn },
  ];

  it.each(versions)('$version has reviewed Jesus-speech spans in John 15', ({ corpus }) => {
    const typedCorpus = corpus as unknown as ChapterCorpus;
    for (const verseNumber of john15ReviewedVerses) {
      const annotation = typedCorpus['15'][String(verseNumber)];
      expect(annotation, `missing John 15:${verseNumber} annotation`).toBeDefined();
      const parts = redLetterVerse(corpus, 15, verseNumber, annotation.text);
      expect(parts.map(part => part.text).join('')).toBe(annotation.text);
      expect(parts.some(part => part.red)).toBe(true);
    }
  });

  it('excludes BSB John 15:8 and 15:17 section headings', () => {
    const verse8 = typedBsbJohnCorpus['15']['8'];
    const red8 = redLetterVerse(bsbJohn, 15, 8, verse8.text).filter(part => part.red).map(part => part.text).join('');
    expect(red8).toBe('This is to My Father’s glory, that you bear much fruit, proving yourselves to be My disciples.');
    expect(red8).not.toContain('No Greater Love');

    const verse17 = typedBsbJohnCorpus['15']['17'];
    const red17 = redLetterVerse(bsbJohn, 15, 17, verse17.text).filter(part => part.red).map(part => part.text).join('');
    expect(red17).toBe('This is My command to you: Love one another.');
    expect(red17).not.toContain('The Hatred of the World');
  });

  it('does not apply John 15 red letters when the displayed text differs', () => {
    expect(redLetterVerse(webJohn, 15, 1, 'Changed wording')).toEqual([{ text: 'Changed wording', red: false }]);
  });
});

const john16ReviewedVerses = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 31, 32, 33] as const;

describe('John chapter 16 translation-specific red-letter spans', () => {
  const versions = [
    { version: 'KJV', corpus: john },
    { version: 'WEB', corpus: webJohn },
    { version: 'ASV', corpus: asvJohn },
    { version: 'BSB', corpus: bsbJohn },
    { version: 'YLT', corpus: yltJohn },
  ];

  it.each(versions)('$version has reviewed Jesus-speech spans in John 16', ({ corpus }) => {
    const typedCorpus = corpus as unknown as ChapterCorpus;
    for (const verseNumber of john16ReviewedVerses) {
      const annotation = typedCorpus['16'][String(verseNumber)];
      expect(annotation, `missing John 16:${verseNumber} annotation`).toBeDefined();
      const parts = redLetterVerse(corpus, 16, verseNumber, annotation.text);
      expect(parts.map(part => part.text).join('')).toBe(annotation.text);
      expect(parts.some(part => part.red)).toBe(true);
    }
  });

  it('excludes BSB John 16:4, 16, and 22 section headings', () => {
    const cases = [
      { verse: 4, speech: 'But I have told you these things so that when their hour comes, you will remember that I told you about them. I did not tell you these things from the beginning, because I was with you.' },
      { verse: 16, speech: 'In a little while you will see Me no more, and then after a little while you will see Me. ”' },
      { verse: 22, speech: 'So also you have sorrow now, but I will see you again and your hearts will rejoice, and no one will take away your joy.' },
    ];
    for (const item of cases) {
      const verse = typedBsbJohnCorpus['16'][String(item.verse) as '4' | '16' | '22'];
      const red = redLetterVerse(bsbJohn, 16, item.verse, verse.text).filter(part => part.red).map(part => part.text).join('');
      expect(red).toBe(item.speech);
      expect(red).not.toContain('The Promise of the Holy Spirit');
      expect(red).not.toContain('Grief Will Turn to Joy');
      expect(red).not.toContain('Ask in My Name');
    }
  });

  it('keeps the speaker introduction outside John 16:19 red text', () => {
    const verse = typedBsbJohnCorpus['16']['19'];
    const parts = redLetterVerse(bsbJohn, 16, 19, verse.text);
    expect(parts.some(part => !part.red && part.text.includes('Jesus said to them'))).toBe(true);
    expect(parts.some(part => part.red)).toBe(true);
  });

  it('keeps BSB John 16:31 Jesus replied attribution outside the spoken question', () => {
    const verse = typedBsbJohnCorpus['16']['31'];
    const parts = redLetterVerse(bsbJohn, 16, 31, verse.text);
    expect(parts.filter(part => part.red).map(part => part.text).join('')).toBe('“Do you finally believe?”');
    expect(parts.some(part => !part.red && part.text.includes('Jesus replied'))).toBe(true);
  });

  it('does not apply John 16 red letters when the displayed text differs', () => {
    expect(redLetterVerse(webJohn, 16, 33, 'Changed wording')).toEqual([{ text: 'Changed wording', red: false }]);
  });
});

const john17ReviewedVerses = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26] as const;

describe('John chapter 17 translation-specific red-letter spans', () => {
  const versions = [
    { version: 'KJV', corpus: john },
    { version: 'WEB', corpus: webJohn },
    { version: 'ASV', corpus: asvJohn },
    { version: 'BSB', corpus: bsbJohn },
    { version: 'YLT', corpus: yltJohn },
  ];

  it.each(versions)('$version has reviewed Jesus-speech spans in John 17', ({ corpus }) => {
    const typedCorpus = corpus as unknown as ChapterCorpus;
    for (const verseNumber of john17ReviewedVerses) {
      const annotation = typedCorpus['17'][String(verseNumber)];
      expect(annotation, `missing John 17:${verseNumber} annotation`).toBeDefined();
      const parts = redLetterVerse(corpus, 17, verseNumber, annotation.text);
      expect(parts.map(part => part.text).join('')).toBe(annotation.text);
      expect(parts.some(part => part.red)).toBe(true);
    }
  });

  it('keeps John 17:1 narration outside the prayer', () => {
    const verse = typedBsbJohnCorpus['17']['1'];
    const parts = redLetterVerse(bsbJohn, 17, 1, verse.text);
    expect(parts.some(part => !part.red && part.text.includes('When Jesus had spoken these things'))).toBe(true);
    expect(parts.filter(part => part.red).map(part => part.text).join('')).toBe('Father, the hour has come. Glorify Your Son, that Your Son may glorify You.');
  });

  it('excludes BSB John 17:5 and 17:19 section headings', () => {
    const verse5 = typedBsbJohnCorpus['17']['5'];
    const red5 = redLetterVerse(bsbJohn, 17, 5, verse5.text).filter(part => part.red).map(part => part.text).join('');
    expect(red5).toBe('And now, Father, glorify Me in Your presence with the glory I had with You before the world existed.');
    expect(red5).not.toContain('Prayer for the Disciples');

    const verse19 = typedBsbJohnCorpus['17']['19'];
    const red19 = redLetterVerse(bsbJohn, 17, 19, verse19.text).filter(part => part.red).map(part => part.text).join('');
    expect(red19).toBe('For them I sanctify Myself, so that they too may be sanctified by the truth.');
    expect(red19).not.toContain('Prayer for All Believers');
  });

  it('does not apply John 17 red letters when the displayed text differs', () => {
    expect(redLetterVerse(yltJohn, 17, 26, 'Changed wording')).toEqual([{ text: 'Changed wording', red: false }]);
  });
});

const john18ReviewedVerses = [4, 5, 6, 7, 8, 11, 20, 21, 23, 34, 36, 37] as const;

describe('John chapter 18 translation-specific red-letter spans', () => {
  const versions = [
    { version: 'KJV', corpus: john },
    { version: 'WEB', corpus: webJohn },
    { version: 'ASV', corpus: asvJohn },
    { version: 'BSB', corpus: bsbJohn },
    { version: 'YLT', corpus: yltJohn },
  ];

  it.each(versions)('$version has reviewed Jesus-speech spans in John 18', ({ corpus }) => {
    const typedCorpus = corpus as unknown as ChapterCorpus;
    for (const verseNumber of john18ReviewedVerses) {
      const annotation = typedCorpus['18'][String(verseNumber)];
      expect(annotation, `missing John 18:${verseNumber} annotation`).toBeDefined();
      const parts = redLetterVerse(corpus, 18, verseNumber, annotation.text);
      expect(parts.map(part => part.text).join('')).toBe(annotation.text);
      expect(parts.some(part => part.red)).toBe(true);
    }
  });

  it('highlights the reported words in John 18:6 but not the surrounding narration', () => {
    const cases = [
      { corpus: webJohn, speech: '“I am he,”', narration: 'they went backward' },
      { corpus: asvJohn, speech: 'I am he,', narration: 'they went backward' },
      { corpus: bsbJohn, speech: '“I am He,”', narration: 'they drew back' },
      { corpus: yltJohn, speech: "'I am [he],'" },
    ];
    for (const item of cases) {
      const verse = item.corpus['18']['6'];
      const parts = redLetterVerse(item.corpus, 18, 6, verse.text);
      expect(parts.filter(part => part.red).map(part => part.text).join('')).toBe(item.speech);
      expect(parts.some(part => !part.red && part.text.includes(item.narration ?? 'they went'))).toBe(true);
    }
  });

  it('splits BSB John 18:8, 11, 20, 34, and 37 around speaker attributions', () => {
    const cases = [
      { verse: 8, spoken: '“I told you that I am He,”“So if you are looking for Me, let these men go.”', attribution: 'Jesus replied' },
      { verse: 11, spoken: '“Put your sword back in its sheath!”“Shall I not drink the cup the Father has given Me?”', attribution: 'Jesus said to Peter' },
      { verse: 20, spoken: '“I have spoken openly to the world,”“I always taught in the synagogues and at the temple, where all the Jews come together. I said nothing in secret.', attribution: 'Jesus answered' },
      { verse: 34, spoken: '“ Are you saying this on your own,”“or did others tell you about Me?”', attribution: 'Jesus asked' },
      { verse: 37, spoken: '“You say that I am a king,”“For this reason I was born and have come into the world, to testify to the truth. Everyone who belongs to the truth listens to My voice.”', attribution: 'Jesus answered' },
    ];
    for (const item of cases) {
      const verse = typedBsbJohnCorpus['18'][String(item.verse) as '8' | '11' | '20' | '34' | '37'];
      const parts = redLetterVerse(bsbJohn, 18, item.verse, verse.text);
      expect(parts.filter(part => part.red).map(part => part.text).join('')).toBe(item.spoken);
      expect(parts.some(part => !part.red && part.text.includes(item.attribution))).toBe(true);
    }
  });

  it('keeps other speakers uncoloured in John 18:5 and 18:7', () => {
    const verse5 = typedBsbJohnCorpus['18']['5'];
    expect(redLetterVerse(bsbJohn, 18, 5, verse5.text).some(part => !part.red && part.text.includes('Jesus of Nazareth'))).toBe(true);
    const verse7 = typedBsbJohnCorpus['18']['7'];
    expect(redLetterVerse(bsbJohn, 18, 7, verse7.text).some(part => !part.red && part.text.includes('Jesus of Nazareth'))).toBe(true);
  });

  it('does not apply John 18 red letters when the displayed text differs', () => {
    expect(redLetterVerse(webJohn, 18, 36, 'Changed wording')).toEqual([{ text: 'Changed wording', red: false }]);
  });
});

const john19ReviewedVerses = [11, 26, 27, 28, 30] as const;

describe('John chapter 19 translation-specific red-letter spans', () => {
  const versions = [
    { version: 'KJV', corpus: john },
    { version: 'WEB', corpus: webJohn },
    { version: 'ASV', corpus: asvJohn },
    { version: 'BSB', corpus: bsbJohn },
    { version: 'YLT', corpus: yltJohn },
  ];

  it.each(versions)('$version has reviewed Jesus-speech spans in John 19', ({ corpus }) => {
    const typedCorpus = corpus as unknown as ChapterCorpus;
    for (const verseNumber of john19ReviewedVerses) {
      const annotation = typedCorpus['19'][String(verseNumber)];
      expect(annotation, `missing John 19:${verseNumber} annotation`).toBeDefined();
      const parts = redLetterVerse(corpus, 19, verseNumber, annotation.text);
      expect(parts.map(part => part.text).join('')).toBe(annotation.text);
      expect(parts.some(part => part.red)).toBe(true);
    }
  });

  it('keeps the John 19:11 speaker introduction outside the complete spoken answer', () => {
    const verse = typedBsbJohnCorpus['19']['11'];
    const parts = redLetterVerse(bsbJohn, 19, 11, verse.text);
    const red = parts.filter(part => part.red).map(part => part.text).join('');
    expect(red).toBe('You would have no authority over Me if it were not given to you from above. Therefore the one who handed Me over to you is guilty of greater sin.”');
    expect(parts.some(part => !part.red && part.text.includes('Jesus answered'))).toBe(true);
  });

  it('highlights only Jesus’ words to His mother and the disciple', () => {
    const verse26 = typedBsbJohnCorpus['19']['26'];
    expect(redLetterVerse(bsbJohn, 19, 26, verse26.text).filter(part => part.red).map(part => part.text).join('')).toBe('Woman, here is your son.”');

    const verse27 = typedBsbJohnCorpus['19']['27'];
    const red27 = redLetterVerse(bsbJohn, 19, 27, verse27.text).filter(part => part.red).map(part => part.text).join('');
    expect(red27).toBe('Here is your mother.”');
    expect(red27).not.toContain('The Death of Jesus');
  });

  it('excludes the BSB John 19:30 section heading', () => {
    const verse = typedBsbJohnCorpus['19']['30'];
    const red = redLetterVerse(bsbJohn, 19, 30, verse.text).filter(part => part.red).map(part => part.text).join('');
    expect(red).toBe('“It is finished.”');
    expect(red).not.toContain('Jesus’ Side Is Pierced');
  });

  it('does not apply John 19 red letters when the displayed text differs', () => {
    expect(redLetterVerse(webJohn, 19, 28, 'Changed wording')).toEqual([{ text: 'Changed wording', red: false }]);
  });
});

const john20ReviewedVerses = [15, 16, 17, 19, 21, 22, 23, 26, 27, 29] as const;

describe('John chapter 20 translation-specific red-letter spans', () => {
  const versions = [
    { version: 'KJV', corpus: john },
    { version: 'WEB', corpus: webJohn },
    { version: 'ASV', corpus: asvJohn },
    { version: 'BSB', corpus: bsbJohn },
    { version: 'YLT', corpus: yltJohn },
  ];

  it.each(versions)('$version has reviewed Jesus-speech spans in John 20', ({ corpus }) => {
    const typedCorpus = corpus as unknown as ChapterCorpus;
    for (const verseNumber of john20ReviewedVerses) {
      const annotation = typedCorpus['20'][String(verseNumber)];
      expect(annotation, `missing John 20:${verseNumber} annotation`).toBeDefined();
      const parts = redLetterVerse(corpus, 20, verseNumber, annotation.text);
      expect(parts.map(part => part.text).join('')).toBe(annotation.text);
      expect(parts.some(part => part.red)).toBe(true);
    }
  });

  it('splits BSB John 20:15 and 20:17 around speaker attributions', () => {
    const verse15 = typedBsbJohnCorpus['20']['15'];
    const parts15 = redLetterVerse(bsbJohn, 20, 15, verse15.text);
    const red15 = parts15.filter(part => part.red).map(part => part.text).join('');
    expect(red15).toBe('“Woman, why are you weeping?”“Whom are you seeking?”');
    expect(parts15.some(part => !part.red && part.text.includes('Jesus asked'))).toBe(true);
    expect(red15).not.toContain('Sir, if you have carried Him off');

    const verse17 = typedBsbJohnCorpus['20']['17'];
    const parts17 = redLetterVerse(bsbJohn, 20, 17, verse17.text);
    const red17 = parts17.filter(part => part.red).map(part => part.text).join('');
    expect(red17).toBe('“ Do not cling to Me,”“for I have not yet ascended to the Father. But go and tell My brothers, ‘I am ascending to My Father and your Father, to My God and your God.’”');
    expect(parts17.some(part => !part.red && part.text.includes('Jesus said'))).toBe(true);
  });

  it('keeps Mary’s reply and Rabboni outside Jesus’ words in John 20:16', () => {
    const verse = typedBsbJohnCorpus['20']['16'];
    const parts = redLetterVerse(bsbJohn, 20, 16, verse.text);
    expect(parts.filter(part => part.red).map(part => part.text).join('')).toBe('Mary.”');
    expect(parts.some(part => !part.red && part.text.includes('Rabboni'))).toBe(true);
  });

  it('excludes BSB John 20:23 and 20:29 section headings', () => {
    const verse23 = typedBsbJohnCorpus['20']['23'];
    const red23 = redLetterVerse(bsbJohn, 20, 23, verse23.text).filter(part => part.red).map(part => part.text).join('');
    expect(red23).toBe('If you forgive anyone his sins, they are forgiven; if you withhold forgiveness from anyone, it is withheld.”');
    expect(red23).not.toContain('Jesus Appears to Thomas');

    const verse29 = typedBsbJohnCorpus['20']['29'];
    const red29 = redLetterVerse(bsbJohn, 20, 29, verse29.text).filter(part => part.red).map(part => part.text).join('');
    expect(red29).toBe('Because you have seen Me, you have believed; blessed are those who have not seen and yet have believed.”');
    expect(red29).not.toContain('The Purpose of John’s Book');
  });

  it('does not apply John 20 red letters when the displayed text differs', () => {
    expect(redLetterVerse(webJohn, 20, 27, 'Changed wording')).toEqual([{ text: 'Changed wording', red: false }]);
  });
});

const john21ReviewedVerses = [5, 6, 10, 12, 15, 16, 17, 18, 19, 22] as const;

describe('John chapter 21 translation-specific red-letter spans', () => {
  const versions = [
    { version: 'KJV', corpus: john },
    { version: 'WEB', corpus: webJohn },
    { version: 'ASV', corpus: asvJohn },
    { version: 'BSB', corpus: bsbJohn },
    { version: 'YLT', corpus: yltJohn },
  ];

  it.each(versions)('$version has reviewed Jesus-speech spans in John 21', ({ corpus }) => {
    const typedCorpus = corpus as unknown as ChapterCorpus;
    for (const verseNumber of john21ReviewedVerses) {
      const annotation = typedCorpus['21'][String(verseNumber)];
      expect(annotation, `missing John 21:${verseNumber} annotation`).toBeDefined();
      const parts = redLetterVerse(corpus, 21, verseNumber, annotation.text);
      expect(parts.map(part => part.text).join('')).toBe(annotation.text);
      expect(parts.some(part => part.red)).toBe(true);
    }
  });

  it('keeps the fishermen’s answer outside Jesus’ words in John 21:5 and 21:6', () => {
    const verse5 = typedBsbJohnCorpus['21']['5'];
    const red5 = redLetterVerse(bsbJohn, 21, 5, verse5.text).filter(part => part.red).map(part => part.text).join('');
    expect(red5).toBe('“Children, do you have any fish?”');
    expect(red5).not.toContain('No,” they answered');

    const verse6 = typedBsbJohnCorpus['21']['6'];
    const red6 = redLetterVerse(bsbJohn, 21, 6, verse6.text).filter(part => part.red).map(part => part.text).join('');
    expect(red6).toBe('Cast the net on the right side of the boat, and you will find some.”');
    expect(red6).not.toContain('So they cast it there');
  });

  it('splits BSB John 21:15-17 around Peter’s replies and Jesus’ attributions', () => {
    const expected = {
      15: '“Simon son of John, do you love Me more than these?”“Feed My lambs.”',
      16: '“Simon son of John, do you love Me?”“Shepherd My sheep.”',
      17: '“Simon son of John, do you love Me?”“Do you love Me?”“Feed My sheep.',
    };
    for (const verseNumber of [15, 16, 17] as const) {
      const verse = typedBsbJohnCorpus['21'][String(verseNumber) as '15' | '16' | '17'];
      const parts = redLetterVerse(bsbJohn, 21, verseNumber, verse.text);
      const red = parts.filter(part => part.red).map(part => part.text).join('');
      expect(red).toBe(expected[verseNumber]);
      expect(parts.some(part => !part.red && (part.text.includes('Yes, Lord') || part.text.includes('Lord, You know all things')))).toBe(true);
    }
  });

  it('keeps the John 21:19 narration and section heading outside Follow Me', () => {
    const verse = typedBsbJohnCorpus['21']['19'];
    const parts = redLetterVerse(bsbJohn, 21, 19, verse.text);
    expect(parts.filter(part => part.red).map(part => part.text).join('')).toBe('“Follow Me.”');
    expect(parts.some(part => !part.red && part.text.includes('Jesus said this to indicate'))).toBe(true);
    expect(parts.some(part => !part.red && part.text.includes('Jesus and the Beloved Disciple'))).toBe(true);
  });

  it('does not apply John 21 red letters when the displayed text differs', () => {
    expect(redLetterVerse(yltJohn, 21, 22, 'Changed wording')).toEqual([{ text: 'Changed wording', red: false }]);
  });
});

const john8RemainingVerses = [7, 10, 11, 14, 15, 16, 17, 18, 19, 25, 26, 29, 35, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 49, 50, 54, 55] as const;

describe('John chapter 8 remaining translation-specific red-letter spans', () => {
  const versions = [
    { version: 'KJV', corpus: john },
    { version: 'WEB', corpus: webJohn },
    { version: 'ASV', corpus: asvJohn },
    { version: 'BSB', corpus: bsbJohn },
    { version: 'YLT', corpus: yltJohn },
  ];

  it.each(versions)('$version has the remaining reviewed Jesus-speech spans in John 8', ({ corpus }) => {
    const typedCorpus = corpus as unknown as ChapterCorpus;
    for (const verseNumber of john8RemainingVerses) {
      const annotation = typedCorpus['8'][String(verseNumber)];
      expect(annotation, `missing John 8:${verseNumber} annotation`).toBeDefined();
      const parts = redLetterVerse(corpus, 8, verseNumber, annotation.text);
      expect(parts.map(part => part.text).join('')).toBe(annotation.text);
      expect(parts.some(part => part.red)).toBe(true);
    }
  });

  it('splits BSB John 8:11, 8:19, 8:39, and 8:49 around speaker attributions', () => {
    const cases = [
      { verse: 11, spoken: 'Then neither do I condemn you,”Now go and sin no more.”', attribution: 'Jesus declared' },
      { verse: 19, spoken: 'You do not know Me or My Father,”If you knew Me, you would know My Father as well.”', attribution: 'Jesus answered' },
      { verse: 39, spoken: 'If you were children of Abraham,”you would do the works of Abraham.', attribution: 'said Jesus' },
      { verse: 49, spoken: '“I do not have a demon,”“but I honor My Father, and you dishonor Me.', attribution: 'Jesus replied' },
    ];
    for (const item of cases) {
      const verse = typedBsbJohnCorpus['8'][String(item.verse) as '11' | '19' | '39' | '49'];
      const parts = redLetterVerse(bsbJohn, 8, item.verse, verse.text);
      expect(parts.filter(part => part.red).map(part => part.text).join('')).toBe(item.spoken);
      expect(parts.some(part => !part.red && part.text.includes(item.attribution))).toBe(true);
    }
  });

  it('keeps other speakers uncoloured and excludes BSB John 8 headings', () => {
    const verse7 = typedBsbJohnCorpus['8']['7'];
    expect(redLetterVerse(bsbJohn, 8, 7, verse7.text).filter(part => part.red).map(part => part.text).join('')).toBe('Let him who is without sin among you be the first to cast a stone at her.”');

    const verse10 = typedBsbJohnCorpus['8']['10'];
    expect(redLetterVerse(bsbJohn, 8, 10, verse10.text).filter(part => part.red).map(part => part.text).join('')).toBe('Woman, where are your accusers? Has no one condemned you?”');

    const verse25 = typedBsbJohnCorpus['8']['25'];
    const red25 = redLetterVerse(bsbJohn, 8, 25, verse25.text).filter(part => part.red).map(part => part.text).join('');
    expect(red25).toBe('Just what I have been telling you from the beginning,”');
    expect(redLetterVerse(bsbJohn, 8, 25, verse25.text).some(part => !part.red && part.text.includes('Jesus replied'))).toBe(true);

    const verse29 = typedBsbJohnCorpus['8']['29'];
    const red29 = redLetterVerse(bsbJohn, 8, 29, verse29.text).filter(part => part.red).map(part => part.text).join('');
    expect(red29).toBe('He who sent Me is with Me. He has not left Me alone, because I always do what pleases Him.”');
    expect(red29).not.toContain('The Truth Will Set You Free');

    const verse41 = typedBsbJohnCorpus['8']['41'];
    expect(redLetterVerse(bsbJohn, 8, 41, verse41.text).filter(part => part.red).map(part => part.text).join('')).toBe('You are doing the works of your father.”');

    const verse47 = typedBsbJohnCorpus['8']['47'];
    const red47 = redLetterVerse(bsbJohn, 8, 47, verse47.text).filter(part => part.red).map(part => part.text).join('');
    expect(red47).toBe('Whoever belongs to God hears the words of God. The reason you do not hear is that you do not belong to God.”');
    expect(red47).not.toContain('Before Abraham Was Born');
  });

  it('includes the complete spoken statements in John 8:7 and 8:10 across versions', () => {
    const cases = [
      { corpus: webJohn, seven: 'He who is without sin among you, let him throw the first stone at her.”', ten: 'Woman, where are your accusers? Did no one condemn you?”' },
      { corpus: asvJohn, seven: 'He that is without sin among you, let him first cast a stone at her.', ten: 'Woman, where are they? did no man condemn thee?' },
      { corpus: bsbJohn, seven: 'Let him who is without sin among you be the first to cast a stone at her.”', ten: 'Woman, where are your accusers? Has no one condemned you?”' },
      { corpus: yltJohn, seven: 'The sinless of you — let him first cast the stone at her;\'', ten: 'Woman, where are those — thine accusers? did no one pass sentence upon thee?\'' },
    ];
    for (const item of cases) {
      const verse7 = item.corpus['8']['7'];
      const red7 = redLetterVerse(item.corpus, 8, 7, verse7.text).filter(part => part.red).map(part => part.text).join('');
      expect(red7).toBe(item.seven);
      const verse10 = item.corpus['8']['10'];
      const red10 = redLetterVerse(item.corpus, 8, 10, verse10.text).filter(part => part.red).map(part => part.text).join('');
      expect(red10).toBe(item.ten);
    }
  });

  it('does not apply remaining John 8 red letters when the displayed text differs', () => {
    expect(redLetterVerse(asvJohn, 8, 55, 'Changed wording')).toEqual([{ text: 'Changed wording', red: false }]);
  });
});

const matthew34Reviewed = [{ chapter: 3, verse: 15 }, { chapter: 4, verse: 4 }, { chapter: 4, verse: 7 }, { chapter: 4, verse: 10 }, { chapter: 4, verse: 17 }, { chapter: 4, verse: 19 }] as const;

describe('Matthew 3-4 translation-specific red-letter spans', () => {
  const versions = [
    { version: 'KJV', corpus: matthew },
    { version: 'WEB', corpus: webMatthew },
    { version: 'ASV', corpus: asvMatthew },
    { version: 'BSB', corpus: bsbMatthew },
    { version: 'YLT', corpus: yltMatthew },
  ];

  it.each(versions)('$version has reviewed Jesus-speech spans in Matthew 3-4', ({ corpus }) => {
    const typedCorpus = corpus as unknown as ChapterCorpus;
    for (const item of matthew34Reviewed) {
      const annotation = typedCorpus[String(item.chapter)][String(item.verse)];
      expect(annotation, `missing Matthew ${item.chapter}:${item.verse}`).toBeDefined();
      const parts = redLetterVerse(corpus, item.chapter, item.verse, annotation.text);
      expect(parts.map(part => part.text).join('')).toBe(annotation.text);
      expect(parts.some(part => part.red)).toBe(true);
    }
  });

  it('splits BSB Matthew 3:15, 4:10, and 4:19 around Jesus attributions', () => {
    const verse315 = bsbMatthew['3']['15'];
    const parts315 = redLetterVerse(bsbMatthew, 3, 15, verse315.text);
    expect(parts315.filter(part => part.red).map(part => part.text).join('')).toBe('Let it be so now,”It is fitting for us to fulfill all righteousness in this way.”');
    expect(parts315.some(part => !part.red && part.text.includes('Jesus replied'))).toBe(true);

    const verse410 = bsbMatthew['4']['10'];
    const parts410 = redLetterVerse(bsbMatthew, 4, 10, verse410.text);
    expect(parts410.filter(part => part.red).map(part => part.text).join('')).toBe('Away from Me, Satan!”For it is written: ‘Worship the Lord your God and serve Him only.’ ”');
    expect(parts410.some(part => !part.red && part.text.includes('Jesus told him'))).toBe(true);

    const verse419 = bsbMatthew['4']['19'];
    const parts419 = redLetterVerse(bsbMatthew, 4, 19, verse419.text);
    expect(parts419.filter(part => part.red).map(part => part.text).join('')).toBe('Come, follow Me,”and I will make you fishers of men.');
    expect(parts419.some(part => !part.red && part.text.includes('Jesus said'))).toBe(true);
  });

  it('stops BSB Matthew 4:17 before the appended section heading', () => {
    const verse = bsbMatthew['4']['17'];
    const red = redLetterVerse(bsbMatthew, 4, 17, verse.text).filter(part => part.red).map(part => part.text).join('');
    expect(red).toBe('Repent, for the kingdom of heaven is near.”');
    expect(red).not.toContain('The First Disciples');
  });
});

describe('Matthew chapter 5 complete Sermon on the Mount red-letter spans', () => {
  const versions = [
    { version: 'KJV', corpus: matthew },
    { version: 'WEB', corpus: webMatthew },
    { version: 'ASV', corpus: asvMatthew },
    { version: 'BSB', corpus: bsbMatthew },
    { version: 'YLT', corpus: yltMatthew },
  ];

  it.each(versions)('$version has Jesus-speech spans for Matthew 5:3-48', ({ corpus }) => {
    const typedCorpus = corpus as unknown as ChapterCorpus;
    for (let verseNumber = 3; verseNumber <= 48; verseNumber++) {
      const annotation = typedCorpus['5'][String(verseNumber)];
      expect(annotation, `missing Matthew 5:${verseNumber} annotation`).toBeDefined();
      const parts = redLetterVerse(corpus, 5, verseNumber, annotation.text);
      expect(parts.map(part => part.text).join('')).toBe(annotation.text);
      expect(parts.some(part => part.red)).toBe(true);
    }
  });

  it('stops BSB Matthew 5 red letters before all appended section headings', () => {
    const headings = {
      12: 'Salt and Light',
      16: 'The Fulfillment of the Law',
      20: 'Anger and Reconciliation',
      26: 'Adultery',
      30: 'Divorce',
      32: 'Oaths and Vows',
      37: 'Love Your Enemies',
    } as const;
    for (const [verseKey, heading] of Object.entries(headings)) {
      const verse = bsbMatthew['5'][verseKey as keyof typeof bsbMatthew['5']];
      const parts = redLetterVerse(bsbMatthew, 5, Number(verseKey), verse.text);
      const red = parts.filter(part => part.red).map(part => part.text).join('');
      const headingIndex = verse.text.indexOf(heading);
      expect(headingIndex).toBeGreaterThan(0);
      expect(red).toBe(verse.text.slice(0, headingIndex).trimEnd());
      expect(red).not.toContain(heading);
    }
  });

  it('does not apply Matthew 5 red letters when the displayed text differs', () => {
    expect(redLetterVerse(asvMatthew, 5, 48, 'Changed wording')).toEqual([{ text: 'Changed wording', red: false }]);
  });
});

describe('Matthew chapter 6 complete red-letter spans', () => {
  const versions = [
    { version: 'KJV', corpus: matthew },
    { version: 'WEB', corpus: webMatthew },
    { version: 'ASV', corpus: asvMatthew },
    { version: 'BSB', corpus: bsbMatthew },
    { version: 'YLT', corpus: yltMatthew },
  ];

  it.each(versions)('$version has Jesus-speech spans for Matthew 6:1-34', ({ corpus }) => {
    const typedCorpus = corpus as unknown as ChapterCorpus;
    for (let verseNumber = 1; verseNumber <= 34; verseNumber++) {
      const annotation = typedCorpus['6'][String(verseNumber)];
      expect(annotation, `missing Matthew 6:${verseNumber} annotation`).toBeDefined();
      const parts = redLetterVerse(corpus, 6, verseNumber, annotation.text);
      expect(parts.map(part => part.text).join('')).toBe(annotation.text);
      expect(parts.some(part => part.red)).toBe(true);
    }
  });

  it('stops BSB Matthew 6 before all appended section headings', () => {
    const headings = {
      4: 'The Lord’s Prayer',
      15: 'Proper Fasting',
      18: 'Treasures in Heaven',
      21: 'The Lamp of the Body',
      24: 'Do Not Worry',
    } as const;
    for (const [verseKey, heading] of Object.entries(headings)) {
      const verse = bsbMatthew['6'][verseKey as keyof typeof bsbMatthew['6']];
      const red = redLetterVerse(bsbMatthew, 6, Number(verseKey), verse.text).filter(part => part.red).map(part => part.text).join('');
      const headingIndex = verse.text.indexOf(heading);
      expect(headingIndex).toBeGreaterThan(0);
      expect(red).toBe(verse.text.slice(0, headingIndex).trimEnd());
      expect(red).not.toContain(heading);
    }
  });

  it('does not apply Matthew 6 red letters when the displayed text differs', () => {
    expect(redLetterVerse(yltMatthew, 6, 34, 'Changed wording')).toEqual([{ text: 'Changed wording', red: false }]);
  });
});

describe('Matthew chapter 7 complete red-letter spans', () => {
  const versions = [
    { version: 'KJV', corpus: matthew },
    { version: 'WEB', corpus: webMatthew },
    { version: 'ASV', corpus: asvMatthew },
    { version: 'BSB', corpus: bsbMatthew },
    { version: 'YLT', corpus: yltMatthew },
  ];

  it.each(versions)('$version has Jesus-speech spans for Matthew 7:1-27', ({ corpus }) => {
    const typedCorpus = corpus as unknown as ChapterCorpus;
    for (let verseNumber = 1; verseNumber <= 27; verseNumber++) {
      const annotation = typedCorpus['7'][String(verseNumber)];
      expect(annotation, `missing Matthew 7:${verseNumber} annotation`).toBeDefined();
      const parts = redLetterVerse(corpus, 7, verseNumber, annotation.text);
      expect(parts.map(part => part.text).join('')).toBe(annotation.text);
      expect(parts.some(part => part.red)).toBe(true);
    }
  });

  it('stops BSB Matthew 7 before appended section headings', () => {
    const headings = {
      6: 'Ask, Seek, Knock',
      12: 'The Narrow Gate',
      14: 'A Tree and Its Fruit',
      23: 'The House on the Rock',
      27: 'The Authority of Jesus',
    } as const;
    for (const [verseKey, heading] of Object.entries(headings)) {
      const verse = bsbMatthew['7'][verseKey as keyof typeof bsbMatthew['7']];
      const red = redLetterVerse(bsbMatthew, 7, Number(verseKey), verse.text).filter(part => part.red).map(part => part.text).join('');
      const headingIndex = verse.text.indexOf(heading);
      expect(headingIndex).toBeGreaterThan(0);
      expect(red).toBe(verse.text.slice(0, headingIndex).trimEnd());
      expect(red).not.toContain(heading);
    }
  });

  it('does not apply Matthew 7 red letters when the displayed text differs', () => {
    expect(redLetterVerse(webMatthew, 7, 27, 'Changed wording')).toEqual([{ text: 'Changed wording', red: false }]);
  });
});

const matthew8ReviewedVerses = [3, 4, 7, 10, 11, 12, 13, 20, 22, 26, 32] as const;

describe('Matthew chapter 8 translation-specific red-letter spans', () => {
  const versions = [
    { version: 'KJV', corpus: matthew },
    { version: 'WEB', corpus: webMatthew },
    { version: 'ASV', corpus: asvMatthew },
    { version: 'BSB', corpus: bsbMatthew },
    { version: 'YLT', corpus: yltMatthew },
  ];

  it.each(versions)('$version has reviewed Jesus-speech spans in Matthew 8', ({ corpus }) => {
    const typedCorpus = corpus as unknown as ChapterCorpus;
    for (const verseNumber of matthew8ReviewedVerses) {
      const annotation = typedCorpus['8'][String(verseNumber)];
      expect(annotation, `missing Matthew 8:${verseNumber} annotation`).toBeDefined();
      const parts = redLetterVerse(corpus, 8, verseNumber, annotation.text);
      expect(parts.map(part => part.text).join('')).toBe(annotation.text);
      expect(parts.some(part => part.red)).toBe(true);
    }
  });

  it('splits BSB Matthew 8:3 and 8:26 around Jesus attributions', () => {
    const verse3 = bsbMatthew['8']['3'];
    const parts3 = redLetterVerse(bsbMatthew, 8, 3, verse3.text);
    expect(parts3.filter(part => part.red).map(part => part.text).join('')).toBe('I am willing,”Be clean!”');
    expect(parts3.some(part => !part.red && part.text.includes('He said'))).toBe(true);

    const verse26 = bsbMatthew['8']['26'];
    const parts26 = redLetterVerse(bsbMatthew, 8, 26, verse26.text);
    expect(parts26.filter(part => part.red).map(part => part.text).join('')).toBe('You of little faith,”why are you so afraid?”');
    expect(parts26.some(part => !part.red && part.text.includes('Jesus replied'))).toBe(true);
  });

  it('stops BSB Matthew 8:4, 8:13, and 8:22 before section headings', () => {
    const cases = [
      { verse: 4, heading: 'The Faith of the Centurion', spoken: 'See that you don’t tell anyone. But go, show yourself to the priest and offer the gift prescribed by Moses, as a testimony to them.”' },
      { verse: 13, heading: 'Jesus Heals at Peter’s House', spoken: 'Go! As you have believed, so will it be done for you.”' },
      { verse: 22, heading: 'Jesus Calms the Storm', spoken: 'Follow Me, and let the dead bury their own dead.”' },
    ];
    for (const item of cases) {
      const verse = bsbMatthew['8'][String(item.verse) as '4' | '13' | '22'];
      const parts = redLetterVerse(bsbMatthew, 8, item.verse, verse.text);
      const red = parts.filter(part => part.red).map(part => part.text).join('');
      expect(red).toBe(item.spoken);
      expect(red).not.toContain(item.heading);
    }
  });

  it('keeps the narration after the command in Matthew 8:32 uncoloured', () => {
    const verse = bsbMatthew['8']['32'];
    const parts = redLetterVerse(bsbMatthew, 8, 32, verse.text);
    expect(parts.filter(part => part.red).map(part => part.text).join('')).toBe('Go!”');
    expect(parts.some(part => !part.red && part.text.includes('He told them'))).toBe(true);
  });

  it('does not apply Matthew 8 red letters when the displayed text differs', () => {
    expect(redLetterVerse(yltMatthew, 8, 32, 'Changed wording')).toEqual([{ text: 'Changed wording', red: false }]);
  });
});

const matthew9ReviewedVerses = [2, 4, 5, 6, 9, 12, 13, 15, 16, 17, 22, 24, 28, 29, 30, 37, 38] as const;

describe('Matthew chapter 9 translation-specific red-letter spans', () => {
  const versions = [
    { version: 'KJV', corpus: matthew },
    { version: 'WEB', corpus: webMatthew },
    { version: 'ASV', corpus: asvMatthew },
    { version: 'BSB', corpus: bsbMatthew },
    { version: 'YLT', corpus: yltMatthew },
  ];

  it.each(versions)('$version has reviewed Jesus-speech spans in Matthew 9', ({ corpus }) => {
    const typedCorpus = corpus as unknown as ChapterCorpus;
    for (const verseNumber of matthew9ReviewedVerses) {
      const annotation = typedCorpus['9'][String(verseNumber)];
      expect(annotation, `missing Matthew 9:${verseNumber} annotation`).toBeDefined();
      const parts = redLetterVerse(corpus, 9, verseNumber, annotation.text);
      expect(parts.map(part => part.text).join('')).toBe(annotation.text);
      expect(parts.some(part => part.red)).toBe(true);
    }
  });

  it('splits BSB Matthew 9:6, 9:22, and 9:24 around speaker attributions', () => {
    const verse6 = bsbMatthew['9']['6'];
    const parts6 = redLetterVerse(bsbMatthew, 9, 6, verse6.text);
    expect(parts6.filter(part => part.red).map(part => part.text).join('')).toBe('But so that you may know that the Son of Man has authority on earth to forgive sins...”Get up, pick up your mat, and go home.”');
    expect(parts6.some(part => !part.red && part.text.includes('Then He said to the paralytic'))).toBe(true);

    const verse22 = bsbMatthew['9']['22'];
    const parts22 = redLetterVerse(bsbMatthew, 9, 22, verse22.text);
    expect(parts22.filter(part => part.red).map(part => part.text).join('')).toBe('Take courage, daughter,”your faith has healed you.”');
    expect(parts22.some(part => !part.red && part.text.includes('He said'))).toBe(true);

    const verse24 = bsbMatthew['9']['24'];
    const parts24 = redLetterVerse(bsbMatthew, 9, 24, verse24.text);
    expect(parts24.filter(part => part.red).map(part => part.text).join('')).toBe('Go away,”The girl is not dead, but asleep.”');
    expect(parts24.some(part => !part.red && part.text.includes('He told them'))).toBe(true);
  });

  it('excludes BSB Matthew 9 section headings and other speakers', () => {
    const headings = [
      { verse: 13, heading: 'Questions about Fasting' },
      { verse: 15, heading: 'The Patches and the Wineskins' },
      { verse: 17, heading: 'The Healing Touch of Jesus' },
    ];
    for (const item of headings) {
      const verse = bsbMatthew['9'][String(item.verse) as '13' | '15' | '17'];
      const red = redLetterVerse(bsbMatthew, 9, item.verse, verse.text).filter(part => part.red).map(part => part.text).join('');
      expect(red).not.toContain(item.heading);
    }

    const verse28 = bsbMatthew['9']['28'];
    const parts28 = redLetterVerse(bsbMatthew, 9, 28, verse28.text);
    expect(parts28.filter(part => part.red).map(part => part.text).join('')).toBe('Do you believe that I am able to do this?”');
    expect(parts28.some(part => !part.red && part.text.includes('Yes, Lord'))).toBe(true);
  });

  it('keeps narration outside the brief commands in Matthew 9:29-30', () => {
    const verse29 = bsbMatthew['9']['29'];
    expect(redLetterVerse(bsbMatthew, 9, 29, verse29.text).filter(part => part.red).map(part => part.text).join('')).toBe('According to your faith will it be done to you.”');
    const verse30 = bsbMatthew['9']['30'];
    expect(redLetterVerse(bsbMatthew, 9, 30, verse30.text).filter(part => part.red).map(part => part.text).join('')).toBe('See that no one finds out about this!”');
  });

  it('does not apply Matthew 9 red letters when the displayed text differs', () => {
    expect(redLetterVerse(webMatthew, 9, 30, 'Changed wording')).toEqual([{ text: 'Changed wording', red: false }]);
  });
});

describe('Matthew chapter 10 complete red-letter spans', () => {
  const versions = [
    { version: 'KJV', corpus: matthew },
    { version: 'WEB', corpus: webMatthew },
    { version: 'ASV', corpus: asvMatthew },
    { version: 'BSB', corpus: bsbMatthew },
    { version: 'YLT', corpus: yltMatthew },
  ];

  it.each(versions)('$version has Jesus-speech spans for Matthew 10:5-42', ({ corpus }) => {
    const typedCorpus = corpus as unknown as ChapterCorpus;
    for (let verseNumber = 5; verseNumber <= 42; verseNumber++) {
      const annotation = typedCorpus['10'][String(verseNumber)];
      expect(annotation, `missing Matthew 10:${verseNumber} annotation`).toBeDefined();
      const parts = redLetterVerse(corpus, 10, verseNumber, annotation.text);
      expect(parts.map(part => part.text).join('')).toBe(annotation.text);
      expect(parts.some(part => part.red)).toBe(true);
    }
  });

  it('keeps Matthew 10:5 narration outside Jesus’ instructions', () => {
    const verse = bsbMatthew['10']['5'];
    const parts = redLetterVerse(bsbMatthew, 10, 5, verse.text);
    expect(parts.filter(part => part.red).map(part => part.text).join('')).toBe('Do not go onto the road of the Gentiles or enter any town of the Samaritans.');
    expect(parts.some(part => !part.red && part.text.includes('These twelve Jesus sent out'))).toBe(true);
  });

  it('stops BSB Matthew 10 before appended section headings', () => {
    const headings = {
      15: 'Sheep among Wolves',
      25: 'Fear God Alone',
      31: 'Confessing Christ',
      33: 'Not Peace but a Sword',
      39: 'The Reward of Service',
    } as const;
    for (const [verseKey, heading] of Object.entries(headings)) {
      const verse = bsbMatthew['10'][verseKey as keyof typeof bsbMatthew['10']];
      const red = redLetterVerse(bsbMatthew, 10, Number(verseKey), verse.text).filter(part => part.red).map(part => part.text).join('');
      const headingIndex = verse.text.indexOf(heading);
      expect(headingIndex).toBeGreaterThan(0);
      expect(red).toBe(verse.text.slice(0, headingIndex).trimEnd());
      expect(red).not.toContain(heading);
    }
  });

  it('does not apply Matthew 10 red letters when the displayed text differs', () => {
    expect(redLetterVerse(asvMatthew, 10, 42, 'Changed wording')).toEqual([{ text: 'Changed wording', red: false }]);
  });
});

const matthew11ReviewedVerses = [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30] as const;

describe('Matthew chapter 11 translation-specific red-letter spans', () => {
  const versions = [
    { version: 'KJV', corpus: matthew },
    { version: 'WEB', corpus: webMatthew },
    { version: 'ASV', corpus: asvMatthew },
    { version: 'BSB', corpus: bsbMatthew },
    { version: 'YLT', corpus: yltMatthew },
  ];

  it.each(versions)('$version has reviewed Jesus-speech spans in Matthew 11', ({ corpus }) => {
    const typedCorpus = corpus as unknown as ChapterCorpus;
    for (const verseNumber of matthew11ReviewedVerses) {
      const annotation = typedCorpus['11'][String(verseNumber)];
      expect(annotation, `missing Matthew 11:${verseNumber} annotation`).toBeDefined();
      const parts = redLetterVerse(corpus, 11, verseNumber, annotation.text);
      expect(parts.map(part => part.text).join('')).toBe(annotation.text);
      expect(parts.some(part => part.red)).toBe(true);
    }
  });

  it('keeps the Matthew 11:4, 11:7, and 11:25 attributions outside the spoken text', () => {
    const verse4 = bsbMatthew['11']['4'];
    expect(redLetterVerse(bsbMatthew, 11, 4, verse4.text).filter(part => part.red).map(part => part.text).join('')).toBe('Go back and report to John what you hear and see:');
    expect(redLetterVerse(bsbMatthew, 11, 4, verse4.text).some(part => !part.red && part.text.includes('Jesus replied'))).toBe(true);

    const verse7 = bsbMatthew['11']['7'];
    const parts7 = redLetterVerse(bsbMatthew, 11, 7, verse7.text);
    expect(parts7.filter(part => part.red).map(part => part.text).join('')).toBe('What did you go out into the wilderness to see? A reed swaying in the wind?');
    expect(parts7.some(part => !part.red && part.text.includes('Jesus began to speak'))).toBe(true);

    const verse25 = bsbMatthew['11']['25'];
    const parts25 = redLetterVerse(bsbMatthew, 11, 25, verse25.text);
    expect(parts25.filter(part => part.red).map(part => part.text).join('')).toBe('I praise You, Father, Lord of heaven and earth, because You have hidden these things from the wise and learned, and revealed them to little children.');
    expect(parts25.some(part => !part.red && part.text.includes('At that time Jesus declared'))).toBe(true);
  });

  it('stops BSB Matthew 11 before appended section headings', () => {
    const headings = {
      6: 'Jesus Testifies about John',
      19: 'Woe to the Unrepentant',
      24: 'Rest for the Weary',
    } as const;
    for (const [verseKey, heading] of Object.entries(headings)) {
      const verse = bsbMatthew['11'][verseKey as keyof typeof bsbMatthew['11']];
      const red = redLetterVerse(bsbMatthew, 11, Number(verseKey), verse.text).filter(part => part.red).map(part => part.text).join('');
      const headingIndex = verse.text.indexOf(heading);
      expect(headingIndex).toBeGreaterThan(0);
      expect(red).toBe(verse.text.slice(0, headingIndex).trimEnd());
      expect(red).not.toContain(heading);
    }
  });

  it('does not apply Matthew 11 red letters when the displayed text differs', () => {
    expect(redLetterVerse(yltMatthew, 11, 30, 'Changed wording')).toEqual([{ text: 'Changed wording', red: false }]);
  });
});


describe('John 8 red-letter annotations across all five translations', () => {
  const reviewedVerses = [
    7, 10, 11, 12, 14, 15, 16, 17, 18, 19,
    21, 23, 24, 25, 26, 28, 29, 31, 32, 34,
    35, 36, 37, 38, 39, 40, 41, 42, 43, 44,
    45, 46, 47, 49, 50, 51, 54, 55, 56, 58,
  ];
  const translatedCorpora = [
    ['KJV', john],
    ['WEB', webJohn],
    ['ASV', asvJohn],
    ['BSB', bsbJohn],
    ['YLT', yltJohn],
  ] as const;

  it('preserves exact text and valid red-letter spans for every reviewed John 8 verse', () => {
    for (const [version, corpus] of translatedCorpora) {
      const typedCorpus = corpus as unknown as ChapterCorpus;
      for (const verseNumber of reviewedVerses) {
        const verse = typedCorpus['8'][String(verseNumber)];
        expect(verse, `${version} John 8:${verseNumber} should be reviewed`).toBeDefined();
        const parts = redLetterVerse(typedCorpus, 8, verseNumber, verse.text);
        expect(parts.map((part) => part.text).join('')).toBe(verse.text);
        expect(parts.some((part) => part.red), `${version} John 8:${verseNumber} should contain red speech`).toBe(true);
      }
    }
  });

  it('does not omit words inside continuous KJV speech in John 8', () => {
    const expectedSpeech: Record<number, string> = {
      14: 'Though I bear record of myself, yet my record is true: for I know whence I came, and whither I go; but ye cannot tell whence I come, and whither I go.',
      24: 'I said therefore unto you, that ye shall die in your sins: for if ye believe not that I am he, ye shall die in your sins.',
      25: 'Even the same that I said unto you from the beginning.',
      28: 'When ye have lifted up the Son of man, then shall ye know that I am he, and that I do nothing of myself; but as my Father hath taught me, I speak these things.',
      31: 'If ye continue in my word, then are ye my disciples indeed;',
      35: 'And the servant abideth not in the house for ever: but the Son abideth ever.',
      43: 'Why do ye not understand my speech? even because ye cannot hear my word.',
      44: 'Ye are of your father the devil, and the lusts of your father ye will do. He was a murderer from the beginning, and abode not in the truth, because there is no truth in him. When he speaketh a lie, he speaketh of his own: for he is a liar, and the father of it.',
      45: 'And because I tell you the truth, ye believe me not.',
      47: "He that is of God heareth God's words: ye therefore hear them not, because ye are not of God.",
      56: 'Your father Abraham rejoiced to see my day: and he saw it, and was glad.',
    };
    for (const [verseKey, expected] of Object.entries(expectedSpeech)) {
      const verseNumber = Number(verseKey);
      const verse = typedJohnCorpus['8'][verseKey as keyof typeof typedJohnCorpus['8']];
      const redText = redLetterVerse(john, 8, verseNumber, verse.text)
        .filter((part) => part.red)
        .map((part) => part.text)
        .join('');
      expect(redText, `KJV John 8:${verseNumber} should retain every spoken word`).toBe(expected);
    }
  });

  it('keeps speaker attributions outside the red text in translated John 8:14 and 8:34', () => {
    for (const [version, corpus] of translatedCorpora) {
      const typedCorpus = corpus as unknown as ChapterCorpus;
      for (const verseNumber of [14, 34]) {
        const verse = typedCorpus['8'][String(verseNumber)];
        const parts = redLetterVerse(typedCorpus, 8, verseNumber, verse.text);
        expect(parts[0].red, `${version} John 8:${verseNumber} attribution should remain black`).toBe(false);
      }
    }
  });

  it('keeps the other speakers black in BSB John 8:19 and Jesus declaration separated in 8:58', () => {
    const verse19 = typedBsbJohnCorpus['8']['19'];
    const parts19 = redLetterVerse(bsbJohn, 8, 19, verse19.text);
    expect(parts19[0].red).toBe(false);
    expect(parts19.some((part) => part.text.includes('You do not know Me') && part.red)).toBe(true);
    expect(parts19.some((part) => part.text.includes('Where is Your Father?') && part.red)).toBe(false);

    const verse58 = typedBsbJohnCorpus['8']['58'];
    const parts58 = redLetterVerse(bsbJohn, 8, 58, verse58.text);
    expect(parts58.some((part) => part.text.includes('Jesus declared') && part.red)).toBe(false);
    expect(parts58.some((part) => part.text.includes('before Abraham was born') && part.red)).toBe(true);
  });
});

describe('John chapter 9 Jesus-speech spans across all five translations', () => {
  const corpora = [
    ['KJV', john],
    ['WEB', webJohn],
    ['ASV', asvJohn],
    ['BSB', bsbJohn],
    ['YLT', yltJohn],
  ] as const;

  const expectedSpeech = {
    KJV: {
      3: ['Neither hath this man sinned, nor his parents: but that the works of God should be made manifest in him.'],
      4: ['I must work the works of him that sent me, while it is day: the night cometh, when no man can work.'],
      5: ['As long as I am in the world, I am the light of the world.'],
      7: ['Go, wash in the pool of Siloam,'],
      35: ['Dost thou believe on the Son of God?'],
      37: ['Thou hast both seen him, and it is he that talketh with thee.'],
      39: ['For judgment I am come into this world, that they which see not might see; and that they which see might be made blind.'],
      41: ['If ye were blind, ye should have no sin: but now ye say, We see; therefore your sin remaineth.'],
    },
    WEB: {
      3: ['This man didn’t sin, nor did his parents; but, that the works of God might be revealed in him.'],
      4: ['I must work the works of him who sent me while it is day. The night is coming, when no one can work.'],
      5: ['While I am in the world, I am the light of the world.”'],
      7: ['Go, wash in the pool of Siloam”'],
      35: ['Do you believe in the Son of God?”'],
      37: ['You have both seen him, and it is he who speaks with you.”'],
      39: ['I came into this world for judgment, that those who don’t see may see; and that those who see may become blind.”'],
      41: ['If you were blind, you would have no sin; but now you say, ‘We see.’ Therefore your sin remains.'],
    },
    ASV: {
      3: ['Neither did this man sin, nor his parents: but that the works of God should be made manifest in him.'],
      4: ['We must work the works of him that sent me, while it is day: the night cometh, when no man can work.'],
      5: ['When I am in the world, I am the light of the world.'],
      7: ['Go, wash in the pool of Siloam'],
      35: ['Dost thou believe on the Son of God?'],
      37: ['Thou hast both seen him, and he it is that speaketh with thee.'],
      39: ['For judgment came I into this world, that they that see not may see; and that they that see may become blind.'],
      41: ['If ye were blind, ye would have no sin: but now ye say, We see: your sin remaineth.'],
    },
    BSB: {
      3: ['Neither this man nor his parents sinned, but this happened so that the works of God would be displayed in him.'],
      4: ['While it is daytime, we must do the works of Him who sent Me. Night is coming, when no one can work.'],
      5: ['While I am in the world, I am the light of the world.”'],
      7: ['Go, wash in the Pool of Siloam”'],
      35: ['Do you believe in the Son of Man?”'],
      37: ['“You have already seen Him,”', '“He is the One speaking with you.”'], 
      39: ['For judgment I have come into this world, so that the blind may see and those who see may become blind.”'],
      41: ['“If you were blind,”', '“you would not be guilty of sin. But since you claim you can see, your guilt remains.”'], 
    },
    YLT: {
      3: ['Neither did this one sin nor his parents, but that the works of God may be manifested in him;'],
      4: ['it behoveth me to be working the works of Him who sent me while it is day; night doth come, when no one is able to work: —'],
      5: ["when I am in the world, I am a light of the world.'"],
      7: ["'Go away, wash at the pool of Siloam,'"],
      35: ["Dost thou believe in the Son of God?'"],
      37: ["Thou hast both seen him, and he who is speaking with thee is he;'"],
      39: ["For judgment I to this world did come, that those not seeing may see, and those seeing may become blind.'"],
      41: ['If ye were blind, ye were not having had sin, but now ye say — We see, therefore doth your sin remain.'],
    },
  } as const;

  it.each(corpora)('%s has exact red-letter speech and excludes narration in John 9', (version, corpus) => {
    const typedCorpus = corpus as unknown as ChapterCorpus;
    const expectedForVersion = expectedSpeech[version];
    for (const [verseKey, expectedSegments] of Object.entries(expectedForVersion)) {
      const verseNumber = Number(verseKey);
      const verse = typedCorpus['9'][verseKey];
      expect(verse, `${version} John 9:${verseNumber} annotation should exist`).toBeDefined();
      const parts = redLetterVerse(typedCorpus, 9, verseNumber, verse.text);
      expect(parts.map((part) => part.text).join('')).toBe(verse.text);
      expect(parts.filter((part) => part.red).map((part) => part.text)).toEqual(expectedSegments);
    }
  });

  it('keeps John 9 narration and other speakers outside Jesus’ red-letter spans', () => {
    const bsb7 = redLetterVerse(bsbJohn, 9, 7, typedBsbJohnCorpus['9']['7'].text);
    expect(bsb7.some((part) => !part.red && part.text.includes('which means “Sent”'))).toBe(true);
    expect(bsb7.some((part) => !part.red && part.text.includes('So the man went'))).toBe(true);

    const bsb37 = redLetterVerse(bsbJohn, 9, 37, typedBsbJohnCorpus['9']['37'].text);
    expect(bsb37.some((part) => !part.red && part.text.includes('Jesus answered'))).toBe(true);

    const bsb41 = redLetterVerse(bsbJohn, 9, 41, typedBsbJohnCorpus['9']['41'].text);
    expect(bsb41.some((part) => !part.red && part.text.includes('Jesus replied'))).toBe(true);

    expect(redLetterVerse(webJohn, 9, 35, 'Changed wording')).toEqual([{ text: 'Changed wording', red: false }]);
  });
});

const john10ExpandedReviewedVerses = [
  1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18,
  25, 26, 27, 28, 29, 30, 32, 34, 35, 36, 37, 38,
] as const;

describe('John chapter 10 red-letter annotations across all five translations', () => {
  const versions = [
    { version: 'KJV', corpus: john },
    { version: 'WEB', corpus: webJohn },
    { version: 'ASV', corpus: asvJohn },
    { version: 'BSB', corpus: bsbJohn },
    { version: 'YLT', corpus: yltJohn },
  ] as const;

  it.each(versions)('$version has complete reviewed Jesus-speech annotations in John 10', ({ version, corpus }) => {
    const typedCorpus = corpus as unknown as ChapterCorpus;
    for (const verseNumber of john10ExpandedReviewedVerses) {
      const verse = typedCorpus['10'][String(verseNumber)];
      expect(verse, `${version} John 10:${verseNumber} annotation should exist`).toBeDefined();
      const parts = redLetterVerse(typedCorpus, 10, verseNumber, verse.text);
      expect(parts.map((part) => part.text).join('')).toBe(verse.text);
      expect(parts.some((part) => part.red), `${version} John 10:${verseNumber} should contain Jesus’ words`).toBe(true);
    }
  });

  it('keeps BSB speaker attributions outside Jesus’ speech in John 10:25', () => {
    const verse = typedBsbJohnCorpus['10']['25'];
    const parts = redLetterVerse(bsbJohn, 10, 25, verse.text);
    expect(parts.filter((part) => part.red).map((part) => part.text)).toEqual([
      '“I already told you,”',
      '“but you did not believe. The works I do in My Father’s name testify on My behalf.',
    ]);
    expect(parts.some((part) => !part.red && part.text.includes('Jesus replied'))).toBe(true);
  });

  it('does not mark narration or other speakers red in John 10', () => {
    expect(typedJohnCorpus['10']['6']).toBeUndefined();
    expect(typedJohnCorpus['10']['19']).toBeUndefined();
    expect(typedJohnCorpus['10']['24']).toBeUndefined();
    expect(typedJohnCorpus['10']['31']).toBeUndefined();
    expect(typedJohnCorpus['10']['33']).toBeUndefined();
    expect(typedJohnCorpus['10']['39']).toBeUndefined();
    expect(redLetterVerse(webJohn, 10, 25, 'Changed wording')).toEqual([{ text: 'Changed wording', red: false }]);
  });
});

const john11ExpandedReviewedVerses = [4, 7, 9, 10, 11, 14, 15, 23, 25, 26, 34, 39, 40, 41, 42, 43, 44] as const;

describe('John chapter 11 red-letter annotations across all five translations', () => {
  const versions = [
    { version: 'KJV', corpus: john },
    { version: 'WEB', corpus: webJohn },
    { version: 'ASV', corpus: asvJohn },
    { version: 'BSB', corpus: bsbJohn },
    { version: 'YLT', corpus: yltJohn },
  ] as const;

  it.each(versions)('$version has reviewed Jesus-speech annotations in John 11', ({ version, corpus }) => {
    const typedCorpus = corpus as unknown as ChapterCorpus;
    for (const verseNumber of john11ExpandedReviewedVerses) {
      const verse = typedCorpus['11'][String(verseNumber)];
      expect(verse, `${version} John 11:${verseNumber} annotation should exist`).toBeDefined();
      const parts = redLetterVerse(typedCorpus, 11, verseNumber, verse.text);
      expect(parts.map((part) => part.text).join('')).toBe(verse.text);
      expect(parts.some((part) => part.red), `${version} John 11:${verseNumber} should contain Jesus’ words`).toBe(true);
    }
  });

  it('keeps the other speakers black in mixed-speaker BSB John 11 verses', () => {
    const verse34 = typedBsbJohnCorpus['11']['34'];
    const parts34 = redLetterVerse(bsbJohn, 11, 34, verse34.text);
    expect(parts34.filter((part) => part.red).map((part) => part.text)).toEqual(['“Where have you put him?”']);
    expect(parts34.some((part) => !part.red && part.text.includes('Come and see, Lord'))).toBe(true);

    const verse39 = typedBsbJohnCorpus['11']['39'];
    const parts39 = redLetterVerse(bsbJohn, 11, 39, verse39.text);
    expect(parts39.filter((part) => part.red).map((part) => part.text)).toEqual(['“Take away the stone,”']);
    expect(parts39.some((part) => !part.red && part.text.includes('Lord, by now he stinks'))).toBe(true);

    const verse44 = typedBsbJohnCorpus['11']['44'];
    const parts44 = redLetterVerse(bsbJohn, 11, 44, verse44.text);
    expect(parts44.filter((part) => part.red).map((part) => part.text)).toEqual(['Unwrap him and let him go,”']);
    expect(parts44.some((part) => !part.red && part.text.includes('The Plot to Kill Jesus'))).toBe(true);
  });

  it('leaves Martha’s answer and narration outside the red-letter corpus', () => {
    expect(typedJohnCorpus['11']['24']).toBeUndefined();
    expect(typedJohnCorpus['11']['35']).toBeUndefined();
    expect(typedJohnCorpus['11']['38']).toBeUndefined();
    expect(redLetterVerse(webJohn, 11, 40, 'Changed wording')).toEqual([{ text: 'Changed wording', red: false }]);
  });
});

const john12ExpandedReviewedVerses = [7, 8, 23, 24, 25, 26, 27, 28, 30, 31, 32, 35, 36, 44, 45, 46, 47, 48, 49, 50] as const;

describe('John chapter 12 red-letter annotations across all five translations', () => {
  const versions = [
    { version: 'KJV', corpus: john },
    { version: 'WEB', corpus: webJohn },
    { version: 'ASV', corpus: asvJohn },
    { version: 'BSB', corpus: bsbJohn },
    { version: 'YLT', corpus: yltJohn },
  ] as const;

  it.each(versions)('$version preserves the source text and has reviewed John 12 speech spans', ({ version, corpus }) => {
    const typedCorpus = corpus as unknown as ChapterCorpus;
    for (const verseNumber of john12ExpandedReviewedVerses) {
      const verse = typedCorpus['12'][String(verseNumber)];
      expect(verse, `${version} John 12:${verseNumber} annotation should exist`).toBeDefined();
      const parts = redLetterVerse(typedCorpus, 12, verseNumber, verse.text);
      expect(parts.map((part) => part.text).join('')).toBe(verse.text);
      expect(parts.some((part) => part.red), `${version} John 12:${verseNumber} should contain Jesus’ words`).toBe(true);
    }
  });

  it('keeps the BSB attribution and the heavenly voice outside Jesus’ speech', () => {
    const verse7 = typedBsbJohnCorpus['12']['7'];
    const parts7 = redLetterVerse(bsbJohn, 12, 7, verse7.text);
    expect(parts7.filter((part) => part.red).map((part) => part.text)).toEqual([
      '“Leave her alone,”',
      '“She has kept this perfume in preparation for the day of My burial.',
    ]);
    expect(parts7.some((part) => !part.red && part.text.includes('Jesus replied'))).toBe(true);

    const verse28 = typedBsbJohnCorpus['12']['28'];
    const parts28 = redLetterVerse(bsbJohn, 12, 28, verse28.text);
    expect(parts28.filter((part) => part.red).map((part) => part.text)).toEqual(['Father, glorify Your name!”']);
    expect(parts28.some((part) => !part.red && part.text.includes('Then a voice came from heaven'))).toBe(true);
  });

  it('excludes headings and narration after Jesus’ words', () => {
    const verse8 = typedBsbJohnCorpus['12']['8'];
    const parts8 = redLetterVerse(bsbJohn, 12, 8, verse8.text);
    expect(parts8.some((part) => !part.red && part.text.includes('The Plot to Kill Lazarus'))).toBe(true);

    const verse36 = typedWebJohnCorpus['12']['36'];
    const parts36 = redLetterVerse(webJohn, 12, 36, verse36.text);
    expect(parts36.some((part) => !part.red && part.text.includes('Jesus said these things'))).toBe(true);

    expect(typedJohnCorpus['12']['29']).toBeUndefined();
    expect(typedJohnCorpus['12']['33']).toBeUndefined();
    expect(typedJohnCorpus['12']['34']).toBeUndefined();
    expect(typedJohnCorpus['12']['37']).toBeUndefined();
  });
});

const john13ExpandedReviewedVerses = [7, 8, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 26, 27, 31, 32, 33, 34, 35, 36, 38] as const;

describe('John chapter 13 red-letter annotations across all five translations', () => {
  const versions = [
    { version: 'KJV', corpus: john },
    { version: 'WEB', corpus: webJohn },
    { version: 'ASV', corpus: asvJohn },
    { version: 'BSB', corpus: bsbJohn },
    { version: 'YLT', corpus: yltJohn },
  ] as const;

  it.each(versions)('$version preserves source text and has reviewed John 13 speech spans', ({ version, corpus }) => {
    const typedCorpus = corpus as unknown as ChapterCorpus;
    for (const verseNumber of john13ExpandedReviewedVerses) {
      const verse = typedCorpus['13'][String(verseNumber)];
      expect(verse, `${version} John 13:${verseNumber} annotation should exist`).toBeDefined();
      const parts = redLetterVerse(typedCorpus, 13, verseNumber, verse.text);
      expect(parts.map((part) => part.text).join('')).toBe(verse.text);
      expect(parts.some((part) => part.red), `${version} John 13:${verseNumber} should contain Jesus’ words`).toBe(true);
    }
  });

  it('keeps Peter’s words and narrator text outside Jesus’ speech in BSB mixed verses', () => {
    const verse8 = typedBsbJohnCorpus['13']['8'];
    const parts8 = redLetterVerse(bsbJohn, 13, 8, verse8.text);
    expect(parts8.filter((part) => part.red).map((part) => part.text)).toEqual([
      'Unless I wash you, you have no part with Me.”',
    ]);
    expect(parts8.some((part) => !part.red && part.text.includes('Peter told Him'))).toBe(true);

    const verse26 = typedBsbJohnCorpus['13']['26'];
    const parts26 = redLetterVerse(bsbJohn, 13, 26, verse26.text);
    expect(parts26.filter((part) => part.red).map((part) => part.text)).toEqual([
      'It is the one to whom I give this morsel after I have dipped it.”',
    ]);
    expect(parts26.some((part) => !part.red && part.text.includes('Then He dipped the morsel'))).toBe(true);

    const verse36 = typedBsbJohnCorpus['13']['36'];
    const parts36 = redLetterVerse(bsbJohn, 13, 36, verse36.text);
    expect(parts36.filter((part) => part.red).map((part) => part.text)).toEqual([
      'Where I am going, you cannot follow Me now, but you will follow later.”',
    ]);
    expect(parts36.some((part) => !part.red && part.text.includes('Lord, where are You going?'))).toBe(true);

    const verse38 = typedBsbJohnCorpus['13']['38'];
    const parts38 = redLetterVerse(bsbJohn, 13, 38, verse38.text);
    expect(parts38.filter((part) => part.red).map((part) => part.text)).toEqual([
      '“Will you lay down your life for Me?”',
      '“Truly, truly, I tell you, before the rooster crows, you will deny Me three times.’’',
    ]);
  });

  it('excludes BSB section headings and verses spoken by Peter', () => {
    const verse17 = redLetterVerse(bsbJohn, 13, 17, typedBsbJohnCorpus['13']['17'].text);
    expect(verse17.some((part) => !part.red && part.text.includes('Jesus Predicts His Betrayal'))).toBe(true);
    const verse35 = redLetterVerse(bsbJohn, 13, 35, typedBsbJohnCorpus['13']['35'].text);
    expect(verse35.some((part) => !part.red && part.text.includes('Jesus Predicts Peter’s Denial'))).toBe(true);
    expect(typedJohnCorpus['13']['6']).toBeUndefined();
    expect(typedJohnCorpus['13']['9']).toBeUndefined();
    expect(typedJohnCorpus['13']['37']).toBeUndefined();
  });
});

const john14ExpandedReviewedVerses = [1, 2, 3, 4, 6, 7, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 23, 24, 25, 26, 27, 28, 29, 30, 31] as const;

describe('John chapter 14 red-letter annotations across all five translations', () => {
  const versions = [
    { version: 'KJV', corpus: john },
    { version: 'WEB', corpus: webJohn },
    { version: 'ASV', corpus: asvJohn },
    { version: 'BSB', corpus: bsbJohn },
    { version: 'YLT', corpus: yltJohn },
  ] as const;

  it.each(versions)('$version preserves source text and has reviewed John 14 Jesus-speech spans', ({ version, corpus }) => {
    const typedCorpus = corpus as unknown as ChapterCorpus;
    for (const verseNumber of john14ExpandedReviewedVerses) {
      const verse = typedCorpus['14'][String(verseNumber)];
      expect(verse, `${version} John 14:${verseNumber} annotation should exist`).toBeDefined();
      const parts = redLetterVerse(typedCorpus, 14, verseNumber, verse.text);
      expect(parts.map((part) => part.text).join('')).toBe(verse.text);
      expect(parts.some((part) => part.red), `${version} John 14:${verseNumber} should contain Jesus’ words`).toBe(true);
    }
  });

  it('excludes BSB section headings appended to verses 4, 14, and 26', () => {
    for (const verseNumber of [4, 14, 26]) {
      const verse = typedBsbJohnCorpus['14'][String(verseNumber)];
      const parts = redLetterVerse(bsbJohn, 14, verseNumber, verse.text);
      expect(parts.some((part) => !part.red && /The Way, the Truth, and the Life|Jesus Promises the Holy Spirit|Peace I Leave with You/.test(part.text))).toBe(true);
    }
  });

  it('keeps the speaker introductions black in verses 6, 9, and 23', () => {
    for (const verseNumber of [6, 9, 23]) {
      const verse = typedBsbJohnCorpus['14'][String(verseNumber)];
      const parts = redLetterVerse(bsbJohn, 14, verseNumber, verse.text);
      expect(parts.some((part) => !part.red && /Jesus (answered|replied)/.test(part.text))).toBe(true);
    }
  });
});

const john15ExpandedReviewedVerses = Array.from({ length: 27 }, (_, index) => index + 1);

describe('John chapter 15 red-letter annotations across all five translations', () => {
  const versions = [
    { version: 'KJV', corpus: john },
    { version: 'WEB', corpus: webJohn },
    { version: 'ASV', corpus: asvJohn },
    { version: 'BSB', corpus: bsbJohn },
    { version: 'YLT', corpus: yltJohn },
  ] as const;

  it.each(versions)('$version preserves source text and marks Jesus’ John 15 discourse red', ({ version, corpus }) => {
    const typedCorpus = corpus as unknown as ChapterCorpus;
    for (const verseNumber of john15ExpandedReviewedVerses) {
      const verse = typedCorpus['15'][String(verseNumber)];
      expect(verse, `${version} John 15:${verseNumber} annotation should exist`).toBeDefined();
      const parts = redLetterVerse(typedCorpus, 15, verseNumber, verse.text);
      expect(parts.map((part) => part.text).join('')).toBe(verse.text);
      expect(parts.some((part) => part.red), `${version} John 15:${verseNumber} should contain Jesus’ words`).toBe(true);
    }
  });

  it('excludes BSB section headings appended after John 15:8 and 15:17', () => {
    const verse8 = redLetterVerse(bsbJohn, 15, 8, typedBsbJohnCorpus['15']['8'].text);
    expect(verse8.some((part) => !part.red && part.text.includes('No Greater Love'))).toBe(true);
    const verse17 = redLetterVerse(bsbJohn, 15, 17, typedBsbJohnCorpus['15']['17'].text);
    expect(verse17.some((part) => !part.red && part.text.includes('The Hatred of the World'))).toBe(true);
  });
});

const john16ExpandedReviewedVerses = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 31, 32, 33] as const;

describe('John chapter 16 red-letter annotations across all five translations', () => {
  const versions = [
    { version: 'KJV', corpus: john },
    { version: 'WEB', corpus: webJohn },
    { version: 'ASV', corpus: asvJohn },
    { version: 'BSB', corpus: bsbJohn },
    { version: 'YLT', corpus: yltJohn },
  ] as const;

  it.each(versions)('$version preserves source text and has reviewed John 16 Jesus-speech spans', ({ version, corpus }) => {
    const typedCorpus = corpus as unknown as ChapterCorpus;
    for (const verseNumber of john16ExpandedReviewedVerses) {
      const verse = typedCorpus['16'][String(verseNumber)];
      expect(verse, `${version} John 16:${verseNumber} annotation should exist`).toBeDefined();
      const parts = redLetterVerse(typedCorpus, 16, verseNumber, verse.text);
      expect(parts.map((part) => part.text).join('')).toBe(verse.text);
      expect(parts.some((part) => part.red), `${version} John 16:${verseNumber} should contain Jesus’ words`).toBe(true);
    }
  });

  it('keeps BSB narration headings and the attribution in verse 31 black', () => {
    for (const [verseNumber, heading] of [[4, 'The Promise of the Holy Spirit'], [16, 'Grief Will Turn to Joy'], [22, 'Ask in My Name']] as const) {
      const verse = typedBsbJohnCorpus['16'][String(verseNumber)];
      const parts = redLetterVerse(bsbJohn, 16, verseNumber, verse.text);
      expect(parts.some((part) => !part.red && part.text.includes(heading))).toBe(true);
    }
    const verse31 = typedBsbJohnCorpus['16']['31'];
    const parts31 = redLetterVerse(bsbJohn, 16, 31, verse31.text);
    expect(parts31.filter((part) => part.red).map((part) => part.text)).toEqual(['“Do you finally believe?”']);
    expect(parts31.some((part) => !part.red && part.text.includes('Jesus replied'))).toBe(true);
  });

  it('does not mark the disciples’ dialogue as Jesus’ speech', () => {
    for (const verseNumber of [17, 18, 29, 30]) {
      expect(typedJohnCorpus['16'][String(verseNumber)]).toBeUndefined();
    }
  });
});

const john17ExpandedReviewedVerses = Array.from({ length: 26 }, (_, index) => index + 1);

describe('John chapter 17 red-letter annotations across all five translations', () => {
  const versions = [
    { version: 'KJV', corpus: john },
    { version: 'WEB', corpus: webJohn },
    { version: 'ASV', corpus: asvJohn },
    { version: 'BSB', corpus: bsbJohn },
    { version: 'YLT', corpus: yltJohn },
  ] as const;

  it.each(versions)('$version preserves source text and marks Jesus’ prayer in John 17 red', ({ version, corpus }) => {
    const typedCorpus = corpus as unknown as ChapterCorpus;
    for (const verseNumber of john17ExpandedReviewedVerses) {
      const verse = typedCorpus['17'][String(verseNumber)];
      expect(verse, `${version} John 17:${verseNumber} annotation should exist`).toBeDefined();
      const parts = redLetterVerse(typedCorpus, 17, verseNumber, verse.text);
      expect(parts.map((part) => part.text).join('')).toBe(verse.text);
      expect(parts.some((part) => part.red), `${version} John 17:${verseNumber} should contain Jesus’ prayer`).toBe(true);
    }
  });

  it('excludes the BSB section headings appended after John 17:5 and 17:19', () => {
    const verse5 = redLetterVerse(bsbJohn, 17, 5, typedBsbJohnCorpus['17']['5'].text);
    expect(verse5.some((part) => !part.red && part.text.includes('Prayer for the Disciples'))).toBe(true);
    const verse19 = redLetterVerse(bsbJohn, 17, 19, typedBsbJohnCorpus['17']['19'].text);
    expect(verse19.some((part) => !part.red && part.text.includes('Prayer for All Believers'))).toBe(true);
  });
});

const john18ExpandedReviewedVerses = [4, 5, 6, 7, 8, 9, 11, 20, 21, 23, 34, 36, 37] as const;

describe('John chapter 18 red-letter annotations across all five translations', () => {
  const versions = [
    { version: 'KJV', corpus: john },
    { version: 'WEB', corpus: webJohn },
    { version: 'ASV', corpus: asvJohn },
    { version: 'BSB', corpus: bsbJohn },
    { version: 'YLT', corpus: yltJohn },
  ] as const;

  it.each(versions)('$version preserves source text and has reviewed John 18 Jesus-speech spans', ({ version, corpus }) => {
    const typedCorpus = corpus as unknown as ChapterCorpus;
    for (const verseNumber of john18ExpandedReviewedVerses) {
      const verse = typedCorpus['18'][String(verseNumber)];
      expect(verse, `${version} John 18:${verseNumber} annotation should exist`).toBeDefined();
      const parts = redLetterVerse(typedCorpus, 18, verseNumber, verse.text);
      expect(parts.map((part) => part.text).join('')).toBe(verse.text);
      expect(parts.some((part) => part.red), `${version} John 18:${verseNumber} should contain Jesus’ words`).toBe(true);
    }
  });

  it('keeps BSB attributions and other speakers black in mixed-speaker passages', () => {
    const expected: Record<number, string[]> = {
      8: ['“I told you that I am He,”', '“So if you are looking for Me, let these men go.”'],
      11: ['“Put your sword back in its sheath!”', '“Shall I not drink the cup the Father has given Me?”'],
      20: ['“I have spoken openly to the world,”', '“I always taught in the synagogues and at the temple, where all the Jews come together. I said nothing in secret.'],
      34: ['“ Are you saying this on your own,”', '“or did others tell you about Me?”'],
      37: ['“You say that I am a king,”', '“For this reason I was born and have come into the world, to testify to the truth. Everyone who belongs to the truth listens to My voice.”'],
    };
    for (const [verseNumber, spokenSegments] of Object.entries(expected)) {
      const verse = typedBsbJohnCorpus['18'][verseNumber];
      const parts = redLetterVerse(bsbJohn, 18, Number(verseNumber), verse.text);
      expect(parts.filter((part) => part.red).map((part) => part.text)).toEqual(spokenSegments);
    }

    const verse37 = typedBsbJohnCorpus['18']['37'];
    const parts37 = redLetterVerse(bsbJohn, 18, 37, verse37.text);
    expect(parts37.some((part) => !part.red && part.text.includes('Pilate said'))).toBe(true);
    expect(parts37.some((part) => !part.red && part.text.includes('Jesus answered'))).toBe(true);
  });

  it('marks Jesus’ quoted words in the narration but excludes the crowd and Pilate', () => {
    const verse6 = redLetterVerse(bsbJohn, 18, 6, typedBsbJohnCorpus['18']['6'].text);
    expect(verse6.filter((part) => part.red).map((part) => part.text)).toEqual(['“I am He,”']);
    const verse9 = redLetterVerse(bsbJohn, 18, 9, typedBsbJohnCorpus['18']['9'].text);
    expect(verse9.filter((part) => part.red).map((part) => part.text)).toEqual(['“I have not lost one of those You have given Me.”']);
    expect(typedJohnCorpus['18']['10']).toBeUndefined();
    expect(typedJohnCorpus['18']['22']).toBeUndefined();
    expect(typedJohnCorpus['18']['33']).toBeUndefined();
    expect(typedJohnCorpus['18']['35']).toBeUndefined();
  });
});

const john19ExpandedReviewedVerses = [11, 26, 27, 28, 30] as const;

describe('John chapter 19 red-letter annotations across all five translations', () => {
  const versions = [
    { version: 'KJV', corpus: john },
    { version: 'WEB', corpus: webJohn },
    { version: 'ASV', corpus: asvJohn },
    { version: 'BSB', corpus: bsbJohn },
    { version: 'YLT', corpus: yltJohn },
  ] as const;

  it.each(versions)('$version preserves source text and marks Jesus’ John 19 words red', ({ version, corpus }) => {
    const typedCorpus = corpus as unknown as ChapterCorpus;
    for (const verseNumber of john19ExpandedReviewedVerses) {
      const verse = typedCorpus['19'][String(verseNumber)];
      expect(verse, `${version} John 19:${verseNumber} annotation should exist`).toBeDefined();
      const parts = redLetterVerse(typedCorpus, 19, verseNumber, verse.text);
      expect(parts.map((part) => part.text).join('')).toBe(verse.text);
      expect(parts.some((part) => part.red), `${version} John 19:${verseNumber} should contain Jesus’ words`).toBe(true);
    }
  });

  it('keeps Pilate’s speech and the narration around Jesus’ final words black', () => {
    for (const verseNumber of [10, 14, 15, 35]) {
      expect(typedJohnCorpus['19'][String(verseNumber)]).toBeUndefined();
    }
    const verse27 = typedBsbJohnCorpus['19']['27'];
    const parts27 = redLetterVerse(bsbJohn, 19, 27, verse27.text);
    expect(parts27.filter((part) => part.red).map((part) => part.text)).toEqual(['Here is your mother.”']);
    expect(parts27.some((part) => !part.red && part.text.includes('So from that hour'))).toBe(true);
  });

  it('marks the BSB dialogue and final sayings exactly', () => {
    const expected: Record<number, string> = {
      11: 'You would have no authority over Me if it were not given to you from above. Therefore the one who handed Me over to you is guilty of greater sin.”',
      26: 'Woman, here is your son.”',
      28: 'I am thirsty.”',
      30: '“It is finished.”',
    };
    for (const [verseNumber, spokenText] of Object.entries(expected)) {
      const verse = typedBsbJohnCorpus['19'][verseNumber];
      const parts = redLetterVerse(bsbJohn, 19, Number(verseNumber), verse.text);
      expect(parts.filter((part) => part.red).map((part) => part.text).join('')).toBe(spokenText);
    }
  });
});

const john20ExpandedReviewedVerses = [15, 16, 17, 19, 21, 22, 23, 26, 27, 29] as const;

describe('John chapter 20 red-letter annotations across all five translations', () => {
  const versions = [
    { version: 'KJV', corpus: john },
    { version: 'WEB', corpus: webJohn },
    { version: 'ASV', corpus: asvJohn },
    { version: 'BSB', corpus: bsbJohn },
    { version: 'YLT', corpus: yltJohn },
  ] as const;

  it.each(versions)('$version preserves source text and marks Jesus’ resurrection words red', ({ version, corpus }) => {
    const typedCorpus = corpus as unknown as ChapterCorpus;
    for (const verseNumber of john20ExpandedReviewedVerses) {
      const verse = typedCorpus['20'][String(verseNumber)];
      expect(verse, `${version} John 20:${verseNumber} annotation should exist`).toBeDefined();
      const parts = redLetterVerse(typedCorpus, 20, verseNumber, verse.text);
      expect(parts.map((part) => part.text).join('')).toBe(verse.text);
      expect(parts.some((part) => part.red), `${version} John 20:${verseNumber} should contain Jesus’ words`).toBe(true);
    }
  });

  it('splits BSB speech around attributions and excludes the section heading', () => {
    const verse15 = redLetterVerse(bsbJohn, 20, 15, typedBsbJohnCorpus['20']['15'].text);
    expect(verse15.filter((part) => part.red).map((part) => part.text)).toEqual([
      '“Woman, why are you weeping?”',
      '“Whom are you seeking?”',
    ]);
    expect(verse15.some((part) => !part.red && part.text.includes('Jesus asked'))).toBe(true);

    const verse19 = redLetterVerse(bsbJohn, 20, 19, typedBsbJohnCorpus['20']['19'].text);
    expect(verse19.filter((part) => part.red).map((part) => part.text)).toEqual(['“Peace be with you!”']);
    expect(verse19.some((part) => !part.red && part.text.includes('He said to them'))).toBe(true);

    const verse23 = redLetterVerse(bsbJohn, 20, 23, typedBsbJohnCorpus['20']['23'].text);
    expect(verse23.some((part) => !part.red && part.text.includes('Jesus Appears to Thomas'))).toBe(true);
    const verse29 = redLetterVerse(bsbJohn, 20, 29, typedBsbJohnCorpus['20']['29'].text);
    expect(verse29.some((part) => !part.red && part.text.includes('The Purpose of John’s Book'))).toBe(true);
  });

  it('does not mark Mary’s or Thomas’ replies as Jesus’ words', () => {
    expect(typedJohnCorpus['20']['18']).toBeUndefined();
    expect(typedJohnCorpus['20']['24']).toBeUndefined();
    expect(typedJohnCorpus['20']['25']).toBeUndefined();
    const verse17 = redLetterVerse(bsbJohn, 20, 17, typedBsbJohnCorpus['20']['17'].text);
    expect(verse17.filter((part) => part.red).map((part) => part.text)).toEqual([
      '“ Do not cling to Me,”',
      '“for I have not yet ascended to the Father. But go and tell My brothers, ‘I am ascending to My Father and your Father, to My God and your God.’”',
    ]);
  });
});


const john11And13ExactSpeechCases = [
  { version: 'KJV', corpus: john, chapter: 11, verse: 7, expected: 'Let us go into Judaea again.' },
  { version: 'WEB', corpus: webJohn, chapter: 11, verse: 7, expected: '“Let’s go into Judea again.”' },
  { version: 'ASV', corpus: asvJohn, chapter: 11, verse: 7, expected: 'Let us go into Judæa again.' },
  { version: 'BSB', corpus: bsbJohn, chapter: 11, verse: 7, expected: '“Let us go back to Judea.”' },
  { version: 'YLT', corpus: yltJohn, chapter: 11, verse: 7, expected: "'We may go to Judea again;'" },
  { version: 'KJV', corpus: john, chapter: 13, verse: 11, expected: 'Ye are not all clean.' },
  { version: 'WEB', corpus: webJohn, chapter: 13, verse: 11, expected: '“You are not all clean.”' },
  { version: 'ASV', corpus: asvJohn, chapter: 13, verse: 11, expected: 'Ye are not all clean.' },
  { version: 'BSB', corpus: bsbJohn, chapter: 13, verse: 11, expected: '“Not all of you are clean.”' },
  { version: 'YLT', corpus: yltJohn, chapter: 13, verse: 11, expected: "'Ye are not all clean.'" },
] as const;

describe('newly completed John 11 and 13 speech annotations', () => {
  it.each(john11And13ExactSpeechCases)('$version John $chapter:$verse highlights the complete spoken words', (item) => {
    const corpus = item.corpus as unknown as ChapterCorpus;
    const verse = corpus[String(item.chapter)][String(item.verse)];
    const parts = redLetterVerse(corpus, item.chapter, item.verse, verse.text);
    expect(parts.filter((part) => part.red).map((part) => part.text).join('')).toBe(item.expected);
    expect(parts.map((part) => part.text).join('')).toBe(verse.text);
  });
});

const john21ExpandedReviewedVerses = [5, 6, 10, 12, 15, 16, 17, 18, 19, 22] as const;

describe('John chapter 21 red-letter annotations across all five translations', () => {
  const versions = [
    { version: 'KJV', corpus: john },
    { version: 'WEB', corpus: webJohn },
    { version: 'ASV', corpus: asvJohn },
    { version: 'BSB', corpus: bsbJohn },
    { version: 'YLT', corpus: yltJohn },
  ] as const;

  it.each(versions)('$version preserves source text and marks Jesus’ John 21 words red', ({ version, corpus }) => {
    const typedCorpus = corpus as unknown as ChapterCorpus;
    for (const verseNumber of john21ExpandedReviewedVerses) {
      const verse = typedCorpus['21'][String(verseNumber)];
      expect(verse, `${version} John 21:${verseNumber} annotation should exist`).toBeDefined();
      const parts = redLetterVerse(typedCorpus, 21, verseNumber, verse.text);
      expect(parts.map((part) => part.text).join('')).toBe(verse.text);
      expect(parts.some((part) => part.red), `${version} John 21:${verseNumber} should contain Jesus’ words`).toBe(true);
    }
  });

  it('keeps Peter’s replies black and isolates Jesus’ three questions and commands', () => {
    const verse15 = redLetterVerse(bsbJohn, 21, 15, typedBsbJohnCorpus['21']['15'].text);
    expect(verse15.filter((part) => part.red).map((part) => part.text)).toEqual([
      '“Simon son of John, do you love Me more than these?”',
      '“Feed My lambs.”',
    ]);
    expect(verse15.some((part) => !part.red && part.text.includes('Yes, Lord'))).toBe(true);

    const verse16 = redLetterVerse(bsbJohn, 21, 16, typedBsbJohnCorpus['21']['16'].text);
    expect(verse16.filter((part) => part.red).map((part) => part.text)).toEqual([
      '“Simon son of John, do you love Me?”',
      '“Shepherd My sheep.”',
    ]);
    expect(verse16.some((part) => !part.red && part.text.includes('Yes, Lord'))).toBe(true);

    const verse17 = redLetterVerse(bsbJohn, 21, 17, typedBsbJohnCorpus['21']['17'].text);
    expect(verse17.filter((part) => part.red).map((part) => part.text)).toEqual([
      '“Simon son of John, do you love Me?”',
      '“Do you love Me?”',
      '“Feed My sheep.',
    ]);
    expect(verse17.some((part) => !part.red && part.text.includes('Lord, You know all things'))).toBe(true);
  });

  it('keeps the narrator’s explanation after Jesus’ “Follow Me” black', () => {
    const verse19 = typedBsbJohnCorpus['21']['19'];
    const parts = redLetterVerse(bsbJohn, 21, 19, verse19.text);
    expect(parts.filter((part) => part.red).map((part) => part.text)).toEqual(['“Follow Me.”']);
    expect(parts.some((part) => !part.red && part.text.includes('Jesus and the Beloved Disciple'))).toBe(true);
    expect(typedJohnCorpus['21']['20']).toBeUndefined();
    expect(typedJohnCorpus['21']['21']).toBeUndefined();
  });
});


describe('ASV John 1:38 source-text integrity', () => {
  it('preserves the opening “And” while highlighting only Jesus’ question', () => {
    const verse = typedAsvJohnCorpus['1']['38'];
    expect(verse.text).toBe('And Jesus turned, and beheld them following, and saith unto them, What seek ye? And they said unto him, Rabbi (which is to say, being interpreted, Teacher), where abidest thou?');
    const parts = redLetterVerse(asvJohn, 1, 38, verse.text);
    expect(parts.map((part) => part.text).join('')).toBe(verse.text);
    expect(parts.filter((part) => part.red).map((part) => part.text)).toEqual(['What seek ye?']);
    expect(parts[0]).toEqual({ text: 'And Jesus turned, and beheld them following, and saith unto them, ', red: false });
  });
});

describe('KJV John 3–7 complete spoken-word spans', () => {
  it('does not omit words between continuous parts of Jesus’ speech', () => {
    const expected: Record<string, string> = {
      '3:5': 'Verily, verily, I say unto thee, Except a man be born of water and of the Spirit, he cannot enter into the kingdom of God.',
      '4:35': 'Say not ye, There are yet four months, and then cometh harvest? behold, I say unto you, Lift up your eyes, and look on the fields; for they are white already to harvest.',
      '4:26': 'I that speak unto thee am he.',
      '6:62': 'What and if ye shall see the Son of man ascend up where he was before?',
      '5:21': 'For as the Father raiseth up the dead, and quickeneth them; even so the Son quickeneth whom he will.',
      '6:63': 'It is the spirit that quickeneth; the flesh profiteth nothing: the words that I speak unto you, they are spirit, and they are life.',
      '7:17': 'If any man will do his will, he shall know of the doctrine, whether it be of God, or whether I speak of myself.',
      '7:33': 'Yet a little while am I with you, and then I go unto him that sent me.',
      '3:12': 'If I have told you earthly things, and ye believe not, how shall ye believe, if I tell you of heavenly things?',
      '3:13': 'And no man hath ascended up to heaven, but he that came down from heaven, even the Son of man which is in heaven.',
      '4:24': 'God is a Spirit: and they that worship him must worship him in spirit and in truth.',
      '5:23': 'That all men should honour the Son, even as they honour the Father. He that honoureth not the Son honoureth not the Father which hath sent him.',
      '5:36': 'But I have greater witness than that of John: for the works which the Father hath given me to finish, the same works that I do, bear witness of me, that the Father hath sent me.',
      '5:44': 'How can ye believe, which receive honour one of another, and seek not the honour that cometh from God only?',
      '5:45': 'Do not think that I will accuse you to the Father: there is one that accuseth you, even Moses, in whom ye trust.',
      '7:19': 'Did not Moses give you the law, and yet none of you keepeth the law? Why go ye about to kill me?',
      '7:34': 'Ye shall seek me, and shall not find me: and where I am, thither ye cannot come.',
    };
    const corpus = john as unknown as ChapterCorpus;
    for (const [reference, spokenText] of Object.entries(expected)) {
      const [chapter, verseNumber] = reference.split(':').map(Number);
      const verse = corpus[String(chapter)][String(verseNumber)];
      const parts = redLetterVerse(corpus, chapter, verseNumber, verse.text);
      expect(parts.filter((part) => part.red).map((part) => part.text).join(''), reference).toBe(spokenText);
      expect(parts.map((part) => part.text).join(''), reference).toBe(verse.text);
    }
  });
});

describe('John red-letter closing punctuation', () => {
  it('keeps spoken sentence punctuation and closing quotation marks in the red span', () => {
    const cases = [
      { corpus: john, chapter: 18, verse: 9, expected: 'Of them which thou gavest me have I lost none.' },
      { corpus: webJohn, chapter: 18, verse: 9, expected: '“Of those whom you have given me, I have lost none.”' },
      { corpus: asvJohn, chapter: 18, verse: 9, expected: 'Of those whom thou hast given me I lost not one.' },
      { corpus: bsbJohn, chapter: 4, verse: 17, expected: '“You are correct to say that you have no husband.' },
      { corpus: bsbJohn, chapter: 8, verse: 58, expected: '“before Abraham was born, I am! ”' },
      { corpus: bsbJohn, chapter: 18, verse: 9, expected: '“I have not lost one of those You have given Me.”' },
      { corpus: bsbJohn, chapter: 21, verse: 17, expected: '“Feed My sheep.' },
      { corpus: yltJohn, chapter: 18, verse: 9, expected: "'Those whom Thou hast given to me, I did not lose of them even one.'" },
      { corpus: yltJohn, chapter: 21, verse: 17, expected: "'Feed my sheep;" },
    ] as const;

    for (const item of cases) {
      const corpus = item.corpus as unknown as ChapterCorpus;
      const verse = corpus[String(item.chapter)][String(item.verse)];
      const parts = redLetterVerse(corpus, item.chapter, item.verse, verse.text);
      const redParts = parts.filter((part) => part.red);
      expect(redParts[redParts.length - 1].text, `${item.chapter}:${item.verse}`).toBe(item.expected);
      expect(parts.map((part) => part.text).join('')).toBe(verse.text);
    }
  });
});

describe('John red-letter opening quotation marks', () => {
  it('includes opening quotation marks with the spoken text', () => {
    const cases = [
      { corpus: webJohn, chapter: 10, verse: 1, quote: '“' },
      ...[ [8, 26], [8, 49], [8, 58], [9, 37], [9, 41], [10, 1], [10, 25], [11, 23], [11, 34], [11, 39] ].map(([chapter, verse]) => ({ corpus: bsbJohn, chapter, verse, quote: '“' })),
      ...[ [8, 15], [8, 37], [8, 44], [8, 45], [9, 7], [10, 1], [10, 10], [10, 11], [10, 14], [10, 17], [11, 34] ].map(([chapter, verse]) => ({ corpus: yltJohn, chapter, verse, quote: "'" })),
    ] as const;

    for (const item of cases) {
      const corpus = item.corpus as unknown as ChapterCorpus;
      const verse = corpus[String(item.chapter)][String(item.verse)];
      const parts = redLetterVerse(corpus, item.chapter, item.verse, verse.text);
      expect(parts[0].red, `${item.chapter}:${item.verse} opening quote`).toBe(true);
      expect(parts[0].text.startsWith(item.quote), `${item.chapter}:${item.verse} quote mark`).toBe(true);
      expect(parts.map((part) => part.text).join('')).toBe(verse.text);
    }
  });
});
