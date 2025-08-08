import { BaseRenderer } from "./BaseRenderer";

export class HTMLRenderer extends BaseRenderer {
  renderHeader(level: number, text: string): string {
    const lvl = Math.min(Math.max(level, 1), 6);
    return `<h${lvl}>${this.escape(text)}</h${lvl}>\n\n`;
    }
  
  renderParagraph(text: string): string {
    return `<p>${this.escape(text)}</p>\n\n`;
  }

  renderList(items: string[]): string {
    if (!items || items.length === 0) return "\n";
    const body = items
      .map(i => `  <li>${this.escape(i)}</li>`)
      .join("\n");
    return `<ul>\n${body}\n</ul>\n\n`;
  }

  wrapDocument(content: string): string {
    return `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Document</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      max-width: 800px;
      margin: 0 auto;
      padding: 20px;
      line-height: 1.6;
    }
    h2 {
      color: #2c3e50;
      margin-top: 2em;
    }
    ul {
      list-style-type: disc;
      padding-left: 2em;
    }
  </style>
</head>
<body>
${content.trimEnd()}
</body>
</html>`;
  }
}
