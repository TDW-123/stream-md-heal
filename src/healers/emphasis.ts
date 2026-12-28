import type { MarkdownHealer } from './types.js';

function countUnescaped(text: string, token: string): number {
  let count = 0;
  let i = 0;
  while ((i = text.indexOf(token, i)) !== -1) {
    if (text[i - 1] !== '\\') count += 1;
    i += token.length;
  }
  return count;
}

export const emphasisHealer: MarkdownHealer = {
  name: 'emphasis',
  description: 'Closes unclosed bold (**), strikethrough (~~), and italic (*) spans.',
  heal(markdown) {
    const segments = markdown.split(/(```[\s\S]*?```|`[^`\n]*`)/g);
    const lastIdx = segments.length - 1;
    let tail = segments[lastIdx] ?? '';
    if (countUnescaped(tail, '**') % 2 === 1) tail += '**';
    if (countUnescaped(tail, '~~') % 2 === 1) tail += '~~';
    const strippedBold = tail.replace(/\*\*/g, '');
    if (countUnescaped(strippedBold, '*') % 2 === 1) tail += '*';
    segments[lastIdx] = tail;
    return segments.join('');
  },
};
