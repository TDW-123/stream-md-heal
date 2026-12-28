import type { MarkdownHealer } from './types.js';

export const mathBlockHealer: MarkdownHealer = {
  name: 'math-block',
  description: 'Closes unclosed LaTeX display math ($$) blocks.',
  heal(markdown) {
    const matches = markdown.match(/\$\$/g) ?? [];
    if (matches.length % 2 === 1) {
      return `${markdown}${markdown.endsWith('\n') ? '' : '\n'}$$`;
    }
    return markdown;
  },
};
