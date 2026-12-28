export interface MarkdownHealer {
  readonly name: string;
  readonly description: string;
  heal(markdown: string): string;
}
