import { Marked } from "marked";
import hljs from "highlight.js/lib/core";
import javascript from "highlight.js/lib/languages/javascript";
import typescript from "highlight.js/lib/languages/typescript";

// LESSON: Load only the two highlighting languages this example supports.
hljs.registerLanguage("javascript", javascript);
hljs.registerLanguage("typescript", typescript);

// LESSON: Markdown and code highlighting run wherever this renderer is imported.
export function renderGuide(markdown: string) {
  const marked = new Marked({
    renderer: {
      code({ text, lang }) {
        if (lang && hljs.getLanguage(lang)) {
          const highlighted = hljs.highlight(text, { language: lang }).value;
          return `<pre><code class="hljs language-${lang}">${highlighted}</code></pre>`;
        }
        return `<pre><code>${text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}</code></pre>`;
      },
    },
  });
  return marked.parse(markdown, { async: false });
}
