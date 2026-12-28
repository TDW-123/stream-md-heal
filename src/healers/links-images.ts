import type { MarkdownHealer } from './types.js';

export const linksImagesHealer: MarkdownHealer = {
  name: 'links-images',
  description: 'Completes truncated inline links `[text](url` and unclosed `[label` syntax.',
  heal(markdown) {
    const incompleteHref = /(!?\[[^\]]*\]\([^)\n]*)$/;
    if (incompleteHref.test(markdown)) {
      return `${markdown})`;
    }
    const incompleteLabel = /(!?\[[^\]\n]*)$/;
    if (incompleteLabel.test(markdown)) {
      return `${markdown}]`;
    }
    return markdown;
  },
};
