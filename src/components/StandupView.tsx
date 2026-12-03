import React from 'react';
import { CheckCircle2, Clock, Eye } from 'lucide-react';
import { Task } from '../types';
import { MEMBERS } from '../data/seed';
import { MemberAvatar, PriorityIcon } from './badges';

interface StandupViewProps {
  tasks: Task[];
  onSelectTask: (taskId: string) => void;
}

export const StandupView: React.FC<StandupViewProps> = ({ tasks, onSelectTask }) => {
  const sprintTasks = tasks.filter((t) => t.sprintId === 'sprint-24');

  return (
    <div className="h-full overflow-y-auto px-6 py-5">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 max-w-6xl">
        {MEMBERS.map((member) => {
          const mine = sprintTasks.filter((t) => t.assigneeId === member.id);
          const done = mine.filter((t) => t.status === 'done');
          const inProgress = mine.filter((t) => t.status === 'in_progress');
          const inReview = mine.filter((t) => t.status === 'in_review');
          const totalPts = mine.reduce((s, t) => s + t.points, 0);

          const renderList = (
            label: string,
            icon: React.ReactNode,
            items: Task[],
            emptyText: string
          ) => (
            <div>
              <div className="flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                {icon}
                <span>{label}</span>
              </div>
              {items.length === 0 ? (
                <p className="text-[12px] text-slate-400 dark:text-slate-500 pl-5">{emptyText}</p>
              ) : (
                <div className="space-y-1">
                  {items.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => onSelectTask(t.id)}
                      className="w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg text-left hover:bg-slate-100 dark:hover:bg-[#1C202B] transition-colors"
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <PriorityIcon priority={t.priority} />
                        <span className="text-[11px] font-mono text-slate-400">{t.id}</span>
                        <span className="text-[13px] text-slate-800 dark:text-slate-200 truncate">
                          {t.title}
                        </span>
                      </span>
                      <span className="text-[11px] font-mono text-slate-400 shrink-0">
                        {t.points}pt
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          );

          return (
            <div
              key={member.id}
              className="rounded-xl border border-slate-200 dark:border-[#262B38] bg-white dark:bg-[#161922] p-5 space-y-4"
            >
              <div className="flex items-center justify-between pb-3 border-b border-slate-200/70 dark:border-[#262B38]/70">
                <div className="flex items-center gap-3">
                  <MemberAvatar memberId={member.id} size="md" />
                  <div>
                    <h3 className="text-[14.5px] font-semibold text-slate-900 dark:text-white">
                      {member.name}
                    </h3>
                    <p className="text-[12px] text-slate-400">{member.role}</p>
                  </div>
                </div>
                <span className="text-[11.5px] font-mono px-2 py-0.5 rounded-md bg-slate-100 dark:bg-[#0F1117] text-slate-600 dark:text-slate-300">
                  {totalPts} pts assigned
                </span>
              </div>

              <div className="space-y-3.5">
                {renderList(
                  'Completed',
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />,
                  done,
                  'No completed tasks yet.'
                )}
                {renderList(
                  'Working On Today',
                  <Clock className="w-3.5 h-3.5 text-amber-400" />,
                  inProgress,
                  'No active tasks in progress.'
                )}
                {renderList(
                  'Waiting for Review',
                  <Eye className="w-3.5 h-3.5 text-indigo-400" />,
                  inReview,
                  'Nothing awaiting review.'
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
