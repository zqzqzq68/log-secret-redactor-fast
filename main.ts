// Fastest log secret redactor.
//
// The three patterns name only ASCII characters, and JavaScript's \b and
// \d (without the u flag) treat every non-ASCII character as a non-word
// character. So reading the file as latin1 -- one character per byte --
// and writing it back as latin1 preserves every byte exactly, including
// multi-byte UTF-8 sequences and CR LF line ends, while skipping the
// UTF-8 decode/encode work entirely. The replacements run in the brief's
// exact order, each pass seeing what the previous pass wrote.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const name = readdirSync(inDir)[0];
const text = readFileSync(inDir + '/' + name, 'latin1');

const redacted = text
  .replace(/(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, '[KEY]')
  .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[EMAIL]')
  .replace(/\b(?:\d{4}[- ]?){3}\d{4}\b/g, '[CARD]');

writeFileSync(outDir + '/' + name.slice(0, -3) + '.out', redacted, 'latin1');
