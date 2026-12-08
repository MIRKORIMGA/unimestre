import { useState } from 'react';
import { X, Copy, Check, Printer, CreditCard, CheckCircle2 } from 'lucide-react';
import { FinancialTitle, StudentProfile } from '../types/portal';

interface TitleDetailModalProps {
  title: FinancialTitle | null;
  profile: StudentProfile;
  onClose: () => void;
  onPayRequest?: (title: FinancialTitle) => void;
}

export function TitleDetailModal({
  title,
  profile,
  onClose,
  onPayRequest,
}: TitleDetailModalProps) {
  const [copied, setCopied] = useState(false);

  if (!title) return null;

  const isPaid = title.situacao === 'OK';

  const handleCopyRef = () => {
    navigator.clipboard?.writeText(title.referencia);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title-detail"
    >
      <div className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded shadow-xl overflow-hidden">
        <div className="bg-[#4f27d4] text-white px-4 py-3 flex items-center justify-between">
          <h3 id="modal-title-detail" className="text-sm font-semibold">
            {isPaid ? 'Comprovativo de Liquidação' : 'Detalhes do Título Pendente'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela"
            className="p-1 rounded hover:bg-white/15 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4 text-sm">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Estudante</p>
              <p className="font-semibold text-slate-900 dark:text-slate-100">
                {profile.nomeCompleto}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                Cód.: {profile.codigo} · {profile.curso}
              </p>
            </div>
            <span
              className={`text-xs font-semibold px-2.5 py-1 rounded ${
                isPaid
                  ? 'bg-emerald-50 dark:bg-emerald-950/60 text-[#38a845] dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800'
                  : title.situacao === 'VENCIDA'
                  ? 'bg-red-50 dark:bg-red-950/60 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-800'
                  : 'bg-sky-50 dark:bg-sky-950/60 text-[#0084ff] dark:text-sky-400 border border-sky-200 dark:border-sky-800'
              }`}
            >
              {title.situacao}
            </span>
          </div>

          <dl className="grid grid-cols-2 gap-y-3 gap-x-4 text-xs">
            <div>
              <dt className="text-slate-500 dark:text-slate-400">Tipo de Título</dt>
              <dd className="font-medium text-slate-900 dark:text-slate-100 mt-0.5">
                {title.tipo}
              </dd>
            </div>
            <div>
              <dt className="text-slate-500 dark:text-slate-400">Vencimento</dt>
              <dd className="font-medium text-slate-900 dark:text-slate-100 tabular-nums mt-0.5">
                {title.vencimento}
              </dd>
            </div>
            <div>
              <dt className="text-slate-500 dark:text-slate-400">Entidade MULTICAIXA</dt>
              <dd className="font-mono font-medium text-slate-900 dark:text-slate-100 mt-0.5">
                {title.entidade}
              </dd>
            </div>
            <div>
              <dt className="text-slate-500 dark:text-slate-400">Valor</dt>
              <dd className="font-semibold text-base text-slate-900 dark:text-slate-100 tabular-nums mt-0.5">
                {title.valorFormatado} Kz
              </dd>
            </div>
            {isPaid && title.dataPagamento && (
              <>
                <div>
                  <dt className="text-slate-500 dark:text-slate-400">Data de Liquidação</dt>
                  <dd className="font-medium text-slate-900 dark:text-slate-100 tabular-nums mt-0.5">
                    {title.dataPagamento}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500 dark:text-slate-400">Forma de Pagamento</dt>
                  <dd className="font-medium text-slate-900 dark:text-slate-100 mt-0.5">
                    {title.formaPagamento || 'Referência MULTICAIXA'}
                  </dd>
                </div>
              </>
            )}
          </dl>

          <div className="bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded p-3 flex items-center justify-between gap-2">
            <div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                Referência de Pagamento
              </div>
              <div className="font-mono text-sm font-semibold text-slate-900 dark:text-slate-100 tracking-wide">
                {title.referencia}
              </div>
            </div>
            <button
              type="button"
              onClick={handleCopyRef}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#38a845]" />
                  <span>Copiado</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copiar</span>
                </>
              )}
            </button>
          </div>

          {title.observacao && (
            <p className="text-xs text-slate-500 dark:text-slate-400">{title.observacao}</p>
          )}
        </div>

        <div className="px-5 py-3 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-800 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Imprimir</span>
          </button>

          {!isPaid && onPayRequest && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onPayRequest(title);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-[#38a845] hover:bg-[#2f913b] rounded transition-colors cursor-pointer"
            >
              <CreditCard className="w-3.5 h-3.5" />
              <span>Efetuar Pagamento</span>
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium text-white bg-[#4f27d4] hover:bg-[#4220b5] rounded transition-colors cursor-pointer"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
}

interface PayTitleModalProps {
  title: FinancialTitle | null;
  onClose: () => void;
  onConfirmPayment: (titleId: string, method: string) => void;
}

export function PayTitleModal({
  title,
  onClose,
  onConfirmPayment,
}: PayTitleModalProps) {
  const [method, setMethod] = useState<'Referência MULTICAIXA' | 'MULTICAIXA Express' | 'Transferência Bancária'>('MULTICAIXA Express');
  const [phone, setPhone] = useState('923 000 000');
  const [copied, setCopied] = useState(false);

  if (!title) return null;

  const handleCopy = () => {
    navigator.clipboard?.writeText(`${title.entidade} ${title.referencia}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-pay-title"
    >
      <div className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded shadow-xl overflow-hidden">
        <div className="bg-[#38a845] text-white px-4 py-3 flex items-center justify-between">
          <h3 id="modal-pay-title" className="text-sm font-semibold flex items-center gap-2">
            <CreditCard className="w-4 h-4" />
            <span>Pagamento de Título</span>
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela de pagamento"
            className="p-1 rounded hover:bg-white/15 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4 text-sm">
          <div className="bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded p-3.5 flex items-center justify-between">
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {title.tipo} · Venc. {title.vencimento}
              </div>
              <div className="text-lg font-bold text-slate-900 dark:text-slate-100 tabular-nums mt-0.5">
                {title.valorFormatado} Kz
              </div>
            </div>
            <span className="text-xs font-semibold px-2.5 py-1 rounded bg-sky-50 dark:bg-sky-950/60 text-[#0084ff] dark:text-sky-400">
              {title.situacao}
            </span>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
              Método de Pagamento
            </label>
            <div className="grid grid-cols-1 gap-2">
              {(
                [
                  'MULTICAIXA Express',
                  'Referência MULTICAIXA',
                  'Transferência Bancária',
                ] as const
              ).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setMethod(opt)}
                  className={`w-full text-left px-3 py-2.5 text-xs rounded border transition-colors cursor-pointer flex items-center justify-between ${
                    method === opt
                      ? 'border-[#38a845] bg-emerald-50/70 dark:bg-emerald-950/30 text-slate-900 dark:text-slate-100 font-semibold'
                      : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <span>{opt}</span>
                  {method === opt && (
                    <CheckCircle2 className="w-4 h-4 text-[#38a845]" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {method === 'MULTICAIXA Express' ? (
            <div>
              <label
                htmlFor="mcx-phone"
                className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1"
              >
                Número de Telemóvel associado ao MCX Express
              </label>
              <input
                id="mcx-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-300 dark:border-slate-700 rounded bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 tabular-nums focus:outline-none focus:ring-2 focus:ring-[#38a845]"
              />
            </div>
          ) : (
            <div className="bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded p-3 flex items-center justify-between">
              <div className="text-xs">
                <div className="text-slate-500 dark:text-slate-400">
                  Entidade: <span className="font-mono font-semibold text-slate-800 dark:text-slate-200">{title.entidade}</span>
                </div>
                <div className="text-slate-500 dark:text-slate-400 mt-0.5">
                  Referência: <span className="font-mono font-semibold text-slate-800 dark:text-slate-200">{title.referencia}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#38a845]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copiado' : 'Copiar'}</span>
              </button>
            </div>
          )}
        </div>

        <div className="px-5 py-3 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-800 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={() => onConfirmPayment(title.id, method)}
            className="px-4 py-2 text-xs font-semibold text-white bg-[#38a845] hover:bg-[#2f913b] rounded transition-colors cursor-pointer"
          >
            Confirmar Liquidação
          </button>
        </div>
      </div>
    </div>
  );
}
