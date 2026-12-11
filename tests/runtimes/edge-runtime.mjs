import { readFile } from 'node:fs/promises';
import { EdgeVM } from '@edge-runtime/vm';

const bundle = await readFile(new URL('../../dist/browser/fuzzy-toolkit.iife.min.js', import.meta.url), 'utf8');
const vm = new EdgeVM({ initialCode: bundle });

const result = vm.evaluate(`JSON.stringify({
  runtime: EdgeRuntime,
  similarity: fuzzyToolkit.similarity('Molière', 'moliere'),
  verdict: fuzzyToolkit.check('bohemian rapsody', 'Bohemian Rhapsody').verdict,
  closest: fuzzyToolkit.closest('pyhton', ['python', 'java'])?.item,
  dedupe: fuzzyToolkit.dedupe(['Beyoncé', 'beyonce', 'Adele'])
})`);

const actual = JSON.parse(result);
const expected = {
  runtime: 'edge-runtime',
  similarity: 100,
  verdict: 'correct',
  closest: 'python',
  dedupe: ['Beyoncé', 'Adele'],
};

if (JSON.stringify(actual) !== JSON.stringify(expected)) {
  throw new Error(`Edge Runtime smoke test failed: got ${JSON.stringify(actual)}`);
}

console.log('Vercel Edge Runtime: all passed');
