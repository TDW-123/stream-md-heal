import type { MarkdownHealer } from './types.js';

export const inlineCodeHealer: MarkdownHealer = {
  name: 'inline-code',
  description: 'Closes a trailing unclosed inline backtick span outside fenced code blocks.',
  heal(markdown) {
    const parts = markdown.split(/(```[\s\S]*?```)/g);
    const lastIdx = parts.length - 1;
    const tail = parts[lastIdx] ?? '';
    let count = 0;
    for (let i = 0; i < tail.length; i += 1) {
      if (tail[i] === '`' && tail[i - 1] !== '\\') count += 1;
    }
    if (count % 2 === 1) {
      parts[lastIdx] = `${tail}\``;
    }
    return parts.join('');
  },
};
