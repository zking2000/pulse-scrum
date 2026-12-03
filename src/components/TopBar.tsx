import React from 'react';
import { CalendarRange, KanbanSquare, List, Plus } from 'lucide-react';
import { NavSection, QuickFilter, Task, ViewMode } from '../types';
import { MEMBERS, SPRINT_META } from '../data/seed';

interface TopBarProps {
  activeNav: NavSection;
  viewMode: ViewMode;
  onChangeViewMode: (mode: ViewMode) => void;
  quickFilter: QuickFilter;
  onChangeQuickFilter: (filter: QuickFilter) => void;
  onOpenNewTask: () => void;
  sprintTasks: Task[];
}

export const TopBar: React.FC<TopBarProps> = ({
  activeNav,
  viewMode,
  onChangeViewMode,
  quickFilter,
  onChangeQuickFilter,
  onOpenNewTask,
  sprintTasks,
}) => {
  const totalPoints = sprintTasks.reduce((sum, t) => sum + t.points, 0);
  const donePoints = sprintTasks
    .filter((t) => t.status === 'done')
    .reduce((sum, t) => sum + t.points, 0);
  const pct = totalPoints > 0 ? Math.round((donePoints / totalPoints) * 100) : 0;

  const headingMap: Record<NavSection, { title: string; badge?: string }> = {
    active_sprint: {
      title: `${SPRINT_META.name} · ${SPRINT_META.subtitle}`,
      badge: `${SPRINT_META.daysLeft}d left`,
    },
    my_tasks: { title: 'My Tasks', badge: 'Alex Chen' },
    backlog: { title: 'Product Backlog', badge: 'Planning' },
    standup: { title: 'Daily Standup', badge: 'Today' },
    analytics: { title: 'Sprint Analytics', badge: SPRINT_META.name },
  };

  const heading = headingMap[activeNav];

  return (
    <header className="shrink-0 border-b border-slate-200 dark:border-[#262B38] bg-white/80 dark:bg-[#0F1117]/90 backdrop-blur-md px-6 py-3.5">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <h1 className="text-[19px] font-semibold tracking-tight text-slate-900 dark:text-white truncate">
            {heading.title}
          </h1>
          {heading.badge && (
            <span className="shrink-0 text-[11px] font-medium px-2 py-0.5 rounded-full bg-amber-500/12 text-amber-600 dark:text-amber-300 border border-amber-500/20">
              {heading.badge}
            </span>
          )}
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden sm:flex items-center -space-x-2">
            {MEMBERS.map((m) => (
              <div
                key={m.id}
                title={`${m.name} · ${m.role}`}
                className={`w-7 h-7 rounded-full bg-gradient-to-br ${m.gradient} flex items-center justify-center text-[10px] font-semibold text-white ring-2 ring-white dark:ring-[#0F1117]`}
              >
                {m.initials}
              </div>
            ))}
          </div>

          <button
            onClick={onOpenNewTask}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-500 hover:bg-indigo-600 active:bg-indigo-700 text-white text-[13px] font-medium shadow-sm shadow-indigo-500/25 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>New Task</span>
            <kbd className="ml-1 text-[10px] font-mono px-1.5 py-0.2 rounded bg-white/15 text-indigo-100">
              C
            </kbd>
          </button>
        </div>
      </div>

      {activeNav === 'active_sprint' && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3.5">
            <div className="flex items-center gap-2.5">
              <svg width="112" height="26" viewBox="0 0 112 26" className="overflow-visible">
                <defs>
                  <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10B981" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#6366F1" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                <line
                  x1="2"
                  y1="4"
                  x2="110"
                  y2="23"
                  stroke="currentColor"
                  className="text-slate-300 dark:text-slate-700"
                  strokeDasharray="2 2"
                  strokeWidth="1"
                />
                <path
                  d="M2,4 L22,6 L42,10 L62,11 L82,15 L110,22 L110,25 L2,25 Z"
                  fill="url(#sparkFill)"
                />
                <path
                  d="M2,4 L22,6 L42,10 L62,11 L82,15"
                  fill="none"
                  stroke="#34D399"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
                <path
                  d="M82,15 L110,22"
                  fill="none"
                  stroke="#818CF8"
                  strokeWidth="1.75"
                  strokeDasharray="3 2"
                  strokeLinecap="round"
                />
                <circle cx="82" cy="15" r="2.8" fill="#FFFFFF" stroke="#6366F1" strokeWidth="1.5" />
              </svg>
              <div className="text-[12px] leading-tight">
                <span className="font-semibold text-emerald-500 dark:text-emerald-400">{pct}%</span>
                <span className="text-slate-400 dark:text-slate-500 mx-1">·</span>
                <span className="font-mono text-slate-600 dark:text-slate-300">
                  {donePoints}/{totalPoints} pts
                </span>
              </div>
            </div>

            <div className="h-4 w-px bg-slate-200 dark:bg-[#262B38] hidden md:block" />

            <div className="flex items-center gap-1 p-0.5 rounded-lg bg-slate-100 dark:bg-[#161922] border border-slate-200 dark:border-[#262B38]">
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'my_issues', label: 'My Issues' },
                  { id: 'high_priority', label: 'High Priority' },
                  { id: 'bugs', label: 'Bugs' },
                ] as { id: QuickFilter; label: string }[]
              ).map((f) => (
                <button
                  key={f.id}
                  onClick={() => onChangeQuickFilter(f.id)}
                  className={`px-2.5 py-1 rounded-md text-[12px] font-medium transition-all ${
                    quickFilter === f.id
                      ? 'bg-white dark:bg-[#262B38] text-slate-900 dark:text-white shadow-sm'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-0.5 p-0.5 rounded-lg bg-slate-100 dark:bg-[#161922] border border-slate-200 dark:border-[#262B38]">
            {(
              [
                { id: 'board', label: 'Board', icon: <KanbanSquare className="w-3.5 h-3.5" /> },
                { id: 'list', label: 'List', icon: <List className="w-3.5 h-3.5" /> },
                { id: 'timeline', label: 'Timeline', icon: <CalendarRange className="w-3.5 h-3.5" /> },
              ] as { id: ViewMode; label: string; icon: React.ReactNode }[]
            ).map((v) => (
              <button
                key={v.id}
                onClick={() => onChangeViewMode(v.id)}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[12px] font-medium transition-all ${
                  viewMode === v.id
                    ? 'bg-white dark:bg-[#262B38] text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                {v.icon}
                <span>{v.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
