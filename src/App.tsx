import { useState, useEffect } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { INITIAL_TITLES, STUDENT_PROFILE } from './data/financialData';
import { FinancialTitle, NavSectionId } from './types/portal';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { FinanceiroView } from './components/FinanceiroView';
import { SecondaryViews } from './components/SecondaryViews';
import { AccessibilityFab } from './components/AccessibilityFab';

const STORAGE_KEY = 'unimestre_financial_titles_v3';

export default function App() {
  const [titles, setTitles] = useState<FinancialTitle[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Fallback to initial titles
    }
    return INITIAL_TITLES;
  });

  const [activeSection, setActiveSection] = useState<NavSectionId>('financeiro');
  const [sidebarExpanded, setSidebarExpanded] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return window.innerWidth >= 1024;
    }
    return false;
  });
  const [isDark, setIsDark] = useState(false);
  const [largeText, setLargeText] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [period, setPeriod] = useState<'2026/2027' | '2025/2026'>('2026/2027');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(titles));
    } catch {
      // Ignore storage quota errors
    }
  }, [titles]);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const handleMarkAsPaid = (titleId: string, method: string) => {
    setTitles((prev) =>
      prev.map((item) =>
        item.id === titleId
          ? {
              ...item,
              situacao: 'OK',
              dataPagamento: '08/12/2026',
              formaPagamento: method,
            }
          : item
      )
    );
    showToast('Título liquidado com sucesso e movido para Liquidados.');
  };

  const handleResetDefaults = () => {
    setTitles(INITIAL_TITLES);
    localStorage.removeItem(STORAGE_KEY);
    showToast('Dados financeiros restaurados.');
  };

  const hasCustomChanges =
    JSON.stringify(titles) !== JSON.stringify(INITIAL_TITLES);

  const profileWithPeriod = {
    ...STUDENT_PROFILE,
    anoLetivo: period,
  };

  return (
    <div
      className={`min-h-screen bg-[#f4f5f7] dark:bg-slate-950 text-[#222222] dark:text-slate-100 transition-colors ${
        largeText ? 'text-[17px]' : ''
      }`}
    >
      <Sidebar
        profile={profileWithPeriod}
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        isExpanded={sidebarExpanded}
        onToggleExpand={() => setSidebarExpanded((prev) => !prev)}
        onSwitchPeriod={() => {
          const next = period === '2026/2027' ? '2025/2026' : '2026/2027';
          setPeriod(next);
          showToast(`Ano letivo alterado para ${next}`);
        }}
        onSignOutClick={() =>
          showToast(`Sessão ativa para ${STUDENT_PROFILE.nome} (${STUDENT_PROFILE.codigo}).`)
        }
      />

      <TopBar
        isDark={isDark}
        onToggleDark={() => setIsDark((prev) => !prev)}
        largeText={largeText}
        onToggleLargeText={() => setLargeText((prev) => !prev)}
        onNavigate={setActiveSection}
        sidebarExpanded={sidebarExpanded}
      />

      <main
        className={`transition-all duration-200 ${
          sidebarExpanded ? 'pl-[54px] lg:pl-[252px]' : 'pl-[54px]'
        }`}
      >
        <div className="max-w-5xl mx-auto px-2.5 sm:px-6 py-4 sm:py-6">
          {activeSection === 'financeiro' ? (
            <FinanceiroView
              titles={titles}
              profile={profileWithPeriod}
              onMarkAsPaid={handleMarkAsPaid}
              onResetDefaults={handleResetDefaults}
              hasCustomChanges={hasCustomChanges}
            />
          ) : (
            <SecondaryViews
              section={activeSection}
              profile={profileWithPeriod}
              onBackToFinanceiro={() => setActiveSection('financeiro')}
            />
          )}
        </div>
      </main>

      <AccessibilityFab
        isDark={isDark}
        onToggleDark={() => setIsDark((prev) => !prev)}
        largeText={largeText}
        onToggleLargeText={() => setLargeText((prev) => !prev)}
      />

      {toast && (
        <div
          role="status"
          className="fixed bottom-4 right-4 z-50 bg-slate-900 dark:bg-slate-800 text-white text-xs font-medium px-4 py-3 rounded shadow-lg border border-slate-700 flex items-center gap-2"
        >
          <CheckCircle2 className="w-4 h-4 text-[#38a845] shrink-0" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
