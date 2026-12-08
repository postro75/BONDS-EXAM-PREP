import { Moon, Sun, Volume2, VolumeX } from 'lucide-react';
import { useSoundMuted } from '../utils/sounds';
import { TabId, ThemeMode } from '../types';

interface HeaderProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const NAV_TABS: readonly { id: TabId; label: string }[] = [
  { id: 'start', label: 'Start' },
  { id: 'podstawy', label: 'Podstawy' },
  { id: 'wycena', label: 'Wycena' },
  { id: 'teoria', label: 'Teoria' },
  { id: 'duration', label: 'Duration' },
  { id: 'floatery', label: 'Floatery' },
  { id: 'wzory', label: 'Wzory' },
  { id: 'zadanie', label: 'Zadania' },
  { id: 'egzaminy', label: 'Egzaminy KNF' },
  { id: 'mapa', label: 'Mapa myśli' },
  { id: 'kalkulator', label: 'Kalkulator' },
  { id: 'test', label: 'Test' },
  { id: 'fiszki', label: 'Fiszki' },
];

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

        {/* Strefa 2: Zakładki nawigacji (desktop) */}
        <nav aria-label="Nawigacja główna" className="hidden lg:flex items-center gap-4 xl:gap-6">
          {NAV_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectTab(tab.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                  isActive
                    ? 'text-sky-700 dark:text-sky-400'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                {tab.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-0.5 bg-sky-700 dark:bg-sky-400"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Strefa 3: Dźwięk i przełącznik motywu */}
        <div className="flex items-center gap-2 shrink-0">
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

      {/* Przewijany pasek zakładek dla telefonów */}
      <nav
        aria-label="Nawigacja mobilna"
        className="flex lg:hidden items-center justify-between gap-0.5 overflow-x-auto border-t border-slate-200 px-2 no-scrollbar dark:border-slate-800"
      >
        {NAV_TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTab(tab.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative px-2.5 py-2.5 text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 min-h-[44px] ${
                isActive
                  ? 'text-sky-700 dark:text-sky-400'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              {tab.label}
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-2 bottom-0 h-0.5 bg-sky-700 dark:bg-sky-400"
                />
              )}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
