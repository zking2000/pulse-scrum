import React, { useMemo, useState } from 'react';
import { BarChart3, Inbox, Layers, Moon, Plus, Search, Users } from 'lucide-react';
import { NavSection, Task } from '../types';
import { PriorityIcon, STATUS_CONFIG } from './badges';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  tasks: Task[];
  onSelectTask: (taskId: string) => void;
  onOpenNewTask: () => void;
  onSelectNav: (nav: NavSection) => void;
  onToggleTheme: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  tasks,
  onSelectTask,
  onOpenNewTask,
  onSelectNav,
  onToggleTheme,
}) => {
  const [query, setQuery] = useState('');

  const filteredTasks = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return tasks.slice(0, 6);
    return tasks
      .filter(
        (t) =>
          t.id.toLowerCase().includes(q) ||
          t.title.toLowerCase().includes(q) ||
          t.label.toLowerCase().includes(q)
      )
      .slice(0, 8);
  }, [query, tasks]);

  if (!open) return null;

  const actions = [
    {
      label: 'Create New Task',
      shortcut: 'C',
      icon: <Plus className="w-4 h-4 text-indigo-400" />,
      run: () => {
        onClose();
        onOpenNewTask();
      },
    },
    {
      label: 'Go to Active Sprint',
      icon: <Layers className="w-4 h-4 text-slate-400" />,
      run: () => {
        onSelectNav('active_sprint');
        onClose();
      },
    },
    {
      label: 'Go to Backlog',
      icon: <Inbox className="w-4 h-4 text-slate-400" />,
      run: () => {
        onSelectNav('backlog');
        onClose();
      },
    },
    {
      label: 'Go to Daily Standup',
      icon: <Users className="w-4 h-4 text-slate-400" />,
      run: () => {
        onSelectNav('standup');
        onClose();
      },
    },
    {
      label: 'Go to Analytics',
      icon: <BarChart3 className="w-4 h-4 text-slate-400" />,
      run: () => {
        onSelectNav('analytics');
        onClose();
      },
    },
    {
      label: 'Toggle Dark / Light Theme',
      icon: <Moon className="w-4 h-4 text-slate-400" />,
      run: () => {
        onToggleTheme();
        onClose();
      },
    },
  ].filter((a) => !query.trim() || a.label.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[14vh] px-4">
      <div onClick={onClose} className="fixed inset-0 bg-black/55 backdrop-blur-[2px]" />
      <div className="relative z-10 w-full max-w-[560px] rounded-2xl bg-white dark:bg-[#161922] border border-slate-200 dark:border-[#2C3242] shadow-2xl overflow-hidden animate-fade-in-scale">
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200 dark:border-[#262B38]">
          <Search className="w-4 h-4 text-slate-400" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tasks by ID, title, label, or run a command..."
            className="flex-1 bg-transparent text-[14px] text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
          />
          <kbd className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-100 dark:bg-[#0F1117] border border-slate-200 dark:border-[#262B38] text-slate-400">
            ESC
          </kbd>
        </div>

        <div className="max-h-[380px] overflow-y-auto p-2 space-y-3">
          {actions.length > 0 && (
            <div>
              <div className="px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-wider text-slate-400">
                Quick Actions
              </div>
              {actions.map((action) => (
                <button
                  key={action.label}
                  onClick={action.run}
                  className="w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-[13px] text-slate-700 dark:text-slate-200 hover:bg-indigo-500/12 hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors"
                >
                  <span className="flex items-center gap-2.5">
                    {action.icon}
                    <span>{action.label}</span>
                  </span>
                  {action.shortcut && (
                    <kbd className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-100 dark:bg-[#0F1117] border border-slate-200 dark:border-[#262B38] text-slate-400">
                      {action.shortcut}
                    </kbd>
                  )}
                </button>
              ))}
            </div>
          )}

          <div>
            <div className="px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-wider text-slate-400">
              Tasks ({filteredTasks.length})
            </div>
            {filteredTasks.length === 0 ? (
              <div className="px-3 py-4 text-[12.5px] text-slate-400 text-center">
                No matching tasks found.
              </div>
            ) : (
              filteredTasks.map((task) => (
                <button
                  key={task.id}
                  onClick={() => {
                    onSelectTask(task.id);
                    onClose();
                  }}
                  className="w-full flex items-center justify-between gap-3 px-2.5 py-2 rounded-lg text-left hover:bg-slate-100 dark:hover:bg-[#1C202B] transition-colors"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <PriorityIcon priority={task.priority} />
                    <span className="text-[11px] font-mono text-slate-400 shrink-0">{task.id}</span>
                    <span className="text-[13px] text-slate-800 dark:text-slate-100 truncate">
                      {task.title}
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-400 shrink-0">
                    {STATUS_CONFIG[task.status].label}
                  </span>
                </button>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
