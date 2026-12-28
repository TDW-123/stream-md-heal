import { codeFenceHealer } from './code-fence.js';
import { emphasisHealer } from './emphasis.js';
import { inlineCodeHealer } from './inline-code.js';
import { linksImagesHealer } from './links-images.js';
import { mathBlockHealer } from './math-block.js';
import { tablesHealer } from './tables.js';
import type { MarkdownHealer } from './types.js';

export function createDefaultHealers(): MarkdownHealer[] {
  return [
    codeFenceHealer,
    linksImagesHealer,
    tablesHealer,
    emphasisHealer,
    inlineCodeHealer,
    mathBlockHealer,
  ];
}

export {
  codeFenceHealer, emphasisHealer, inlineCodeHealer, linksImagesHealer, mathBlockHealer, tablesHealer,
};
export type { MarkdownHealer } from './types.js';
