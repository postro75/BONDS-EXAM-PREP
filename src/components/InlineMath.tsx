import { Fragment } from 'react';
import { MathTex } from './MathTex';

/** Renderuje tekst, w którym fragmenty $…$ są wzorami KaTeX. */
export function InlineMath({ text, className = '' }: { text: string; className?: string }) {
  const parts = text.split(/(\$[^$]+\$)/g);
  return (
    <span className={className}>
      {parts.map((p, i) =>
        p.startsWith('$') && p.endsWith('$') && p.length > 2 ? (
          <MathTex key={i} tex={p.slice(1, -1)} />
        ) : (
          <Fragment key={i}>{p}</Fragment>
        ),
      )}
    </span>
  );
}
