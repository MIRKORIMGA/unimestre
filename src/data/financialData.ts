import { FinancialTitle, StudentProfile } from '../types/portal';

export const STUDENT_PROFILE: StudentProfile = {
  nome: 'Ivo',
  nomeCompleto: 'Ivo Imbi Pacavira',
  codigo: '20253067',
  email: 'ivoimbi5@gmail.com',
  login: 'FDFR',
  perfil: 'Estudantes',
  curso: 'Engenharia Informática',
  turma: 'EINF-2025-N',
  anoLetivo: '2026/2027',
  avatarUrl: '/assets/ivo_avatar.png',
};

export const INITIAL_TITLES: FinancialTitle[] = [
  // Pendentes — Janeiro e Fevereiro/2027
  {
    id: 'prop-2027-01',
    vencimento: '10/01/2027',
    tipo: 'Propina',
    situacao: 'PENDENTE',
    valor: 54687.5,
    valorFormatado: '54.687,50',
    referencia: '2025306701027',
    entidade: '00348',
    observacao: 'Propina mensal referente a Janeiro/2027',
  },
  {
    id: 'prop-2027-02',
    vencimento: '10/02/2027',
    tipo: 'Propina',
    situacao: 'PENDENTE',
    valor: 54687.5,
    valorFormatado: '54.687,50',
    referencia: '2025306702027',
    entidade: '00348',
    observacao: 'Propina mensal referente a Fevereiro/2027',
  },

  // Liquidados — Outubro (54.687,50), Novembro (54.687,50) e Dezembro 12/12 (54.687,50) pagos
  {
    id: 'prop-2026-10',
    vencimento: '10/10/2026',
    tipo: 'Propina',
    situacao: 'OK',
    valor: 54687.5,
    valorFormatado: '54.687,50',
    referencia: '2025306710026',
    entidade: '00348',
    dataPagamento: '10/10/2026',
    formaPagamento: 'Referência MULTICAIXA',
    observacao: 'Propina mensal referente a Outubro/2026',
  },
  {
    id: 'mat-2026-11',
    vencimento: '06/11/2026',
    tipo: 'Confirm. Matrícula dentro do prazo',
    situacao: 'OK',
    valor: 14625.0,
    valorFormatado: '14.625,00',
    referencia: '2025306706111',
    entidade: '00348',
    dataPagamento: '06/11/2026',
    formaPagamento: 'Referência MULTICAIXA',
    observacao: 'Confirmação de matrícula dentro do prazo regulamentar',
  },
  {
    id: 'folha-2026-11',
    vencimento: '06/11/2026',
    tipo: 'Folha de Prova',
    situacao: 'OK',
    valor: 12125.0,
    valorFormatado: '12.125,00',
    referencia: '2025306706112',
    entidade: '00348',
    dataPagamento: '06/11/2026',
    formaPagamento: 'Referência MULTICAIXA',
    observacao: 'Taxa anual de folhas de prova',
  },
  {
    id: 'prop-2026-11',
    vencimento: '10/11/2026',
    tipo: 'Propina',
    situacao: 'OK',
    valor: 54687.5,
    valorFormatado: '54.687,50',
    referencia: '2025306711026',
    entidade: '00348',
    dataPagamento: '10/11/2026',
    formaPagamento: 'Referência MULTICAIXA',
    observacao: 'Propina mensal referente a Novembro/2026',
  },
  {
    id: 'prop-2026-12',
    vencimento: '12/12/2026',
    tipo: 'Propina',
    situacao: 'OK',
    valor: 54687.5,
    valorFormatado: '54.687,50',
    referencia: '2025306712026',
    entidade: '00348',
    dataPagamento: '08/12/2026',
    formaPagamento: 'Referência MULTICAIXA',
    observacao: 'Propina mensal referente a Dezembro/2026',
  },
];

export const RECADOS_DATA = [
  {
    id: 'rec-1',
    titulo: 'Liquidação de Propina — Novembro/2026',
    remetente: 'Tesouraria ISPTEC',
    data: '10/11/2026',
    lido: false,
    mensagem:
      'Confirmamos o recebimento da propina referente ao mês de Novembro/2026 no valor de 54.687,50 Kz. O seu comprovativo já se encontra disponível em Financeiro > Liquidados.',
  },
  {
    id: 'rec-2',
    titulo: 'Liquidação de Propina — Dezembro/2026 (12/12/2026)',
    remetente: 'Tesouraria ISPTEC',
    data: '08/12/2026',
    lido: false,
    mensagem:
      'Confirmamos o recebimento da propina referente a Dezembro/2026 (vencimento 12/12/2026) no valor de 54.687,50 Kz. O comprovativo está disponível em Financeiro > Liquidados.',
  },
  {
    id: 'rec-3',
    titulo: 'Calendário de Avaliações — 1.º Semestre',
    remetente: 'Direcção Pedagógica',
    data: '02/12/2026',
    lido: true,
    mensagem:
      'As pautas e datas das frequências parcelares encontram-se publicadas no menu Notas e Frequências.',
  },
];

export function formatKz(value: number): string {
  return value.toLocaleString('pt-PT', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}
