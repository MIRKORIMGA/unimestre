import { useState, useRef, useEffect } from 'react';
import { Mail, Bell, CheckCircle2, ArrowUpDown } from 'lucide-react';
import { NavSectionId } from '../types/portal';
import { RECADOS_DATA } from '../data/financialData';

interface TopBarProps {
  isDark: boolean;
  onToggleDark: () => void;
  largeText: boolean;
  onToggleLargeText: () => void;
  onNavigate: (section: NavSectionId) => void;
  sidebarExpanded: boolean;
}

export function TopBar({
  isDark,
  onToggleDark,
  largeText,
  onToggleLargeText,
  onNavigate,
  sidebarExpanded,
}: TopBarProps) {
  const [openMenu, setOpenMenu] = useState<'mail' | 'bell' | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  return (
    <header
      className={`sticky top-0 z-20 h-[52px] bg-[#e6e6e6] dark:bg-slate-800/95 border-b border-slate-300/60 dark:border-slate-700 transition-all duration-200 ${
        sidebarExpanded ? 'pl-[54px] lg:pl-[252px]' : 'pl-[54px]'
      }`}
    >
      <div
        ref={menuRef}
        className="relative h-full max-w-5xl mx-auto px-4 flex items-center justify-around sm:justify-end sm:gap-10 md:gap-12"
      >
        {/* Contrast / Theme toggle */}
        <button
          type="button"
          onClick={onToggleDark}
          title={isDark ? 'Modo Claro' : 'Modo Alto Contraste / Escuro'}
          aria-label="Alternar contraste"
          className="p-2 rounded hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer text-[#2c6aa0] dark:text-sky-300"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M12 3a9 9 0 0 0 0 18V3z" fill="currentColor" />
          </svg>
        </button>

        {/* Font Size Toggle (T↕) */}
        <button
          type="button"
          onClick={onToggleLargeText}
          title={largeText ? 'Tamanho de fonte padrão' : 'Aumentar tamanho da fonte'}
          aria-label="Alternar tamanho da fonte"
          className={`px-2 py-1.5 rounded hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer flex items-center gap-0.5 font-serif text-[19px] leading-none ${
            largeText
              ? 'bg-indigo-100 dark:bg-indigo-900/50 text-[#4f27d4] dark:text-indigo-200'
              : 'text-[#4f27d4] dark:text-indigo-300'
          }`}
        >
          <span>T</span>
          <ArrowUpDown className="w-3.5 h-3.5" />
        </button>

        {/* Messages / Mail */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setOpenMenu(openMenu === 'mail' ? null : 'mail')}
            title="Mensagens e Recados"
            aria-label="Mensagens"
            className="p-2 rounded hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer text-[#4f27d4] dark:text-indigo-300"
          >
            <Mail className="w-[18px] h-[18px]" />
          </button>

          {openMenu === 'mail' && (
            <div className="absolute right-0 mt-2 w-72 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded shadow-lg p-3 z-50">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                  Recados Recentes
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setOpenMenu(null);
                    onNavigate('recados');
                  }}
                  className="text-xs text-[#4f27d4] dark:text-indigo-300 hover:underline cursor-pointer"
                >
                  Ver todos
                </button>
              </div>
              <div className="divide-y divide-slate-100 dark:divide-slate-800 mt-1">
                {RECADOS_DATA.slice(0, 2).map((rec) => (
                  <button
                    key={rec.id}
                    type="button"
                    onClick={() => {
                      setOpenMenu(null);
                      onNavigate('recados');
                    }}
                    className="w-full text-left py-2 hover:bg-slate-50 dark:hover:bg-slate-800/60 px-1 rounded transition-colors cursor-pointer"
                  >
                    <div className="text-xs font-medium text-slate-800 dark:text-slate-100 line-clamp-1">
                      {rec.titulo}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      {rec.remetente} · {rec.data}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Notifications Bell */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setOpenMenu(openMenu === 'bell' ? null : 'bell')}
            title="Notificações"
            aria-label="Notificações"
            className="p-2 rounded hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer text-[#4f27d4] dark:text-indigo-300"
          >
            <Bell className="w-[18px] h-[18px]" />
          </button>

          {openMenu === 'bell' && (
            <div className="absolute right-0 mt-2 w-72 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded shadow-lg p-3 z-50">
              <div className="pb-2 border-b border-slate-100 dark:border-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-100">
                Notificações Académicas
              </div>
              <div className="mt-2 space-y-2.5 text-xs">
                <div className="flex items-start gap-2 text-slate-700 dark:text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-[#38a845] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium">Propina de Novembro liquidada</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Valor 54.687,50 Kz confirmado (OK)
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2 text-slate-700 dark:text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-[#38a845] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium">Propina de Dezembro (12/12) liquidada</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Valor 54.687,50 Kz confirmado (OK)
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
