import type { MarkdownHealer } from './types.js';

export const codeFenceHealer: MarkdownHealer = {
  name: 'code-fence',
  description: 'Closes unclosed triple-backtick or tilde fenced code blocks.',
  heal(markdown) {
    let fenceChar = '';
    let fenceLen = 0;
    for (const rawLine of markdown.split('\n')) {
      const match = /^ {0,3}(`{3,}|~{3,})/.exec(rawLine);
      if (!match?.[1]) continue;
      const marker = match[1];
      if (!fenceChar) {
        fenceChar = marker[0] ?? '';
        fenceLen = marker.length;
      } else if (marker[0] === fenceChar && marker.length >= fenceLen && rawLine.trim().length === marker.length) {
        fenceChar = '';
        fenceLen = 0;
      }
    }
    if (!fenceChar) return markdown;
    const suffix = markdown.endsWith('\n') ? '' : '\n';
    return `${markdown}${suffix}${fenceChar.repeat(fenceLen)}`;
  },
};
