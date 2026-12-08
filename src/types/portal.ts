export type TitleStatus = 'PENDENTE' | 'VENCIDA' | 'OK';

export interface FinancialTitle {
  id: string;
  vencimento: string;
  tipo: string;
  situacao: TitleStatus;
  valor: number;
  valorFormatado: string;
  referencia: string;
  entidade: string;
  dataPagamento?: string;
  formaPagamento?: string;
  observacao?: string;
}

export type NavSectionId =
  | 'documentos'
  | 'home-isptec'
  | 'avaliacao'
  | 'financeiro'
  | 'material'
  | 'matricula'
  | 'notas'
  | 'requerimentos'
  | 'recados'
  | 'carteirinha'
  | 'atendimento'
  | 'dados';

export interface StudentProfile {
  nome: string;
  nomeCompleto: string;
  codigo: string;
  email: string;
  login: string;
  perfil: string;
  curso: string;
  turma: string;
  anoLetivo: string;
  avatarUrl: string;
}
