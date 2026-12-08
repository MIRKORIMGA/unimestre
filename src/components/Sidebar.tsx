import React, { useState } from 'react';
import {
  Link2,
  PieChart,
  DollarSign,
  Download,
  FileText,
  BarChart3,
  Table2,
  StickyNote,
  QrCode,
  MessageCircle,
  Contact,
  Home,
  User,
  ArrowLeftRight,
  Power,
  Menu,
} from 'lucide-react';
import { NavSectionId, StudentProfile } from '../types/portal';
import { UnimestreLogo } from './UnimestreLogo';

interface SidebarProps {
  profile: StudentProfile;
  activeSection: NavSectionId;
  onSelectSection: (id: NavSectionId) => void;
  isExpanded: boolean;
  onToggleExpand: () => void;
  onSwitchPeriod: () => void;
  onSignOutClick: () => void;
}

interface NavItem {
  id: NavSectionId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'documentos', label: 'Documentos e Regulamentos', icon: Link2 },
  { id: 'home-isptec', label: 'Home ISPTEC', icon: Link2 },
  { id: 'avaliacao', label: 'Avaliação Institucional', icon: PieChart },
  { id: 'financeiro', label: 'Financeiro', icon: DollarSign },
  { id: 'material', label: 'Material de Apoio', icon: Download },
  { id: 'matricula', label: 'Matrícula Online', icon: FileText },
  { id: 'notas', label: 'Notas e Frequências', icon: BarChart3 },
  { id: 'requerimentos', label: 'Requerimentos', icon: Table2 },
  { id: 'recados', label: 'Recados', icon: StickyNote },
  { id: 'carteirinha', label: 'Carteirinha Digital', icon: QrCode },
  { id: 'atendimento', label: 'Atendimento', icon: MessageCircle },
  { id: 'dados', label: 'Dados Cadastrais', icon: Contact },
];

export function Sidebar({
  profile,
  activeSection,
  onSelectSection,
  isExpanded,
  onToggleExpand,
  onSwitchPeriod,
  onSignOutClick,
}: SidebarProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <>
      {/* Mobile backdrop when drawer is open */}
      {isExpanded && (
        <div
          className="fixed inset-0 z-30 bg-black/35 lg:hidden transition-opacity"
          onClick={onToggleExpand}
          aria-hidden="true"
        />
      )}

      <aside
        aria-label="Navegação Principal"
        className={`fixed top-0 left-0 z-40 h-screen flex flex-col transition-all duration-200 select-none ${
          isExpanded
            ? 'w-[252px] shadow-xl lg:shadow-none'
            : 'w-[54px]'
        }`}
      >
        {/* Top White / Profile Header when expanded, or Gray Hamburger Box when collapsed */}
        {isExpanded ? (
          <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shrink-0">
            {/* Logo row */}
            <div className="h-[52px] px-3 bg-[#e6e6e6] dark:bg-slate-800/90 flex items-center justify-between border-b border-slate-300/70 dark:border-slate-700">
              <div className="scale-[0.82] origin-left">
                <UnimestreLogo />
              </div>
              <button
                type="button"
                onClick={onToggleExpand}
                title="Recolher menu"
                aria-label="Recolher menu lateral"
                className="p-2 rounded text-[#4f27d4] dark:text-indigo-300 hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>

            {/* Student Card matching Screenshot 5 */}
            <div className="px-3.5 pt-3.5 pb-3">
              <div className="flex items-center gap-3">
                <div className="w-[62px] h-[62px] rounded-full overflow-hidden border-2 border-[#4f27d4] shrink-0 bg-indigo-50 dark:bg-slate-800 flex items-center justify-center">
                  {!imgFailed ? (
                    <img
                      src={profile.avatarUrl}
                      alt={`Foto de ${profile.nome}`}
                      referrerPolicy="no-referrer"
                      onError={() => setImgFailed(true)}
                      className="w-full h-full object-cover scale-105"
                    />
                  ) : (
                    <span className="text-lg font-bold text-[#4f27d4] dark:text-indigo-300">
                      {profile.nome.slice(0, 2).toUpperCase()}
                    </span>
                  )}
                </div>
                <div className="min-w-0">
                  <div className="text-[19px] font-medium text-[#4f27d4] dark:text-indigo-300 leading-tight">
                    {profile.nome}
                  </div>
                  <div className="text-[12.5px] text-slate-600 dark:text-slate-400 tabular-nums mt-0.5">
                    Cód.: {profile.codigo}
                  </div>
                </div>
              </div>

              <div className="mt-2.5 space-y-0.5 text-[12.5px] text-[#4f27d4] dark:text-indigo-300">
                <div className="truncate">{profile.email}</div>
                <div>Login: {profile.login}</div>
                <div>{profile.perfil}</div>
              </div>

              {/* Quick 4 purple action buttons */}
              <div className="mt-3 pt-1 flex items-center justify-center gap-5 text-[#4f27d4] dark:text-indigo-300">
                <button
                  type="button"
                  onClick={() => onSelectSection('home-isptec')}
                  title="Página Inicial"
                  aria-label="Página Inicial"
                  className="p-1.5 rounded hover:bg-indigo-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <Home className="w-[18px] h-[18px] fill-current" />
                </button>
                <button
                  type="button"
                  onClick={() => onSelectSection('dados')}
                  title="Perfil do Estudante"
                  aria-label="Perfil do Estudante"
                  className="p-1.5 rounded hover:bg-indigo-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <User className="w-[18px] h-[18px] fill-current" />
                </button>
                <button
                  type="button"
                  onClick={onSwitchPeriod}
                  title="Alternar Ano Letivo"
                  aria-label="Alternar Ano Letivo"
                  className="p-1.5 rounded hover:bg-indigo-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <ArrowLeftRight className="w-[18px] h-[18px]" />
                </button>
                <button
                  type="button"
                  onClick={onSignOutClick}
                  title="Encerrar Sessão"
                  aria-label="Encerrar Sessão"
                  className="p-1.5 rounded hover:bg-indigo-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <Power className="w-[18px] h-[18px]" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="h-[52px] bg-[#e6e6e6] dark:bg-slate-800/90 flex items-center justify-center shrink-0 border-r border-slate-300/60 dark:border-slate-700">
            <button
              type="button"
              onClick={onToggleExpand}
              title="Expandir menu"
              aria-label="Expandir menu lateral"
              className="p-2 rounded text-[#4f27d4] dark:text-indigo-300 hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        )}

        {/* Purple Navigation List */}
        <nav className="flex-1 bg-[#4f27d4] dark:bg-[#371c9c] overflow-y-auto py-2">
          <ul className="space-y-0.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectSection(item.id);
                      if (window.innerWidth < 1024 && isExpanded) {
                        onToggleExpand();
                      }
                    }}
                    title={item.label}
                    className={`w-full flex items-center transition-colors cursor-pointer ${
                      isExpanded
                        ? 'px-4 py-3 gap-3.5 text-left text-[13.5px]'
                        : 'py-3.5 justify-center'
                    } ${
                      isActive
                        ? 'bg-white/15 text-white font-semibold'
                        : 'text-white/95 hover:bg-white/10'
                    }`}
                  >
                    <Icon className="w-[18px] h-[18px] shrink-0" />
                    {isExpanded && (
                      <span className="leading-snug">{item.label}</span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>
    </>
  );
}
