import { Fragment, useEffect, useRef, useState } from 'react';
import { ChevronDown, Moon, Sun, Volume2, VolumeX } from 'lucide-react';
import { useSoundMuted } from '../utils/sounds';
import { TabId, ThemeMode } from '../types';
import { NAV_GROUPS, NavGroup, TAB_LABELS } from '../data/navigation';

interface HeaderProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
}


export function Header({ activeTab, onSelectTab, theme, onToggleTheme }: HeaderProps) {
  const [muted, setMuted] = useSoundMuted();
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-950/95">
      <div className="app-container flex h-12 items-center justify-between gap-4 md:h-16 md:gap-8 lg:gap-4 xl:gap-8">
        {/* Strefa 1: Jednoelementowy znak słowny */}
        <button
          type="button"
          onClick={() => onSelectTab('start')}
          className="text-base font-bold tracking-tight text-slate-900 transition-colors hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600 dark:text-slate-100 dark:hover:text-sky-400 whitespace-nowrap shrink-0 sm:text-lg"
        >
          Obligacje
        </button>

        {/* Strefa 2: Menu w grupach (desktop) */}
        <nav aria-label="Nawigacja główna" data-tour="menu" className="hidden lg:flex items-center gap-2 xl:gap-4">
          <button
            type="button"
            onClick={() => onSelectTab('start')}
            aria-current={activeTab === 'start' ? 'page' : undefined}
            className={`relative py-5 px-2 text-sm font-medium transition-colors whitespace-nowrap ${
              activeTab === 'start'
                ? 'text-sky-700 dark:text-sky-400'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
            }`}
          >
            Start
            {activeTab === 'start' && (
              <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-0.5 bg-sky-700 dark:bg-sky-400" />
            )}
          </button>
          {NAV_GROUPS.map((group) => (
            <NavDropdown key={group.id} group={group} activeTab={activeTab} onSelectTab={onSelectTab} />
          ))}
        </nav>

        {/* Strefa 3: Dźwięk i przełącznik motywu */}
        <div data-tour="settings" className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setMuted(!muted)}
            aria-pressed={muted}
            aria-label={muted ? 'Włącz dźwięki' : 'Wycisz dźwięki'}
            title={muted ? 'Włącz dźwięki' : 'Wycisz dźwięki'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-slate-100 shrink-0 md:h-10 md:w-10"
          >
            {muted ? (
              <VolumeX className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <Volume2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Przełącz na tryb jasny' : 'Przełącz na tryb ciemny'}
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-2.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-slate-100 whitespace-nowrap shrink-0 md:h-10 md:px-3"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline">Jasny</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline">Ciemny</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Przewijany pasek zakładek dla telefonów, z podziałem na grupy */}
      <nav
        aria-label="Nawigacja mobilna"
        data-tour="menu"
        className="flex lg:hidden items-center gap-0.5 overflow-x-auto border-t border-slate-200 px-2 no-scrollbar dark:border-slate-800"
      >
        <MobileTab tab="start" activeTab={activeTab} onSelectTab={onSelectTab} />
        {NAV_GROUPS.map((group) => (
          <Fragment key={group.id}>
            <span
              aria-hidden="true"
              className="ml-2 shrink-0 border-l border-slate-200 pl-2 text-[10px] font-semibold uppercase tracking-wide text-slate-400 dark:border-slate-700 dark:text-slate-500"
            >
              {group.label}
            </span>
            {group.tabs.map((tab) => (
              <MobileTab key={tab} tab={tab} activeTab={activeTab} onSelectTab={onSelectTab} />
            ))}
          </Fragment>
        ))}
      </nav>
    </header>
  );
}

function MobileTab({
  tab,
  activeTab,
  onSelectTab,
}: {
  tab: TabId;
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
}) {
  const isActive = activeTab === tab;
  return (
    <button
      type="button"
      onClick={() => onSelectTab(tab)}
      aria-current={isActive ? 'page' : undefined}
      className={`relative px-2.5 py-2.5 text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 min-h-[44px] ${
        isActive
          ? 'text-sky-700 dark:text-sky-400'
          : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
      }`}
    >
      {TAB_LABELS[tab]}
      {isActive && (
        <span aria-hidden="true" className="absolute inset-x-2 bottom-0 h-0.5 bg-sky-700 dark:bg-sky-400" />
      )}
    </button>
  );
}

function NavDropdown({
  group,
  activeTab,
  onSelectTab,
}: {
  group: NavGroup;
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const isActiveGroup = group.tabs.includes(activeTab);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        className={`relative inline-flex items-center gap-1 py-5 px-2 text-sm font-medium transition-colors whitespace-nowrap ${
          isActiveGroup
            ? 'text-sky-700 dark:text-sky-400'
            : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
        }`}
      >
        {group.label}
        {isActiveGroup && (
          <span className="font-normal text-slate-500 dark:text-slate-400">· {TAB_LABELS[activeTab]}</span>
        )}
        <ChevronDown className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
        {isActiveGroup && (
          <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-0.5 bg-sky-700 dark:bg-sky-400" />
        )}
      </button>
      {open && (
        <div
          role="menu"
          aria-label={group.label}
          className="absolute left-0 top-full z-40 mt-1 w-64 rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg dark:border-slate-800 dark:bg-slate-900"
        >
          <p className="px-3 pb-1 pt-1.5 text-xs text-slate-500 dark:text-slate-400">{group.hint}</p>
          {group.tabs.map((tab, i) => (
            <button
              key={tab}
              type="button"
              role="menuitem"
              onClick={() => {
                onSelectTab(tab);
                setOpen(false);
              }}
              aria-current={activeTab === tab ? 'page' : undefined}
              className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                activeTab === tab
                  ? 'bg-sky-50 font-semibold text-sky-800 dark:bg-sky-950/50 dark:text-sky-200'
                  : 'text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <span className="w-4 text-xs font-mono-num text-slate-400">{i + 1}</span>
              {TAB_LABELS[tab]}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
