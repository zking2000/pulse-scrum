import React from 'react';
import {
  Activity,
  BarChart3,
  CheckCircle2,
  Download,
  Inbox,
  Layers,
  Moon,
  RotateCcw,
  Search,
  Sun,
  Users,
} from 'lucide-react';
import { NavSection, TeamId } from '../types';
import { TEAMS } from '../data/seed';

interface SidebarProps {
  activeNav: NavSection;
  onSelectNav: (nav: NavSection) => void;
  selectedTeam: TeamId | 'all';
  onSelectTeam: (team: TeamId | 'all') => void;
  onOpenCommandPalette: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onExportJson: () => void;
  onResetDemo: () => void;
  counts: {
    myTasks: number;
    activeSprint: number;
    backlog: number;
  };
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeNav,
  onSelectNav,
  selectedTeam,
  onSelectTeam,
  onOpenCommandPalette,
  theme,
  onToggleTheme,
  onExportJson,
  onResetDemo,
  counts,
}) => {
  const navItems: { id: NavSection; label: string; icon: React.ReactNode; badge?: number }[] = [
    { id: 'my_tasks', label: 'My Tasks', icon: <CheckCircle2 className="w-4 h-4" />, badge: counts.myTasks },
    { id: 'active_sprint', label: 'Active Sprint', icon: <Layers className="w-4 h-4" />, badge: counts.activeSprint },
    { id: 'backlog', label: 'Backlog', icon: <Inbox className="w-4 h-4" />, badge: counts.backlog },
    { id: 'standup', label: 'Daily Standup', icon: <Users className="w-4 h-4" /> },
    { id: 'analytics', label: 'Analytics', icon: <BarChart3 className="w-4 h-4" /> },
  ];

  return (
    <aside className="w-[232px] shrink-0 h-full flex flex-col border-r border-slate-200 dark:border-[#262B38] bg-white dark:bg-[#12151E] select-none">
      <div className="h-14 px-4 flex items-center justify-between border-b border-slate-200/70 dark:border-[#262B38]/70">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-sm shadow-indigo-500/25">
            <Activity className="w-4 h-4 text-white stroke-[2.25]" />
          </div>
          <span className="font-semibold text-[15px] tracking-tight text-slate-900 dark:text-white">
            Pulse
          </span>
          <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-indigo-500/10 text-indigo-500 dark:text-indigo-400 border border-indigo-500/20">
            SCRUM
          </span>
        </div>
        <button
          onClick={onToggleTheme}
          title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          className="p-1.5 rounded-md text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-[#1C202B] transition-colors"
        >
          {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
      </div>

      <div className="px-3 pt-3 pb-2">
        <button
          onClick={onOpenCommandPalette}
          className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-[13px] text-slate-500 dark:text-slate-400 bg-slate-100/80 dark:bg-[#161922] border border-slate-200 dark:border-[#262B38] hover:border-indigo-500/40 hover:text-slate-700 dark:hover:text-slate-200 transition-all"
        >
          <span className="flex items-center gap-2">
            <Search className="w-3.5 h-3.5" />
            <span>Search or jump...</span>
          </span>
          <kbd className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white dark:bg-[#0F1117] border border-slate-200 dark:border-[#262B38] text-slate-500 dark:text-slate-400">
            ⌘K
          </kbd>
        </button>
      </div>

      <nav className="px-2.5 py-2 space-y-0.5">
        {navItems.map((item) => {
          const isActive = activeNav === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelectNav(item.id)}
              className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-[13px] font-medium transition-all ${
                isActive
                  ? 'bg-indigo-500/12 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 shadow-[inset_0_0_0_1px_rgba(99,102,241,0.22)]'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-[#1C202B] hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <span className={isActive ? 'text-indigo-500 dark:text-indigo-400' : 'opacity-75'}>
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </span>
              {item.badge !== undefined && (
                <span
                  className={`text-[11px] font-mono px-1.5 py-0.5 rounded-md ${
                    isActive
                      ? 'bg-indigo-500/20 text-indigo-600 dark:text-indigo-300'
                      : 'text-slate-400 dark:text-slate-500'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="px-3 pt-5 flex-1 overflow-y-auto">
        <div className="flex items-center justify-between px-2 mb-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            Teams
          </span>
          {selectedTeam !== 'all' && (
            <button
              onClick={() => onSelectTeam('all')}
              className="text-[11px] text-indigo-500 hover:text-indigo-400"
            >
              Clear
            </button>
          )}
        </div>
        <div className="space-y-0.5">
          {TEAMS.map((team) => {
            const active = selectedTeam === team.id;
            return (
              <button
                key={team.id}
                onClick={() => onSelectTeam(active ? 'all' : team.id)}
                className={`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-[13px] transition-colors ${
                  active
                    ? 'bg-slate-100 dark:bg-[#1C202B] text-slate-900 dark:text-white font-medium'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100/70 dark:hover:bg-[#1C202B]/60 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    team.id === 'core'
                      ? 'bg-indigo-500'
                      : team.id === 'growth'
                      ? 'bg-emerald-500'
                      : 'bg-amber-500'
                  }`}
                />
                <span className="truncate">{team.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-3 border-t border-slate-200/70 dark:border-[#262B38]/70 flex items-center justify-between gap-1">
        <button
          onClick={onExportJson}
          title="Export workspace tasks as JSON"
          className="flex-1 flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-md text-[12px] text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-[#1C202B] hover:text-slate-900 dark:hover:text-slate-200 transition-colors"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export</span>
        </button>
        <button
          onClick={onResetDemo}
          title="Reset demo tasks"
          className="flex-1 flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-md text-[12px] text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-[#1C202B] hover:text-slate-900 dark:hover:text-slate-200 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>
    </aside>
  );
};
