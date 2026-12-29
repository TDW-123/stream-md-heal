import type { MarkdownHealer } from './types.js';

export const taskListHealer: MarkdownHealer = {
  name: 'task-list',
  description: 'Completes a partial task checkbox on the last line.',
  heal(markdown) {
    const last = markdown.slice(markdown.lastIndexOf('\n') + 1);
    if (!/^ {0,3}- \[[ xX]?$/.test(last)) return markdown;
    return markdown + (last.endsWith('[') ? ' ]' : ']');
  },
};
