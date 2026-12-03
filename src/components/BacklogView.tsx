import React from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { SprintId, Task } from '../types';
import { LABEL_STYLES, MemberAvatar, PriorityIcon, STATUS_CONFIG } from './badges';

interface BacklogViewProps {
  tasks: Task[];
  onSelectTask: (taskId: string) => void;
  onMoveSprint: (taskId: string, sprintId: SprintId) => void;
}

export const BacklogView: React.FC<BacklogViewProps> = ({
  tasks,
  onSelectTask,
  onMoveSprint,
}) => {
  const sprintTasks = tasks.filter((t) => t.sprintId === 'sprint-24');
  const backlogTasks = tasks.filter((t) => t.sprintId === 'backlog');

  const sprintPts = sprintTasks.reduce((s, t) => s + t.points, 0);
  const backlogPts = backlogTasks.reduce((s, t) => s + t.points, 0);

  const renderSection = (
    title: string,
    subtitle: string,
    items: Task[],
    pts: number,
    targetSprint: SprintId,
    actionLabel: string
  ) => (
    <section className="space-y-2.5">
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-2.5">
          <h2 className="text-[14px] font-semibold text-slate-900 dark:text-white">{title}</h2>
          <span className="text-[12px] text-slate-400">{subtitle}</span>
        </div>
        <span className="text-[12px] font-mono px-2 py-0.5 rounded-md bg-slate-100 dark:bg-[#161922] border border-slate-200 dark:border-[#262B38] text-slate-600 dark:text-slate-300">
          {items.length} tasks · {pts} pts
        </span>
      </div>

      <div className="rounded-xl border border-slate-200 dark:border-[#262B38] bg-white dark:bg-[#161922] divide-y divide-slate-200/70 dark:divide-[#262B38]/70 overflow-hidden">
        {items.length === 0 ? (
          <div className="px-4 py-8 text-center text-[13px] text-slate-400">
            No tasks here yet.
          </div>
        ) : (
          items.map((task) => (
            <div
              key={task.id}
              onClick={() => onSelectTask(task.id)}
              className="flex items-center justify-between gap-4 px-4 py-2.5 hover:bg-slate-50 dark:hover:bg-[#1C202B] cursor-pointer transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <PriorityIcon priority={task.priority} />
                <span className="text-[11.5px] font-mono text-slate-400 w-16 shrink-0">
                  {task.id}
                </span>
                <span className="text-[13.5px] font-medium text-slate-800 dark:text-slate-100 truncate">
                  {task.title}
                </span>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <span
                  className={`text-[11px] font-medium px-2 py-0.5 rounded-md border ${LABEL_STYLES[task.label]}`}
                >
                  {task.label}
                </span>
                <span className="text-[11px] text-slate-400 hidden sm:inline">
                  {STATUS_CONFIG[task.status].label}
                </span>
                <span className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-slate-100 dark:bg-[#0F1117] text-slate-600 dark:text-slate-300">
                  {task.points}pt
                </span>
                <MemberAvatar memberId={task.assigneeId} size="xs" />
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onMoveSprint(task.id, targetSprint);
                  }}
                  className="flex items-center gap-1 text-[11.5px] font-medium px-2.5 py-1 rounded-md bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 hover:bg-indigo-500 hover:text-white transition-colors"
                >
                  {targetSprint === 'sprint-24' ? (
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  ) : (
                    <ArrowDownRight className="w-3.5 h-3.5" />
                  )}
                  <span>{actionLabel}</span>
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );

  return (
    <div className="h-full overflow-y-auto px-6 py-5 space-y-7 max-w-6xl">
      {renderSection(
        'Sprint 24 · Active',
        'Current 2-week cycle',
        sprintTasks,
        sprintPts,
        'backlog',
        'To Backlog'
      )}
      {renderSection(
        'Product Backlog',
        'Ready for next sprint planning',
        backlogTasks,
        backlogPts,
        'sprint-24',
        'Add to Sprint 24'
      )}
    </div>
  );
};
