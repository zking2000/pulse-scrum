import React from 'react';
import { Task } from '../types';
import { SPRINT_META } from '../data/seed';
import { MemberAvatar, STATUS_CONFIG } from './badges';

interface TimelineViewProps {
  tasks: Task[];
  selectedTaskId: string | null;
  onSelectTask: (taskId: string) => void;
}

export const TimelineView: React.FC<TimelineViewProps> = ({
  tasks,
  selectedTaskId,
  onSelectTask,
}) => {
  const days = Array.from({ length: SPRINT_META.totalDays }, (_, i) => i + 1);

  return (
    <div className="h-full overflow-auto px-6 py-5">
      <div className="min-w-[860px] rounded-xl border border-slate-200 dark:border-[#262B38] bg-white dark:bg-[#161922] overflow-hidden">
        <div className="grid grid-cols-[260px_1fr] border-b border-slate-200 dark:border-[#262B38] bg-slate-50 dark:bg-[#12151E]">
          <div className="px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Sprint Task
          </div>
          <div
            className="grid divide-x divide-slate-200/60 dark:divide-[#262B38]/60"
            style={{ gridTemplateColumns: 'repeat(14, minmax(0, 1fr))' }}
          >
            {days.map((d) => (
              <div
                key={d}
                className={`py-2.5 text-center text-[11px] font-mono ${
                  d === SPRINT_META.currentDay
                    ? 'bg-indigo-500/15 text-indigo-500 dark:text-indigo-300 font-semibold'
                    : 'text-slate-400 dark:text-slate-500'
                }`}
              >
                D{d}
              </div>
            ))}
          </div>
        </div>

        <div className="divide-y divide-slate-200/70 dark:divide-[#262B38]/70">
          {tasks.map((task) => {
            const cfg = STATUS_CONFIG[task.status];
            const leftPct = ((task.startDay - 1) / SPRINT_META.totalDays) * 100;
            const widthPct = (task.durationDays / SPRINT_META.totalDays) * 100;
            const todayPct = ((SPRINT_META.currentDay - 0.5) / SPRINT_META.totalDays) * 100;

            return (
              <div
                key={task.id}
                onClick={() => onSelectTask(task.id)}
                className={`grid grid-cols-[260px_1fr] items-center cursor-pointer transition-colors ${
                  selectedTaskId === task.id
                    ? 'bg-indigo-500/10'
                    : 'hover:bg-slate-50 dark:hover:bg-[#1C202B]/70'
                }`}
              >
                <div className="px-4 py-3 flex items-center gap-2.5 min-w-0 border-r border-slate-200/70 dark:border-[#262B38]/70">
                  <MemberAvatar memberId={task.assigneeId} size="xs" />
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono text-slate-400">{task.id}</div>
                    <div className="text-[12.5px] font-medium text-slate-800 dark:text-slate-100 truncate">
                      {task.title}
                    </div>
                  </div>
                </div>

                <div className="relative h-12 flex items-center">
                  <div
                    className="absolute top-0 bottom-0 w-px bg-indigo-500/60 pointer-events-none"
                    style={{ left: `${todayPct}%` }}
                  />
                  <div
                    style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                    className={`absolute h-6 rounded-md ${cfg.bar} bg-opacity-85 px-2 flex items-center justify-between text-[11px] font-medium text-white shadow-sm overflow-hidden`}
                  >
                    <span className="truncate">{task.label}</span>
                    <span className="font-mono text-[10px] opacity-90 ml-1">{task.points}pt</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
