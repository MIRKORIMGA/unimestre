import { useState } from 'react';
import { X, Hand } from 'lucide-react';

interface AccessibilityFabProps {
  isDark: boolean;
  onToggleDark: () => void;
  largeText: boolean;
  onToggleLargeText: () => void;
}

export function AccessibilityFab({
  isDark,
  onToggleDark,
  largeText,
  onToggleLargeText,
}: AccessibilityFabProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed right-1.5 top-1/2 -translate-y-1/2 z-30 no-print">
      {open && (
        <div className="absolute right-12 top-1/2 -translate-y-1/2 w-56 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded shadow-lg p-3 space-y-2.5">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-1.5">
            <span className="text-xs font-semibold text-slate-800 dark:text-slate-100">
              Acessibilidade
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Fechar painel de acessibilidade"
              className="p-0.5 text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <button
            type="button"
            onClick={onToggleDark}
            className="w-full text-left px-2.5 py-1.5 text-xs rounded border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
          >
            {isDark ? 'Desativar Alto Contraste' : 'Ativar Alto Contraste'}
          </button>
          <button
            type="button"
            onClick={onToggleLargeText}
            className="w-full text-left px-2.5 py-1.5 text-xs rounded border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
          >
            {largeText ? 'Fonte Padrão' : 'Aumentar Fonte (T↕)'}
          </button>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        title="Acessibilidade"
        aria-label="Ferramentas de Acessibilidade"
        className="w-10 h-10 rounded-lg bg-[#1e78ff] hover:bg-[#1565d8] text-white shadow-md flex items-center justify-center transition-transform active:scale-95 cursor-pointer"
      >
        <Hand className="w-5 h-5" />
      </button>
    </div>
  );
}
