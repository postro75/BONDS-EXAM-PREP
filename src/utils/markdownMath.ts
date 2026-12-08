import katex from 'katex';
import { marked } from 'marked';

/**
 * Zamienia Markdown z wzorami LaTeX ($…$ i $$…$$) na HTML.
 * Wzory są wyjmowane przed parsowaniem Markdown (żeby `_`, `*`, `\\` nie zostały
 * zinterpretowane jako formatowanie), renderowane KaTeX-em i wstawiane z powrotem.
 * Treść pochodzi wyłącznie z plików w repozytorium (nie od użytkownika).
 */
export function renderMarkdownWithMath(source: string): string {
  const rendered: string[] = [];
  const stash = (tex: string, display: boolean) => {
    const html = katex.renderToString(tex.trim(), {
      displayMode: display,
      output: 'html',
      throwOnError: false,
      strict: false,
      trust: false,
    });
    rendered.push(html);
    return `@@MATH${rendered.length - 1}@@`;
  };

  let text = source.replace(/\$\$([\s\S]+?)\$\$/g, (_, tex: string) => `\n\n${stash(tex, true)}\n\n`);
  text = text.replace(/(^|[^\\$])\$([^$\n]+?)\$/g, (_, pre: string, tex: string) => pre + stash(tex, false));

  const html = marked.parse(text, { async: false, gfm: true }) as string;

  return html
    .replace(/<p>\s*@@MATH(\d+)@@\s*<\/p>/g, (_, i: string) => rendered[Number(i)])
    .replace(/@@MATH(\d+)@@/g, (_, i: string) => rendered[Number(i)])
    .replace(/<table>/g, '<div class="knf-table-wrap"><table>')
    .replace(/<\/table>/g, '</table></div>');
}

export interface ExamPart {
  key: 'tresc' | 'rozwiazanie' | 'instrukcja';
  title: string;
  html: string;
}

export interface ExamTask {
  id: string;
  title: string;
  parts: ExamPart[];
}

const PART_KEYS: ExamPart['key'][] = ['tresc', 'rozwiazanie', 'instrukcja'];

/** Dzieli plik na zadania (nagłówki `# `) i części A/B/C (nagłówki `## `). */
export function parseExamFile(source: string): ExamTask[] {
  return source
    .split(/^# /m)
    .filter((chunk) => chunk.trim().length > 0)
    .map((chunk, taskIdx) => {
      const [titleLine, ...rest] = chunk.split('\n');
      const parts = rest
        .join('\n')
        .split(/^## /m)
        .filter((p) => p.trim().length > 0)
        .map((p, partIdx) => {
          const [heading, ...body] = p.split('\n');
          return {
            key: PART_KEYS[partIdx] ?? 'instrukcja',
            title: heading.replace(/^[A-C]\.\s*/, '').trim(),
            html: renderMarkdownWithMath(body.join('\n')),
          };
        });
      return { id: `zadanie-${taskIdx + 1}`, title: titleLine.trim(), parts };
    });
}
