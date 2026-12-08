import { useState } from 'react';
import {
  Download,
  FileText,
  CheckCircle2,
  QrCode,
  Send,
  ExternalLink,
  BookOpen,
} from 'lucide-react';
import { NavSectionId, StudentProfile } from '../types/portal';
import { RECADOS_DATA } from '../data/financialData';

interface SecondaryViewsProps {
  section: Exclude<NavSectionId, 'financeiro'>;
  profile: StudentProfile;
  onBackToFinanceiro: () => void;
}

export function SecondaryViews({
  section,
  profile,
  onBackToFinanceiro,
}: SecondaryViewsProps) {
  const [requerimentoTipo, setRequerimentoTipo] = useState('Declaração de Matrícula');
  const [requerimentoObs, setRequerimentoObs] = useState('');
  const [requerimentos, setRequerimentos] = useState([
    {
      id: 'REQ-2026-041',
      tipo: 'Confirmação de Matrícula',
      data: '06/11/2026',
      estado: 'Concluído',
    },
    {
      id: 'REQ-2026-019',
      tipo: 'Declaração de Frequência',
      data: '14/10/2026',
      estado: 'Concluído',
    },
  ]);
  const [atendimentoMsg, setAtendimentoMsg] = useState('');
  const [atendimentoSent, setAtendimentoSent] = useState(false);
  const [avaliacaoDone, setAvaliacaoDone] = useState(false);

  const handleCreateRequerimento = (e: React.FormEvent) => {
    e.preventDefault();
    const newReq = {
      id: `REQ-2026-0${requerimentos.length + 42}`,
      tipo: requerimentoTipo,
      data: '08/12/2026',
      estado: 'Em Análise',
    };
    setRequerimentos([newReq, ...requerimentos]);
    setRequerimentoObs('');
  };

  if (section === 'home-isptec') {
    return (
      <div className="space-y-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-[2px] p-5">
          <h1 className="text-xl font-medium text-slate-900 dark:text-slate-100">
            Home ISPTEC — Portal do Estudante
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Bem-vindo, {profile.nomeCompleto} ({profile.codigo}) · {profile.curso}
          </p>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-4 border border-slate-200 dark:border-slate-800 rounded bg-slate-50/60 dark:bg-slate-800/40">
              <div className="text-xs text-slate-500 dark:text-slate-400">Ano Letivo</div>
              <div className="text-base font-semibold text-slate-900 dark:text-slate-100 mt-1 tabular-nums">
                {profile.anoLetivo}
              </div>
            </div>
            <div className="p-4 border border-slate-200 dark:border-slate-800 rounded bg-slate-50/60 dark:bg-slate-800/40">
              <div className="text-xs text-slate-500 dark:text-slate-400">Turma Atual</div>
              <div className="text-base font-semibold text-slate-900 dark:text-slate-100 mt-1">
                {profile.turma}
              </div>
            </div>
            <div className="p-4 border border-slate-200 dark:border-slate-800 rounded bg-slate-50/60 dark:bg-slate-800/40">
              <div className="text-xs text-slate-500 dark:text-slate-400">Situação Financeira</div>
              <div className="text-base font-semibold text-[#38a845] mt-1">
                Novembro Liquidado
              </div>
            </div>
          </div>
          <div className="mt-5">
            <button
              type="button"
              onClick={onBackToFinanceiro}
              className="px-4 py-2 text-xs font-medium text-white bg-[#4f27d4] hover:bg-[#4120b3] rounded transition-colors cursor-pointer"
            >
              Aceder ao Financeiro
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (section === 'notas') {
    const disciplinas = [
      { nome: 'Algoritmos e Estruturas de Dados', p1: '15,0', p2: '14,5', freq: '92%' },
      { nome: 'Arquitectura de Computadores', p1: '13,5', p2: '14,0', freq: '88%' },
      { nome: 'Cálculo Diferencial e Integral II', p1: '12,0', p2: '13,5', freq: '85%' },
      { nome: 'Engenharia de Software', p1: '16,0', p2: '15,5', freq: '96%' },
    ];
    return (
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-[2px] overflow-hidden">
        <div className="bg-[#4f27d4] text-white text-center font-semibold text-sm py-2.5">
          Notas e Frequências — {profile.anoLetivo}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
                <th className="py-3 px-4 text-left font-semibold">Unidade Curricular</th>
                <th className="py-3 px-4 text-center font-semibold">P1</th>
                <th className="py-3 px-4 text-center font-semibold">P2</th>
                <th className="py-3 px-4 text-center font-semibold">Frequência</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {disciplinas.map((d) => (
                <tr key={d.nome} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                  <td className="py-3 px-4 text-slate-800 dark:text-slate-200">{d.nome}</td>
                  <td className="py-3 px-4 text-center tabular-nums">{d.p1}</td>
                  <td className="py-3 px-4 text-center tabular-nums">{d.p2}</td>
                  <td className="py-3 px-4 text-center tabular-nums text-[#38a845] font-medium">
                    {d.freq}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (section === 'recados') {
    return (
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-[2px] overflow-hidden">
        <div className="bg-[#4f27d4] text-white text-center font-semibold text-sm py-2.5">
          Recados Académicos
        </div>
        <div className="divide-y divide-slate-200 dark:divide-slate-800">
          {RECADOS_DATA.map((rec) => (
            <div key={rec.id} className="p-4 space-y-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {rec.titulo}
                </h2>
                <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  {rec.remetente} · {rec.data}
                </span>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {rec.mensagem}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (section === 'requerimentos') {
    return (
      <div className="space-y-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-[2px] overflow-hidden">
          <div className="bg-[#4f27d4] text-white text-center font-semibold text-sm py-2.5">
            Novo Requerimento
          </div>
          <form onSubmit={handleCreateRequerimento} className="p-4 space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Tipo de Requerimento
              </label>
              <select
                value={requerimentoTipo}
                onChange={(e) => setRequerimentoTipo(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-300 dark:border-slate-700 rounded bg-white dark:bg-slate-950"
              >
                <option>Declaração de Matrícula</option>
                <option>Declaração de Notas</option>
                <option>Revisão de Prova</option>
                <option>Segunda Via de Cartão</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Observações
              </label>
              <textarea
                rows={2}
                value={requerimentoObs}
                onChange={(e) => setRequerimentoObs(e.target.value)}
                placeholder="Descreva o pedido..."
                className="w-full px-3 py-2 text-sm border border-slate-300 dark:border-slate-700 rounded bg-white dark:bg-slate-950"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2 text-xs font-semibold text-white bg-[#4f27d4] hover:bg-[#4120b3] rounded transition-colors cursor-pointer"
            >
              Submeter Pedido
            </button>
          </form>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-[2px] overflow-hidden">
          <div className="bg-[#4f27d4] text-white text-center font-semibold text-sm py-2.5">
            Protocolos Solicitados
          </div>
          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {requerimentos.map((req) => (
              <div
                key={req.id}
                className="p-4 flex flex-wrap items-center justify-between gap-2 text-sm"
              >
                <div>
                  <div className="font-semibold text-slate-900 dark:text-slate-100">
                    {req.tipo}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    {req.id} · {req.data}
                  </div>
                </div>
                <span className="text-xs font-medium text-[#38a845]">{req.estado}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (section === 'dados') {
    return (
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-[2px] overflow-hidden">
        <div className="bg-[#4f27d4] text-white text-center font-semibold text-sm py-2.5">
          Dados Cadastrais
        </div>
        <dl className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <dt className="text-xs text-slate-500 dark:text-slate-400">Nome Completo</dt>
            <dd className="font-medium mt-0.5">{profile.nomeCompleto}</dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500 dark:text-slate-400">Código de Estudante</dt>
            <dd className="font-medium tabular-nums mt-0.5">{profile.codigo}</dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500 dark:text-slate-400">Email</dt>
            <dd className="font-medium mt-0.5">{profile.email}</dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500 dark:text-slate-400">Login</dt>
            <dd className="font-medium mt-0.5">{profile.login}</dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500 dark:text-slate-400">Curso</dt>
            <dd className="font-medium mt-0.5">{profile.curso}</dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500 dark:text-slate-400">Turma</dt>
            <dd className="font-medium mt-0.5">{profile.turma}</dd>
          </div>
        </dl>
      </div>
    );
  }

  if (section === 'carteirinha') {
    return (
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-[2px] overflow-hidden max-w-md mx-auto">
        <div className="bg-[#4f27d4] text-white text-center font-semibold text-sm py-2.5">
          Carteirinha Digital — ISPTEC
        </div>
        <div className="p-6 flex flex-col items-center text-center space-y-3">
          <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-[#4f27d4]">
            <img
              src={profile.avatarUrl}
              alt={profile.nomeCompleto}
              className="w-full h-full object-cover scale-105"
            />
          </div>
          <div>
            <div className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              {profile.nomeCompleto}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              Cód.: {profile.codigo} · {profile.curso}
            </div>
          </div>
          <div className="p-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded">
            <QrCode className="w-24 h-24 text-slate-800 dark:text-slate-100" />
          </div>
          <div className="text-xs text-[#38a845] font-medium flex items-center gap-1">
            <CheckCircle2 className="w-4 h-4" />
            <span>Vínculo Ativo · Ano Letivo {profile.anoLetivo}</span>
          </div>
        </div>
      </div>
    );
  }

  if (section === 'matricula') {
    return (
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-[2px] overflow-hidden">
        <div className="bg-[#4f27d4] text-white text-center font-semibold text-sm py-2.5">
          Matrícula Online
        </div>
        <div className="p-5 space-y-3 text-sm">
          <div className="flex items-center gap-2 text-[#38a845] font-semibold">
            <CheckCircle2 className="w-5 h-5" />
            <span>Matrícula confirmada dentro do prazo (06/11/2026)</span>
          </div>
          <p className="text-slate-600 dark:text-slate-300">
            Estudante regularmente matriculado na turma {profile.turma} para o ano letivo{' '}
            {profile.anoLetivo}.
          </p>
          <button
            type="button"
            onClick={onBackToFinanceiro}
            className="px-4 py-2 text-xs font-medium text-white bg-[#4f27d4] hover:bg-[#4120b3] rounded cursor-pointer"
          >
            Consultar Comprovativo Financeiro
          </button>
        </div>
      </div>
    );
  }

  if (section === 'avaliacao') {
    return (
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-[2px] overflow-hidden">
        <div className="bg-[#4f27d4] text-white text-center font-semibold text-sm py-2.5">
          Avaliação Institucional
        </div>
        <div className="p-5 space-y-3 text-sm">
          {avaliacaoDone ? (
            <div className="flex items-center gap-2 text-[#38a845] font-medium">
              <CheckCircle2 className="w-5 h-5" />
              <span>Avaliação docente do semestre submetida com sucesso.</span>
            </div>
          ) : (
            <>
              <p className="text-slate-600 dark:text-slate-300">
                Questionário semestral de avaliação pedagógica disponível para resposta.
              </p>
              <button
                type="button"
                onClick={() => setAvaliacaoDone(true)}
                className="px-4 py-2 text-xs font-medium text-white bg-[#4f27d4] hover:bg-[#4120b3] rounded cursor-pointer"
              >
                Registar Participação
              </button>
            </>
          )}
        </div>
      </div>
    );
  }

  if (section === 'atendimento') {
    return (
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-[2px] overflow-hidden">
        <div className="bg-[#4f27d4] text-white text-center font-semibold text-sm py-2.5">
          Atendimento ao Estudante
        </div>
        <div className="p-5 space-y-3">
          {atendimentoSent ? (
            <div className="text-sm text-[#38a845] flex items-center gap-2 font-medium">
              <CheckCircle2 className="w-5 h-5" />
              <span>Mensagem enviada para a Secretaria/Tesouraria. Resposta em até 24h úteis.</span>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (atendimentoMsg.trim()) setAtendimentoSent(true);
              }}
              className="space-y-3"
            >
              <textarea
                rows={3}
                value={atendimentoMsg}
                onChange={(e) => setAtendimentoMsg(e.target.value)}
                placeholder="Escreva a sua dúvida financeira ou académica..."
                className="w-full px-3 py-2 text-sm border border-slate-300 dark:border-slate-700 rounded bg-white dark:bg-slate-950"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#4f27d4] hover:bg-[#4120b3] rounded cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Enviar Mensagem</span>
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  // Documentos e Regulamentos / Material de Apoio
  const docs =
    section === 'material'
      ? [
          { nome: 'Sebenta de Algoritmos — Módulo II.pdf', info: '2,4 MB · Prof. Manuel Silva' },
          { nome: 'Guião de Laboratório — Redes.pdf', info: '1,1 MB · Prof. Ana Costa' },
          { nome: 'Exercícios Resolvidos — Cálculo II.pdf', info: '3,0 MB · Departamento de Matemática' },
        ]
      : [
          { nome: 'Regulamento Académico ISPTEC 2026/2027.pdf', info: 'Normas e Propinas' },
          { nome: 'Calendário Escolar Oficial.pdf', info: 'Datas de Exames e Prazos' },
          { nome: 'Manual do Portal Unimestre.pdf', info: 'Guia do Estudante' },
        ];

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-[2px] overflow-hidden">
      <div className="bg-[#4f27d4] text-white text-center font-semibold text-sm py-2.5">
        {section === 'material' ? 'Material de Apoio' : 'Documentos e Regulamentos'}
      </div>
      <div className="divide-y divide-slate-200 dark:divide-slate-800">
        {docs.map((doc) => (
          <div
            key={doc.nome}
            className="p-4 flex items-center justify-between gap-3 text-sm"
          >
            <div className="flex items-center gap-3">
              {section === 'material' ? (
                <BookOpen className="w-4 h-4 text-[#4f27d4] shrink-0" />
              ) : (
                <FileText className="w-4 h-4 text-[#4f27d4] shrink-0" />
              )}
              <div>
                <div className="font-medium text-slate-900 dark:text-slate-100">{doc.nome}</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">{doc.info}</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium border border-slate-200 dark:border-slate-700 rounded hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer shrink-0"
            >
              {section === 'material' ? (
                <Download className="w-3.5 h-3.5" />
              ) : (
                <ExternalLink className="w-3.5 h-3.5" />
              )}
              <span>Abrir</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
