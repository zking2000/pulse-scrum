import React from 'react';
import { CheckSquare } from 'lucide-react';
import { Status, Task } from '../types';
import { LABEL_STYLES, MemberAvatar, PriorityIcon, STATUS_CONFIG } from './badges';

interface ListViewProps {
  tasks: Task[];
  selectedTaskId: string | null;
  onSelectTask: (taskId: string) => void;
  onMoveTask: (taskId: string, newStatus: Status) => void;
}

const GROUPS: Status[] = ['in_progress', 'in_review', 'todo', 'done'];

export const ListView: React.FC<ListViewProps> = ({
  tasks,
  selectedTaskId,
  onSelectTask,
  onMoveTask,
}) => {
  return (
    <div className="h-full overflow-y-auto px-6 py-5 space-y-6">
      {GROUPS.map((status) => {
        const groupTasks = tasks.filter((t) => t.status === status);
        if (groupTasks.length === 0) return null;
        const cfg = STATUS_CONFIG[status];

        return (
          <section key={status}>
            <div className="flex items-center gap-2 mb-2 px-2">
              <span className={`w-2 h-2 rounded-full ${cfg.dot}`} />
              <h3 className="text-[12.5px] font-semibold text-slate-700 dark:text-slate-200">
                {cfg.label}
              </h3>
              <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500">
                {groupTasks.length}
              </span>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-[#262B38] bg-white dark:bg-[#161922] divide-y divide-slate-200/70 dark:divide-[#262B38]/70 overflow-hidden">
              {groupTasks.map((task) => {
                const isSelected = selectedTaskId === task.id;
                const doneSubs = task.subtasks.filter((s) => s.done).length;
                return (
                  <div
                    key={task.id}
                    onClick={() => onSelectTask(task.id)}
                    className={`flex items-center justify-between gap-4 px-4 py-2.5 cursor-pointer transition-colors ${
                      isSelected
                        ? 'bg-indigo-500/10'
                        : 'hover:bg-slate-50 dark:hover:bg-[#1C202B]'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <PriorityIcon priority={task.priority} />
                      <span className="text-[11.5px] font-mono text-slate-400 dark:text-slate-500 shrink-0 w-16">
                        {task.id}
                      </span>
                      <span className="text-[13.5px] font-medium text-slate-800 dark:text-slate-100 truncate">
                        {task.title}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      {task.subtasks.length > 0 && (
                        <span className="hidden sm:flex items-center gap-1 text-[11px] font-mono text-slate-400">
                          <CheckSquare className="w-3 h-3" />
                          {doneSubs}/{task.subtasks.length}
                        </span>
                      )}
                      <span
                        className={`text-[11px] font-medium px-2 py-0.5 rounded-md border ${LABEL_STYLES[task.label]}`}
                      >
                        {task.label}
                      </span>
                      <select
                        value={task.status}
                        onClick={(e) => e.stopPropagation()}
                        onChange={(e) => onMoveTask(task.id, e.target.value as Status)}
                        className="text-[11.5px] rounded-md px-2 py-1 bg-slate-100 dark:bg-[#0F1117] border border-slate-200 dark:border-[#262B38] text-slate-700 dark:text-slate-300 focus:outline-none focus:border-indigo-500"
                      >
                        <option value="todo">To Do</option>
                        <option value="in_progress">In Progress</option>
                        <option value="in_review">In Review</option>
                        <option value="done">Done</option>
                      </select>
                      <span className="text-[11px] font-mono w-9 text-center px-1.5 py-0.5 rounded bg-slate-100 dark:bg-[#1C202B] text-slate-600 dark:text-slate-300">
                        {task.points}pt
                      </span>
                      <MemberAvatar memberId={task.assigneeId} size="xs" />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
};
