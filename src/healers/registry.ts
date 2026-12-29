import { codeFenceHealer } from './code-fence.js';
import { emphasisHealer } from './emphasis.js';
import { inlineCodeHealer } from './inline-code.js';
import { linksImagesHealer } from './links-images.js';
import { mathBlockHealer } from './math-block.js';
import { tablesHealer } from './tables.js';
import { taskListHealer } from './task-list.js';
import type { MarkdownHealer } from './types.js';

export function createDefaultHealers(): MarkdownHealer[] {
  return [
    codeFenceHealer,
    // Complete a bare checkbox before it becomes an empty link label.
    taskListHealer,
    linksImagesHealer,
    tablesHealer,
    emphasisHealer,
    inlineCodeHealer,
    mathBlockHealer,
  ];
}

export {
  codeFenceHealer, emphasisHealer, inlineCodeHealer, linksImagesHealer, mathBlockHealer, tablesHealer, taskListHealer,
};
export type { MarkdownHealer } from './types.js';
