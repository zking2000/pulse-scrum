import React, { useState } from 'react';
import { CheckSquare, MessageSquare, Plus } from 'lucide-react';
import { Status, Task } from '../types';
import { SPRINT_META } from '../data/seed';
import { LABEL_STYLES, MemberAvatar, PriorityIcon, STATUS_CONFIG } from './badges';

interface KanbanBoardProps {
  tasks: Task[];
  selectedTaskId: string | null;
  onSelectTask: (taskId: string) => void;
  onMoveTask: (taskId: string, newStatus: Status) => void;
  onQuickCreate: (title: string, status: Status) => void;
}

const COLUMNS: Status[] = ['todo', 'in_progress', 'in_review', 'done'];

export const KanbanBoard: React.FC<KanbanBoardProps> = ({
  tasks,
  selectedTaskId,
  onSelectTask,
  onMoveTask,
  onQuickCreate,
}) => {
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [dragOverCol, setDragOverCol] = useState<Status | null>(null);
  const [addingCol, setAddingCol] = useState<Status | null>(null);
  const [draftTitle, setDraftTitle] = useState('');

  const handleQuickSubmit = (status: Status) => {
    const trimmed = draftTitle.trim();
    if (trimmed) {
      onQuickCreate(trimmed, status);
    }
    setDraftTitle('');
    setAddingCol(null);
  };

  return (
    <div className="h-full overflow-x-auto px-6 py-5">
      <div className="grid grid-cols-4 gap-4 min-w-[960px] h-full items-start">
        {COLUMNS.map((status) => {
          const colTasks = tasks.filter((t) => t.status === status);
          const cfg = STATUS_CONFIG[status];
          const isWipCol = status === 'in_progress';
          const wipLimit = SPRINT_META.wipLimitInProgress;
          const wipExceeded = isWipCol && colTasks.length > wipLimit;
          const isDropTarget = dragOverCol === status;

          return (
            <div
              key={status}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOverCol(status);
              }}
              onDragLeave={() => {
                if (dragOverCol === status) setDragOverCol(null);
              }}
              onDrop={(e) => {
                e.preventDefault();
                const id = e.dataTransfer.getData('text/plain') || draggedId;
                if (id) onMoveTask(id, status);
                setDraggedId(null);
                setDragOverCol(null);
              }}
              className={`flex flex-col rounded-xl p-2 transition-colors min-h-[420px] ${
                isDropTarget
                  ? 'bg-indigo-500/8 ring-1 ring-indigo-500/40'
                  : 'bg-slate-100/50 dark:bg-transparent'
              }`}
            >
              <div className="flex items-center justify-between px-2 py-2 mb-2">
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${cfg.dot}`} />
                  <h2 className="text-[13px] font-semibold text-slate-800 dark:text-slate-100">
                    {cfg.label}
                  </h2>
                  <span className="text-[12px] font-mono text-slate-400 dark:text-slate-500">
                    {isWipCol ? `(${colTasks.length}/${wipLimit})` : `(${colTasks.length})`}
                  </span>
                </div>

                {isWipCol && (
                  <span
                    className={`text-[10px] font-medium px-2 py-0.5 rounded-full border ${
                      wipExceeded
                        ? 'bg-rose-500/15 text-rose-500 dark:text-rose-300 border-rose-500/30'
                        : 'bg-amber-500/10 text-amber-600 dark:text-amber-300 border-amber-500/20'
                    }`}
                  >
                    {wipExceeded ? 'WIP Exceeded' : 'WIP limit'}
                  </span>
                )}
              </div>

              <div className="space-y-2.5 flex-1">
                {colTasks.map((task) => {
                  const isSelected = selectedTaskId === task.id;
                  const doneSubs = task.subtasks.filter((s) => s.done).length;
                  return (
                    <div
                      key={task.id}
                      draggable
                      onDragStart={(e) => {
                        setDraggedId(task.id);
                        e.dataTransfer.setData('text/plain', task.id);
                        e.dataTransfer.effectAllowed = 'move';
                      }}
                      onDragEnd={() => {
                        setDraggedId(null);
                        setDragOverCol(null);
                      }}
                      onClick={() => onSelectTask(task.id)}
                      className={`group cursor-pointer rounded-xl p-3.5 border transition-all select-none ${
                        isSelected
                          ? 'bg-white dark:bg-[#1C202B] border-indigo-500/70 ring-2 ring-indigo-500/20 shadow-md'
                          : 'bg-white dark:bg-[#161922] border-slate-200 dark:border-[#262B38] hover:border-indigo-500/40 dark:hover:border-slate-600 hover:-translate-y-[1px] hover:shadow-md dark:hover:shadow-black/30'
                      } ${draggedId === task.id ? 'opacity-40 scale-[0.98]' : ''}`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500 group-hover:text-indigo-500 dark:group-hover:text-indigo-400 transition-colors">
                          {task.id}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <PriorityIcon priority={task.priority} />
                          <span className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-slate-100 dark:bg-[#1C202B] text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-[#2C3242]">
                            {task.points}pt
                          </span>
                        </div>
                      </div>

                      <h3 className="text-[13.5px] font-medium leading-snug text-slate-800 dark:text-slate-100 mb-3">
                        {task.title}
                      </h3>

                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            className={`text-[11px] font-medium px-2 py-0.5 rounded-md border ${LABEL_STYLES[task.label]}`}
                          >
                            {task.label}
                          </span>
                          {task.subtasks.length > 0 && (
                            <span className="flex items-center gap-1 text-[11px] font-mono text-slate-400 dark:text-slate-500">
                              <CheckSquare className="w-3 h-3" />
                              {doneSubs}/{task.subtasks.length}
                            </span>
                          )}
                          {task.comments.length > 0 && (
                            <span className="flex items-center gap-1 text-[11px] font-mono text-slate-400 dark:text-slate-500">
                              <MessageSquare className="w-3 h-3" />
                              {task.comments.length}
                            </span>
                          )}
                        </div>
                        <MemberAvatar memberId={task.assigneeId} size="sm" />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-2.5">
                {addingCol === status ? (
                  <div className="rounded-xl p-2.5 bg-white dark:bg-[#161922] border border-indigo-500/60 shadow-sm">
                    <input
                      autoFocus
                      value={draftTitle}
                      onChange={(e) => setDraftTitle(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleQuickSubmit(status);
                        if (e.key === 'Escape') {
                          setAddingCol(null);
                          setDraftTitle('');
                        }
                      }}
                      onBlur={() => handleQuickSubmit(status)}
                      placeholder="Task title... (Enter to save)"
                      className="w-full bg-transparent text-[13px] text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none"
                    />
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      setAddingCol(status);
                      setDraftTitle('');
                    }}
                    className="w-full flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-[12.5px] text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-200/50 dark:hover:bg-[#161922] transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add task...</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
