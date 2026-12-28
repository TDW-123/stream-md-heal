import type { MarkdownHealer } from './types.js';

export const tablesHealer: MarkdownHealer = {
  name: 'tables',
  description: 'Completes a truncated final Markdown table row missing its closing pipe or separator.',
  heal(markdown) {
    const lines = markdown.split('\n');
    const last = lines[lines.length - 1] ?? '';
    if (!last.trimStart().startsWith('|')) return markdown;
    if (!last.trimEnd().endsWith('|')) {
      lines[lines.length - 1] = `${last} |`;
    }
    const closed = lines[lines.length - 1] ?? '';
    const pipeCount = (closed.match(/\|/g) ?? []).length;
    const header = lines[lines.length - 2] ?? '';
    if (lines.length === 1 && pipeCount >= 2) {
      const cols = Math.max(1, pipeCount - 1);
      lines.push(`| ${Array.from({ length: cols }, () => '---').join(' | ')} |`);
    } else if (header.trim() === '' && lines.length >= 2 && pipeCount >= 2) {
      const cols = Math.max(1, pipeCount - 1);
      lines.push(`| ${Array.from({ length: cols }, () => '---').join(' | ')} |`);
    }
    return lines.join('\n');
  },
};
