import { useMemo, useState } from 'react';
import { ChevronRight, ChevronsDownUp, ChevronsUpDown, ExternalLink } from 'lucide-react';
import { MIND_MAP, MindNode } from '../data/mindMap';
import { TabId } from '../types';
import { InlineMath } from './InlineMath';
import { MathTex } from './MathTex';

const TAB_LABELS: Partial<Record<TabId, string>> = {
  podstawy: 'Podstawy',
  wycena: 'Wycena',
  teoria: 'Teoria',
  duration: 'Duration',
  floatery: 'Floatery',
  wzory: 'Wzory',
};

/** Kolory gałęzi głównych (kolejność jak w MIND_MAP.children) */
const BRANCH_COLORS = [
  { dot: 'bg-sky-500', ring: 'border-sky-300 dark:border-sky-800', text: 'text-sky-800 dark:text-sky-300' },
  { dot: 'bg-violet-500', ring: 'border-violet-300 dark:border-violet-800', text: 'text-violet-800 dark:text-violet-300' },
  { dot: 'bg-emerald-500', ring: 'border-emerald-300 dark:border-emerald-800', text: 'text-emerald-800 dark:text-emerald-300' },
  { dot: 'bg-amber-500', ring: 'border-amber-300 dark:border-amber-800', text: 'text-amber-800 dark:text-amber-300' },
  { dot: 'bg-rose-500', ring: 'border-rose-300 dark:border-rose-800', text: 'text-rose-800 dark:text-rose-300' },
  { dot: 'bg-teal-500', ring: 'border-teal-300 dark:border-teal-800', text: 'text-teal-800 dark:text-teal-300' },
];

function collectIds(node: MindNode, acc: string[] = []): string[] {
  if (node.children?.length) {
    acc.push(node.id);
    node.children.forEach((c) => collectIds(c, acc));
  }
  return acc;
}

function buildIndex(node: MindNode, path: MindNode[] = [], acc = new Map<string, MindNode[]>()) {
  const here = [...path, node];
  acc.set(node.id, here);
  node.children?.forEach((c) => buildIndex(c, here, acc));
  return acc;
}

interface MindMapTabProps {
  onSelectTab: (tab: TabId) => void;
}

export function MindMapTab({ onSelectTab }: MindMapTabProps) {
  const allIds = useMemo(() => collectIds(MIND_MAP), []);
  const pathIndex = useMemo(() => buildIndex(MIND_MAP), []);
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set(['root']));
  const [selectedId, setSelectedId] = useState('root');

  const selectedPath = pathIndex.get(selectedId) ?? [MIND_MAP];
  const selected = selectedPath[selectedPath.length - 1];
  const branchIdx = selectedPath.length > 1 ? (MIND_MAP.children ?? []).indexOf(selectedPath[1]) : -1;

  const toggle = (id: string) =>
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const select = (node: MindNode) => {
    setSelectedId(node.id);
    if (node.children?.length && !expanded.has(node.id)) toggle(node.id);
  };

  const renderNode = (node: MindNode, depth: number, color: (typeof BRANCH_COLORS)[number] | null) => {
    const hasChildren = !!node.children?.length;
    const isOpen = expanded.has(node.id);
    const isSel = selectedId === node.id;
    return (
      <li key={node.id}>
        <div className="flex items-center gap-1">
          {hasChildren ? (
            <button
              type="button"
              onClick={() => toggle(node.id)}
              aria-label={isOpen ? `Zwiń: ${node.label}` : `Rozwiń: ${node.label}`}
              aria-expanded={isOpen}
              className="rounded p-0.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <ChevronRight className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-90' : ''}`} />
            </button>
          ) : (
            <span className="inline-block w-5" aria-hidden="true" />
          )}
          <button
            type="button"
            onClick={() => select(node)}
            className={`flex items-center gap-2 rounded-lg border px-3 py-1.5 text-left text-sm transition-colors ${
              isSel
                ? 'border-sky-600 bg-sky-50 font-semibold text-sky-900 dark:border-sky-400 dark:bg-sky-950/50 dark:text-sky-100'
                : `${color ? color.ring : 'border-slate-200 dark:border-slate-700'} bg-white text-slate-800 hover:bg-slate-50 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800`
            } ${depth === 1 ? 'font-semibold' : ''}`}
          >
            {color && <span className={`h-2 w-2 shrink-0 rounded-full ${color.dot}`} aria-hidden="true" />}
            {node.label}
            {hasChildren && !isOpen && (
              <span className="text-xs font-normal text-slate-400">({node.children!.length})</span>
            )}
          </button>
        </div>
        {isSel && (
          <div className="ml-6 mt-1.5 rounded-lg border border-sky-200 bg-white p-3 text-sm leading-relaxed text-slate-700 lg:hidden dark:border-sky-900 dark:bg-slate-900 dark:text-slate-300">
            <InlineMath text={node.explanation} />
            {node.tex && <MathTex tex={node.tex} display className="mt-2" />}
          </div>
        )}
        {hasChildren && isOpen && (
          <ul className="ml-[10px] mt-1.5 space-y-1.5 border-l border-slate-200 pl-4 dark:border-slate-700">
            {node.children!.map((c, i) =>
              renderNode(c, depth + 1, depth === 0 ? BRANCH_COLORS[i % BRANCH_COLORS.length] : color),
            )}
          </ul>
        )}
      </li>
    );
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1.5 border-b border-slate-200 pb-6 dark:border-slate-800">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl">
          Mapa myśli
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
          Cały materiał o rynku dochodu stałego na jednej mapie. Kliknij węzeł, żeby przeczytać wyjaśnienie,
          a strzałką rozwijaj kolejne gałęzie.
        </p>
        <div className="flex gap-2 pt-2">
          <button
            type="button"
            onClick={() => setExpanded(new Set(allIds))}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <ChevronsUpDown className="h-3.5 w-3.5" /> Rozwiń wszystko
          </button>
          <button
            type="button"
            onClick={() => setExpanded(new Set(['root']))}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <ChevronsDownUp className="h-3.5 w-3.5" /> Zwiń wszystko
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section
          aria-label="Mapa myśli"
          className="overflow-x-auto rounded-xl border border-slate-200 bg-slate-50/60 p-4 sm:p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950/40"
        >
          <ul className="space-y-1.5">{renderNode(MIND_MAP, 0, null)}</ul>
        </section>

        <aside className="hidden lg:col-span-5 lg:block">
          <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:sticky lg:top-24 dark:border-slate-800 dark:bg-slate-900">
            {selectedPath.length > 1 && (
              <nav aria-label="Ścieżka" className="mb-2 flex flex-wrap items-center gap-1 text-xs text-slate-500">
                {selectedPath.slice(0, -1).map((n) => (
                  <span key={n.id} className="inline-flex items-center gap-1">
                    <button type="button" onClick={() => setSelectedId(n.id)} className="hover:underline">
                      {n.id === 'root' ? 'Mapa' : n.label}
                    </button>
                    <ChevronRight className="h-3 w-3" />
                  </span>
                ))}
              </nav>
            )}
            <h2
              className={`text-lg font-bold ${
                branchIdx >= 0 ? BRANCH_COLORS[branchIdx % BRANCH_COLORS.length].text : 'text-slate-900 dark:text-slate-100'
              }`}
            >
              {selected.label}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              <InlineMath text={selected.explanation} />
            </p>
            {selected.tex && (
              <div className="mt-4 rounded-lg bg-slate-50 px-3 py-2 dark:bg-slate-950/60">
                <MathTex tex={selected.tex} display />
              </div>
            )}
            {selected.children?.length ? (
              <div className="mt-4">
                <p className="mb-2 text-xs font-medium text-slate-500 dark:text-slate-400">Dalej w tej gałęzi</p>
                <div className="flex flex-wrap gap-1.5">
                  {selected.children.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => select(c)}
                      className="rounded-full border border-slate-200 px-2.5 py-1 text-xs text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}
            {selected.seeAlso && TAB_LABELS[selected.seeAlso] && (
              <button
                type="button"
                onClick={() => {
                  onSelectTab(selected.seeAlso!);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-sky-700 hover:underline dark:text-sky-400"
              >
                Więcej w zakładce {TAB_LABELS[selected.seeAlso]} <ExternalLink className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
