import { useState, useMemo } from 'react';
import { ListFilter, CreditCard, RotateCcw, Search } from 'lucide-react';
import { FinancialTitle, StudentProfile } from '../types/portal';
import { TitleDetailModal, PayTitleModal } from './PaymentModals';

interface FinanceiroViewProps {
  titles: FinancialTitle[];
  profile: StudentProfile;
  onMarkAsPaid: (titleId: string, method: string) => void;
  onResetDefaults: () => void;
  hasCustomChanges: boolean;
}

export function FinanceiroView({
  titles,
  profile,
  onMarkAsPaid,
  onResetDefaults,
  hasCustomChanges,
}: FinanceiroViewProps) {
  const [filterOpen, setFilterOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState<'TODOS' | 'PENDENTES' | 'LIQUIDADOS'>('TODOS');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTitle, setSelectedTitle] = useState<FinancialTitle | null>(null);
  const [payingTitle, setPayingTitle] = useState<FinancialTitle | null>(null);

  const filteredTitles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return titles.filter((item) => {
      if (!q) return true;
      return (
        item.tipo.toLowerCase().includes(q) ||
        item.vencimento.toLowerCase().includes(q) ||
        item.valorFormatado.toLowerCase().includes(q) ||
        item.situacao.toLowerCase().includes(q)
      );
    });
  }, [titles, searchQuery]);

  const pendentes = useMemo(
    () =>
      filteredTitles.filter(
        (t) => t.situacao === 'PENDENTE' || t.situacao === 'VENCIDA'
      ),
    [filteredTitles]
  );

  const liquidados = useMemo(
    () => filteredTitles.filter((t) => t.situacao === 'OK'),
    [filteredTitles]
  );

  const showPendentes = statusFilter === 'TODOS' || statusFilter === 'PENDENTES';
  const showLiquidados = statusFilter === 'TODOS' || statusFilter === 'LIQUIDADOS';

  return (
    <div className="space-y-5">
      {/* Header Card matching Screenshots 1 */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-[0_2px_6px_rgba(0,0,0,0.08)] rounded-[2px] px-4 py-5 flex flex-col items-center">
        <h1 className="text-[22px] sm:text-[24px] font-normal text-[#2b2b2b] dark:text-slate-100 tracking-tight text-center">
          Financeiro
        </h1>

        <div className="mt-4 flex items-center gap-2">
          <button
            type="button"
            onClick={() => setFilterOpen((prev) => !prev)}
            aria-expanded={filterOpen}
            aria-label="Filtrar títulos financeiros"
            title="Filtrar títulos"
            className={`w-12 h-10 bg-white dark:bg-slate-800 border rounded-[3px] shadow-[0_2px_4px_rgba(0,0,0,0.12)] flex items-center justify-center transition-colors cursor-pointer ${
              filterOpen
                ? 'border-[#4f27d4] text-[#4f27d4] dark:text-indigo-300'
                : 'border-slate-200 dark:border-slate-700 text-[#222222] dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700/70'
            }`}
          >
            <ListFilter className="w-5 h-5" />
          </button>

          {hasCustomChanges && (
            <button
              type="button"
              onClick={onResetDefaults}
              title="Restaurar estado inicial"
              className="h-10 px-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-[3px] shadow-[0_2px_4px_rgba(0,0,0,0.08)] text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-[#4f27d4] flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Restaurar</span>
            </button>
          )}
        </div>

        {/* Collapsible Filter Controls */}
        {filterOpen && (
          <div className="w-full max-w-2xl mt-4 pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded">
              {(
                [
                  { id: 'TODOS', label: 'Todos' },
                  { id: 'PENDENTES', label: 'Pendentes' },
                  { id: 'LIQUIDADOS', label: 'Liquidados' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setStatusFilter(tab.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                    statusFilter === tab.id
                      ? 'bg-[#4f27d4] text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="relative flex-1 sm:max-w-xs">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Pesquisar por tipo, data ou valor..."
                className="w-full pl-8 pr-3 py-1.5 text-xs border border-slate-300 dark:border-slate-700 rounded bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#4f27d4]"
              />
            </div>
          </div>
        )}
      </section>

      {/* PENDENTES Section */}
      {showPendentes && (
        <section aria-label="Títulos Pendentes" className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-[0_1px_4px_rgba(0,0,0,0.06)]">
          <div className="bg-[#4f27d4] text-white text-center font-semibold text-[14px] py-2">
            Pendentes
          </div>

          {pendentes.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-500 dark:text-slate-400">
              Nenhum título pendente encontrado.
            </div>
          ) : (
            <>
              {/* Mobile Stacked Card Layout (Exact match to Screenshots 1-2) */}
              <div className="md:hidden divide-y divide-slate-300 dark:divide-slate-700">
                {pendentes.map((item) => {
                  const isOverdue = item.situacao === 'VENCIDA';
                  return (
                    <div key={item.id} className="bg-white dark:bg-slate-900">
                      <div className="py-3 px-4 text-center border-b border-slate-100 dark:border-slate-800">
                        <div className="text-[14px] font-bold text-[#1f2937] dark:text-slate-200">
                          Vencimento
                        </div>
                        <div className="text-[14px] text-[#333333] dark:text-slate-300 tabular-nums mt-1">
                          {item.vencimento}
                        </div>
                      </div>

                      <div className="py-3 px-4 text-center border-b border-slate-100 dark:border-slate-800">
                        <div className="text-[14px] font-bold text-[#1f2937] dark:text-slate-200">
                          Tipo de Título
                        </div>
                        <div className="text-[14px] text-[#333333] dark:text-slate-300 mt-1">
                          {item.tipo}
                        </div>
                      </div>

                      <div className="py-3 px-4 text-center border-b border-slate-100 dark:border-slate-800">
                        <div className="text-[14px] font-bold text-[#1f2937] dark:text-slate-200">
                          Situação
                        </div>
                        <div
                          className={`text-[14px] mt-1 ${
                            isOverdue
                              ? 'text-[#f44336] font-semibold'
                              : 'text-[#333333] dark:text-slate-300'
                          }`}
                        >
                          {item.situacao}
                        </div>
                      </div>

                      <div className="py-4 px-4 flex items-center justify-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setSelectedTitle(item)}
                          className={`min-w-[116px] px-5 py-2.5 rounded-[3px] text-white text-[15px] font-medium tabular-nums shadow-[0_2px_4px_rgba(0,0,0,0.16)] transition-colors cursor-pointer ${
                            isOverdue
                              ? 'bg-[#f44336] hover:bg-[#e53935]'
                              : 'bg-[#00a3ff] hover:bg-[#0090e6]'
                          }`}
                        >
                          {item.valorFormatado}
                        </button>
                        <button
                          type="button"
                          onClick={() => setPayingTitle(item)}
                          aria-label={`Pagar ${item.tipo} com vencimento ${item.vencimento}`}
                          title="Efetuar pagamento"
                          className="w-[68px] py-2.5 rounded-[3px] bg-[#38a845] hover:bg-[#2f913b] text-white shadow-[0_2px_4px_rgba(0,0,0,0.16)] flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <CreditCard className="w-[21px] h-[21px]" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Desktop Table Layout */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200">
                      <th className="py-3 px-4 text-center font-bold">Vencimento</th>
                      <th className="py-3 px-4 text-left font-bold">Tipo de Título</th>
                      <th className="py-3 px-4 text-center font-bold">Situação</th>
                      <th className="py-3 px-4 text-center font-bold">Valor / Pagamento</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                    {pendentes.map((item) => {
                      const isOverdue = item.situacao === 'VENCIDA';
                      return (
                        <tr
                          key={item.id}
                          className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors"
                        >
                          <td className="py-3.5 px-4 text-center tabular-nums text-slate-800 dark:text-slate-200">
                            {item.vencimento}
                          </td>
                          <td className="py-3.5 px-4 text-left text-slate-800 dark:text-slate-200">
                            {item.tipo}
                          </td>
                          <td
                            className={`py-3.5 px-4 text-center font-medium ${
                              isOverdue
                                ? 'text-[#f44336]'
                                : 'text-slate-700 dark:text-slate-300'
                            }`}
                          >
                            {item.situacao}
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center justify-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => setSelectedTitle(item)}
                                className={`min-w-[116px] px-4 py-2 rounded-[3px] text-white text-[14px] font-medium tabular-nums shadow-sm transition-colors cursor-pointer ${
                                  isOverdue
                                    ? 'bg-[#f44336] hover:bg-[#e53935]'
                                    : 'bg-[#00a3ff] hover:bg-[#0090e6]'
                                }`}
                              >
                                {item.valorFormatado}
                              </button>
                              <button
                                type="button"
                                onClick={() => setPayingTitle(item)}
                                aria-label={`Pagar ${item.tipo} com vencimento ${item.vencimento}`}
                                title="Efetuar pagamento"
                                className="w-[56px] py-2 rounded-[3px] bg-[#38a845] hover:bg-[#2f913b] text-white shadow-sm flex items-center justify-center transition-colors cursor-pointer"
                              >
                                <CreditCard className="w-[18px] h-[18px]" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </section>
      )}

      {/* LIQUIDADOS Section */}
      {showLiquidados && (
        <section aria-label="Títulos Liquidados" className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-[0_1px_4px_rgba(0,0,0,0.06)]">
          <div className="bg-[#4f27d4] text-white text-center font-semibold text-[14px] py-2">
            Liquidados
          </div>

          {liquidados.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-500 dark:text-slate-400">
              Nenhum título liquidado encontrado.
            </div>
          ) : (
            <>
              {/* Mobile Stacked Card Layout (Exact match to Screenshots 3-4) */}
              <div className="md:hidden divide-y divide-slate-300 dark:divide-slate-700">
                {liquidados.map((item) => (
                  <div key={item.id} className="bg-white dark:bg-slate-900">
                    <div className="py-3 px-4 text-center border-b border-slate-100 dark:border-slate-800">
                      <div className="text-[14px] font-bold text-[#1f2937] dark:text-slate-200">
                        Vencimento
                      </div>
                      <div className="text-[14px] text-[#333333] dark:text-slate-300 tabular-nums mt-1">
                        {item.vencimento}
                      </div>
                    </div>

                    <div className="py-3 px-4 text-center border-b border-slate-100 dark:border-slate-800">
                      <div className="text-[14px] font-bold text-[#1f2937] dark:text-slate-200">
                        Tipo de Título
                      </div>
                      <div className="text-[14px] text-[#333333] dark:text-slate-300 mt-1">
                        {item.tipo}
                      </div>
                    </div>

                    <div className="py-3 px-4 text-center border-b border-slate-100 dark:border-slate-800">
                      <div className="text-[14px] font-bold text-[#1f2937] dark:text-slate-200">
                        Situação
                      </div>
                      <div className="text-[14px] text-[#333333] dark:text-slate-300 mt-1">
                        {item.situacao}
                      </div>
                    </div>

                    <div className="py-4 px-4 flex items-center justify-center">
                      <button
                        type="button"
                        onClick={() => setSelectedTitle(item)}
                        className="min-w-[116px] px-6 py-2.5 rounded-[3px] bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[#222222] dark:text-slate-100 text-[15px] font-medium tabular-nums shadow-[0_2px_5px_rgba(0,0,0,0.14)] hover:bg-slate-50 dark:hover:bg-slate-700/70 transition-colors cursor-pointer"
                      >
                        {item.valorFormatado}
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Desktop Table Layout */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200">
                      <th className="py-3 px-4 text-center font-bold">Vencimento</th>
                      <th className="py-3 px-4 text-left font-bold">Tipo de Título</th>
                      <th className="py-3 px-4 text-center font-bold">Situação</th>
                      <th className="py-3 px-4 text-center font-bold">Valor Liquidado</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                    {liquidados.map((item) => (
                      <tr
                        key={item.id}
                        className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors"
                      >
                        <td className="py-3.5 px-4 text-center tabular-nums text-slate-800 dark:text-slate-200">
                          {item.vencimento}
                        </td>
                        <td className="py-3.5 px-4 text-left text-slate-800 dark:text-slate-200">
                          {item.tipo}
                        </td>
                        <td className="py-3.5 px-4 text-center font-medium text-slate-700 dark:text-slate-300">
                          {item.situacao}
                        </td>
                        <td className="py-3 px-4 text-center">
                          <button
                            type="button"
                            onClick={() => setSelectedTitle(item)}
                            className="min-w-[116px] px-5 py-2 rounded-[3px] bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[#222222] dark:text-slate-100 text-[14px] font-medium tabular-nums shadow-[0_2px_4px_rgba(0,0,0,0.12)] hover:bg-slate-50 dark:hover:bg-slate-700/70 transition-colors cursor-pointer"
                          >
                            {item.valorFormatado}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </section>
      )}

      {/* Bottom Notice Box matching Screenshot 4 */}
      <div className="bg-[#e1f5fe] dark:bg-sky-950/40 border border-[#7dd3fc] dark:border-sky-800 rounded-[2px] px-5 py-4 text-[14px] leading-relaxed text-[#1f2937] dark:text-sky-100 shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
        *Desconto Condicional: Somente até o Vencimento. Os valores acima estão corrigidos até 8/12/2026
      </div>

      {/* Modals */}
      <TitleDetailModal
        title={selectedTitle}
        profile={profile}
        onClose={() => setSelectedTitle(null)}
        onPayRequest={(t) => setPayingTitle(t)}
      />

      <PayTitleModal
        title={payingTitle}
        onClose={() => setPayingTitle(null)}
        onConfirmPayment={(id, method) => {
          onMarkAsPaid(id, method);
          setPayingTitle(null);
        }}
      />
    </div>
  );
}
