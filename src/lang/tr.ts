// Turkish number words use the same tens-before-units order as the generic reader.
// Keys follow the normalizer's accent folding (kırk → kirk, üç → uc).
import { language as defineLanguage } from '../core.js';

const tr = defineLanguage({
  code: 'tr',
  name: 'Turkish',
  version: '1.0.0',
  numbers: {
    units: ['sifir', 'bir', 'iki', 'uc', 'dort', 'bes', 'alti', 'yedi', 'sekiz', 'dokuz'],
    tens: ['', 'on', 'yirmi', 'otuz', 'kirk', 'elli', 'altmis', 'yetmis', 'seksen', 'doksan'],
    ordinals: ['', 'birinci', 'ikinci', 'ucuncu', 'dorduncu', 'besinci', 'altinci', 'yedinci', 'sekizinci', 'dokuzuncu', 'onuncu'],
  },
  articles: ['bir'],
  stopwords: ['ve', 'veya', 'ile', 'icin', 'gibi'],
  // Final devoicing in loanwords, e.g. kitab / kitap.
  phonetic: [[/b$/g, 'p'], [/d$/g, 't']],
});

export default tr;
export { tr };
