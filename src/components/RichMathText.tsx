import { Fragment } from 'react';
import { MathTex } from './MathTex';

interface MathRule {
  pattern: string;
  tex: string;
}

/**
 * Uporządkowane od najdłuższych dopasowań: zamienia wyrażenia tekstowe i zapisy
 * ze znakami _, ^, / na pełne, czytelnie złożone wzory matematyczne.
 */
const EXACT_RULES: readonly MathRule[] = [
  // Długie równania z wyjaśnień testu i materiałów
  {
    pattern: '(W₂/P₀)^(1/2) − 1 = (1177,86/1028,79)^(1/2) − 1 = 7,00% = s₂',
    tex: '\\left(\\dfrac{W_2}{P_0}\\right)^{\\frac{1}{2}} - 1 = \\left(\\dfrac{1177{,}86}{1028{,}79}\\right)^{\\frac{1}{2}} - 1 = 7{,}00\\% = s_2',
  },
  {
    pattern: 'P₀ = 90/1,06 + 90/1,07² + 1090/1,08³ = 1028,79',
    tex: 'P_0 = \\dfrac{90}{1{,}06} + \\dfrac{90}{1{,}07^2} + \\dfrac{1090}{1{,}08^3} = 1028{,}79',
  },
  {
    pattern: 'P₀ = 50/1,06 + 50/1,07² + 1050/1,08³ = 924,37',
    tex: 'P_0 = \\dfrac{50}{1{,}06} + \\dfrac{50}{1{,}07^2} + \\dfrac{1050}{1{,}08^3} = 924{,}37',
  },
  {
    pattern: '(1 + s_T)^T = (1 + s_t)^t · (1 + f(t,T))^(T−t)',
    tex: '(1 + s_T)^T = (1 + s_t)^t \\cdot (1 + f(t,T))^{T-t}',
  },
  {
    pattern: 'P₁/P₀ − 1 = 841,46/793,83 − 1 = 6,00% = s₁',
    tex: '\\dfrac{P_1}{P_0} - 1 = \\dfrac{841{,}46}{793{,}83} - 1 = 6{,}00\\% = s_1',
  },
  {
    pattern: 'P₁ = 90/1,080094 + 1090/1,090141² = 1000,52',
    tex: 'P_1 = \\dfrac{90}{1{,}080094} + \\dfrac{1090}{1{,}090141^2} = 1000{,}52',
  },
  {
    pattern: 'W₂ = 90·1,080094 + 90 + 990,66 = 1177,86',
    tex: 'W_2 = 90 \\cdot 1{,}080094 + 90 + 990{,}66 = 1177{,}86',
  },
  {
    pattern: '90 · (1 + f(1,2)) = 90 · 1,080094 = 97,21',
    tex: '90 \\cdot (1 + f(1,2)) = 90 \\cdot 1{,}080094 = 97{,}21',
  },
  {
    pattern: '(90 + 1000,52)/1028,79 − 1 = 6,00%',
    tex: '\\dfrac{90 + 1000{,}52}{1028{,}79} - 1 = 6{,}00\\%',
  },
  {
    pattern: 'f(1,3) = (1,08³/1,06)^(1/2) − 1 = 9,01%',
    tex: 'f(1,3) = \\left(\\dfrac{1{,}08^3}{1{,}06}\\right)^{\\frac{1}{2}} - 1 = 9{,}01\\%',
  },
  {
    pattern: 'f(2,3) = 1,08³/1,07² − 1 = 10,03%',
    tex: 'f(2,3) = \\dfrac{1{,}08^3}{1{,}07^2} - 1 = 10{,}03\\%',
  },
  {
    pattern: 'f(1,2) = 1,07²/1,06 − 1 = 8,01%',
    tex: 'f(1,2) = \\dfrac{1{,}07^2}{1{,}06} - 1 = 8{,}01\\%',
  },
  {
    pattern: 'f(1,2) = 1,06²/1,05 − 1 = 7,01%',
    tex: 'f(1,2) = \\dfrac{1{,}06^2}{1{,}05} - 1 = 7{,}01\\%',
  },
  {
    pattern: '(1+s₂)² = (1+s₁)(1+f(1,2))',
    tex: '(1 + s_2)^2 = (1 + s_1)(1 + f(1,2))',
  },
  {
    pattern: 'E(₁s₁) = f(1,2) = 8,01%',
    tex: 'E({}_1 s_1) = f(1,2) = 8{,}01\\%',
  },
  {
    pattern: 'E(₁s₂) = f(1,3) = 9,01%',
    tex: 'E({}_1 s_2) = f(1,3) = 9{,}01\\%',
  },
  {
    pattern: 'P₀ = 1000/1,07² = 873,44',
    tex: 'P_0 = \\dfrac{1000}{1{,}07^2} = 873{,}44',
  },
  {
    pattern: 'CY = 90/1028,79 = 8,75%',
    tex: 'CY = \\dfrac{90}{1028{,}79} = 8{,}75\\%',
  },
  {
    pattern: 'P₂ = 1090/1,10 = 990,66',
    tex: 'P_2 = \\dfrac{1090}{1{,}10} = 990{,}66',
  },
  {
    pattern: '1000/1,090141² = 841,46',
    tex: '\\dfrac{1000}{1{,}090141^2} = 841{,}46',
  },
  // Warianty odpowiedzi w pytaniu 30 oraz wzory w teorii
  {
    pattern: '(W_h / P₀)^(1/h) − 1',
    tex: '\\left(\\dfrac{W_h}{P_0}\\right)^{\\frac{1}{h}} - 1',
  },
  {
    pattern: '(W_h / P₀ − 1) / h',
    tex: '\\dfrac{\\frac{W_h}{P_0} - 1}{h}',
  },
  {
    pattern: '(W_h − P₀) / h',
    tex: '\\dfrac{W_h - P_0}{h}',
  },
  {
    pattern: 'W_h / P₀ − 1',
    tex: '\\dfrac{W_h}{P_0} - 1',
  },
  {
    pattern: 'TR₁ = P₁ / P₀ − 1',
    tex: 'TR_1 = \\dfrac{P_1}{P_0} - 1',
  },
  {
    pattern: 'E(ₜsₙ) = f(t, t+n)',
    tex: 'E({}_t s_n) = f(t, t+n)',
  },
  {
    pattern: 'E(₁s₁) = f(1,2)',
    tex: 'E({}_1 s_1) = f(1,2)',
  },
  {
    pattern: 'E(₁s₂) = f(1,3)',
    tex: 'E({}_1 s_2) = f(1,3)',
  },
  {
    pattern: 'CY = kupon/cena',
    tex: 'CY = \\dfrac{\\text{kupon}}{\\text{cena}}',
  },
  {
    pattern: '(2·7% − 6%)',
    tex: '(2 \\cdot 7\\% - 6\\%)',
  },
  {
    pattern: 's₁ < s₂ < s₃',
    tex: 's_1 < s_2 < s_3',
  },
  {
    pattern: 's₁ = s₂ = s₃',
    tex: 's_1 = s_2 = s_3',
  },
  {
    pattern: 's₁ > s₂ > s₃',
    tex: 's_1 > s_2 > s_3',
  },
  {
    pattern: 'TR_h = s_h',
    tex: 'TR_h = s_h',
  },
  {
    pattern: 'f(1,2) > s₂',
    tex: 'f(1,2) > s_2',
  },
  {
    pattern: 'f(2,3) > s₃',
    tex: 'f(2,3) > s_3',
  },
  {
    pattern: 's₁ < s₂',
    tex: 's_1 < s_2',
  },
  {
    pattern: 'C = c · N',
    tex: 'C = c \\cdot N',
  },
  {
    pattern: 'CF_T = C + N',
    tex: 'CF_T = C + N',
  },
  {
    pattern: 'CF_k = C',
    tex: 'CF_k = C',
  },
  {
    pattern: 'y = 7,89%',
    tex: 'y = 7{,}89\\%',
  },
  {
    pattern: 's₂ = 6%',
    tex: 's_2 = 6\\%',
  },
  {
    pattern: 'C = 0',
    tex: 'C = 0',
  },
  // Pojedyncze symbole matematyczne
  { pattern: 'E(₁s₁)', tex: 'E({}_1 s_1)' },
  { pattern: 'E(₁s₂)', tex: 'E({}_1 s_2)' },
  { pattern: 'E(ₜsₙ)', tex: 'E({}_t s_n)' },
  { pattern: 'f(t, t+1)', tex: 'f(t, t+1)' },
  { pattern: 'f(t, t+n)', tex: 'f(t, t+n)' },
  { pattern: 'f(t, T)', tex: 'f(t,T)' },
  { pattern: 'f(t,T)', tex: 'f(t,T)' },
  { pattern: 'f(t, k)', tex: 'f(t,k)' },
  { pattern: 'f(1,2)', tex: 'f(1,2)' },
  { pattern: 'f(2,3)', tex: 'f(2,3)' },
  { pattern: 'f(1,3)', tex: 'f(1,3)' },
  { pattern: 'TR_h', tex: 'TR_h' },
  { pattern: 'TR₁', tex: 'TR_1' },
  { pattern: 'TR₂', tex: 'TR_2' },
  { pattern: 'CF_k', tex: 'CF_k' },
  { pattern: 'CF_T', tex: 'CF_T' },
  { pattern: 'W_h', tex: 'W_h' },
  { pattern: 'W₂', tex: 'W_2' },
  { pattern: 'P_h', tex: 'P_h' },
  { pattern: 'P_t', tex: 'P_t' },
  { pattern: 'P₀', tex: 'P_0' },
  { pattern: 'P₁', tex: 'P_1' },
  { pattern: 'P₂', tex: 'P_2' },
  { pattern: 's_h', tex: 's_h' },
  { pattern: 's_T', tex: 's_T' },
  { pattern: 's_t', tex: 's_t' },
  { pattern: 's_n', tex: 's_n' },
  { pattern: 's₁', tex: 's_1' },
  { pattern: 's₂', tex: 's_2' },
  { pattern: 's₃', tex: 's_3' },
  { pattern: 'T − t', tex: 'T - t' },
  { pattern: 'k < T', tex: 'k < T' },
];

type Segment = { type: 'text'; value: string } | { type: 'math'; tex: string };

function tokenizeMath(input: string): Segment[] {
  const segments: Segment[] = [];
  let cursor = 0;
  let textBuffer = '';

  const flushText = () => {
    if (textBuffer.length > 0) {
      segments.push({ type: 'text', value: textBuffer });
      textBuffer = '';
    }
  };

  while (cursor < input.length) {
    let matched: MathRule | null = null;
    for (const rule of EXACT_RULES) {
      if (input.startsWith(rule.pattern, cursor)) {
        matched = rule;
        break;
      }
    }

    if (matched) {
      flushText();
      segments.push({ type: 'math', tex: matched.tex });
      cursor += matched.pattern.length;
    } else {
      textBuffer += input[cursor];
      cursor += 1;
    }
  }

  flushText();
  return segments;
}

interface RichMathTextProps {
  text: string;
  className?: string;
}

/**
 * Renderuje tekst polski z automatycznym składem pełnych wzorów matematycznych
 * (ułamki z kreską ułamkową, indeksy dolne/górne, potęgi), bez surowego zapisu ASCII/LaTeX.
 */
export function RichMathText({ text, className = '' }: RichMathTextProps) {
  const segments = tokenizeMath(text);

  return (
    <span className={className}>
      {segments.map((seg, idx) => {
        if (seg.type !== 'math') {
          return <Fragment key={idx}>{seg.value}</Fragment>;
        }
        // Długie wieloczłonowe równania dzielimy przy " = ", aby na wąskich ekranach telefonów
        // mogły się czysto zawijać do nowego wiersza bez poziomego przewijania.
        const parts = seg.tex.split(' = ');
        if (parts.length > 2) {
          return (
            <Fragment key={idx}>
              {parts.map((part, pIdx) => (
                <Fragment key={pIdx}>
                  {pIdx > 0 && ' '}
                  <MathTex
                    tex={pIdx === 0 ? part : `= ${part}`}
                    className="inline-block max-w-full align-baseline"
                  />
                </Fragment>
              ))}
            </Fragment>
          );
        }
        return (
          <MathTex
            key={idx}
            tex={seg.tex}
            className="inline-block max-w-full align-baseline"
          />
        );
      })}
    </span>
  );
}
