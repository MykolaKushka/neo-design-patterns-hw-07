import { BaseRenderer } from "./BaseRenderer";

export class MarkdownRenderer extends BaseRenderer {
  renderHeader(level: number, text: string): string {
    const lvl = Math.min(Math.max(level, 1), 6);
    return `${"#".repeat(lvl)} ${text}\n\n`;
  }

  renderParagraph(text: string): string {
    // У Markdown параграф — це просто текст + порожній рядок після нього
    return `${text}\n\n`;
  }

  renderList(items: string[]): string {
    if (!items || items.length === 0) return "\n";
    const body = items.map(i => `- ${i}`).join("\n");
    return `${body}\n\n`;
  }
}
