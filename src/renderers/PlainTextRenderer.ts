import { BaseRenderer } from "./BaseRenderer";

export class PlainTextRenderer extends BaseRenderer {
  renderHeader(level: number, text: string): string {
    // У простому тексті заголовок — це просто рядок із порожнім рядком після нього
    return `${text}\n\n`;
  }

  renderParagraph(text: string): string {
    return `${text}\n\n`;
  }

  renderList(items: string[]): string {
    if (!items || items.length === 0) return "\n";
    const body = items.map(i => `- ${i}`).join("\n");
    return `${body}\n\n`;
  }
}
