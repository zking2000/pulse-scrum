import React, { useState } from 'react';
import { Check, Copy, Plus, Send, Trash2, X } from 'lucide-react';
import { Priority, SprintId, Status, Task, TaskLabel } from '../types';
import { CURRENT_USER_ID, MEMBERS } from '../data/seed';
import {
  getMember,
  LABEL_STYLES,
  MemberAvatar,
  PRIORITY_CONFIG,
  STATUS_CONFIG,
} from './badges';

interface TaskDrawerProps {
  task: Task | null;
  onClose: () => void;
  onUpdate: (taskId: string, patch: Partial<Task>) => void;
  onDelete: (taskId: string) => void;
  onToast: (msg: string) => void;
}

const LABELS: TaskLabel[] = ['Frontend', 'Backend', 'API', 'Design', 'Bug', 'Infra'];
const POINTS = [1, 2, 3, 5, 8, 13];

export const TaskDrawer: React.FC<TaskDrawerProps> = ({
  task,
  onClose,
  onUpdate,
  onDelete,
  onToast,
}) => {
  const [newSubtask, setNewSubtask] = useState('');
  const [newComment, setNewComment] = useState('');

  if (!task) return null;

  const doneCount = task.subtasks.filter((s) => s.done).length;
  const subPct = task.subtasks.length > 0 ? Math.round((doneCount / task.subtasks.length) * 100) : 0;

  const handleToggleSubtask = (subId: string) => {
    onUpdate(task.id, {
      subtasks: task.subtasks.map((s) => (s.id === subId ? { ...s, done: !s.done } : s)),
    });
  };

  const handleAddSubtask = () => {
    const trimmed = newSubtask.trim();
    if (!trimmed) return;
    onUpdate(task.id, {
      subtasks: [...task.subtasks, { id: `st-${Date.now()}`, title: trimmed, done: false }],
    });
    setNewSubtask('');
  };

  const handleAddComment = () => {
    const trimmed = newComment.trim();
    if (!trimmed) return;
    onUpdate(task.id, {
      comments: [
        ...task.comments,
        {
          id: `cm-${Date.now()}`,
          authorId: CURRENT_USER_ID,
          text: trimmed,
          createdAt: 'Just now',
        },
      ],
    });
    setNewComment('');
  };

  const handleCopyId = () => {
    navigator.clipboard?.writeText(task.id);
    onToast(`Copied ${task.id}`);
  };

  return (
    <div className="fixed inset-0 z-40 flex justify-end">
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/45 backdrop-blur-[1px] transition-opacity"
      />

      <div className="relative z-50 w-full max-w-[600px] h-full bg-white dark:bg-[#131620] border-l border-slate-200 dark:border-[#262B38] shadow-2xl flex flex-col animate-slide-in-right">
        <div className="h-14 px-6 flex items-center justify-between border-b border-slate-200 dark:border-[#262B38] shrink-0">
          <div className="flex items-center gap-2 text-[13px]">
            <span className="text-slate-400 dark:text-slate-500">
              {task.sprintId === 'sprint-24' ? 'Sprint 24' : 'Backlog'}
            </span>
            <span className="text-slate-300 dark:text-slate-600">/</span>
            <span className="font-mono font-medium text-slate-700 dark:text-slate-200">
              {task.id}
            </span>
            <button
              onClick={handleCopyId}
              title="Copy issue ID"
              className="p-1 rounded text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#1C202B] transition-colors"
            >
              <Copy className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => {
                onDelete(task.id);
                onClose();
              }}
              title="Delete task"
              className="p-1.5 rounded-md text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              title="Close (Esc)"
              className="p-1.5 rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#1C202B] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          <input
            value={task.title}
            onChange={(e) => onUpdate(task.id, { title: e.target.value })}
            className="w-full text-[22px] font-semibold tracking-tight bg-transparent text-slate-900 dark:text-white focus:outline-none border-b border-transparent focus:border-indigo-500/50 pb-1"
          />

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-[#161922] border border-slate-200/80 dark:border-[#262B38]">
            <div>
              <label className="block text-[10.5px] font-medium text-slate-400 mb-1">Status</label>
              <select
                value={task.status}
                onChange={(e) => onUpdate(task.id, { status: e.target.value as Status })}
                className={`w-full text-[12px] font-medium px-2 py-1 rounded-lg border focus:outline-none cursor-pointer ${STATUS_CONFIG[task.status].pill}`}
              >
                <option value="todo">To Do</option>
                <option value="in_progress">In Progress</option>
                <option value="in_review">In Review</option>
                <option value="done">Done</option>
              </select>
            </div>

            <div>
              <label className="block text-[10.5px] font-medium text-slate-400 mb-1">Priority</label>
              <select
                value={task.priority}
                onChange={(e) => onUpdate(task.id, { priority: e.target.value as Priority })}
                className={`w-full text-[12px] font-medium px-2 py-1 rounded-lg border focus:outline-none cursor-pointer ${PRIORITY_CONFIG[task.priority].pill}`}
              >
                <option value="urgent">Urgent</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </div>

            <div>
              <label className="block text-[10.5px] font-medium text-slate-400 mb-1">Points</label>
              <select
                value={task.points}
                onChange={(e) => onUpdate(task.id, { points: Number(e.target.value) })}
                className="w-full text-[12px] font-mono px-2 py-1 rounded-lg border bg-white dark:bg-[#1C202B] border-slate-200 dark:border-[#2C3242] text-slate-700 dark:text-slate-200 focus:outline-none cursor-pointer"
              >
                {POINTS.map((p) => (
                  <option key={p} value={p}>
                    {p} pt
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10.5px] font-medium text-slate-400 mb-1">Assignee</label>
              <select
                value={task.assigneeId}
                onChange={(e) => onUpdate(task.id, { assigneeId: e.target.value })}
                className="w-full text-[12px] px-2 py-1 rounded-lg border bg-white dark:bg-[#1C202B] border-slate-200 dark:border-[#2C3242] text-slate-700 dark:text-slate-200 focus:outline-none cursor-pointer"
              >
                {MEMBERS.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10.5px] font-medium text-slate-400 mb-1">Label</label>
              <select
                value={task.label}
                onChange={(e) => onUpdate(task.id, { label: e.target.value as TaskLabel })}
                className={`w-full text-[12px] font-medium px-2 py-1 rounded-lg border focus:outline-none cursor-pointer ${LABEL_STYLES[task.label]}`}
              >
                {LABELS.map((l) => (
                  <option key={l} value={l}>
                    {l}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex items-center justify-between text-[12px]">
            <span className="text-slate-500 dark:text-slate-400">Sprint Placement</span>
            <div className="flex items-center gap-1 p-0.5 rounded-lg bg-slate-100 dark:bg-[#161922] border border-slate-200 dark:border-[#262B38]">
              {(['sprint-24', 'backlog'] as SprintId[]).map((sid) => (
                <button
                  key={sid}
                  onClick={() => onUpdate(task.id, { sprintId: sid })}
                  className={`px-2.5 py-1 rounded-md font-medium transition-colors ${
                    task.sprintId === sid
                      ? 'bg-indigo-500 text-white'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {sid === 'sprint-24' ? 'Sprint 24' : 'Backlog'}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-[12.5px] font-semibold text-slate-700 dark:text-slate-300 mb-2">
              Description
            </h4>
            <textarea
              value={task.description}
              onChange={(e) => onUpdate(task.id, { description: e.target.value })}
              rows={3}
              placeholder="Add acceptance criteria, technical notes, or links..."
              className="w-full rounded-xl p-3 text-[13.5px] leading-relaxed bg-slate-50 dark:bg-[#161922] border border-slate-200 dark:border-[#262B38] text-slate-800 dark:text-slate-200 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500/60 resize-none"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-[12.5px] font-semibold text-slate-700 dark:text-slate-300">
                Subtasks ({doneCount}/{task.subtasks.length})
              </h4>
              <span className="text-[11px] font-mono text-slate-400">{subPct}%</span>
            </div>

            <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-[#262B38] overflow-hidden mb-3">
              <div
                className="h-full bg-indigo-500 rounded-full transition-all duration-300"
                style={{ width: `${subPct}%` }}
              />
            </div>

            <div className="space-y-1.5">
              {task.subtasks.map((sub) => (
                <div
                  key={sub.id}
                  onClick={() => handleToggleSubtask(sub.id)}
                  className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-[#1C202B] cursor-pointer transition-colors"
                >
                  <span
                    className={`w-4 h-4 rounded flex items-center justify-center border transition-colors ${
                      sub.done
                        ? 'bg-indigo-500 border-indigo-500 text-white'
                        : 'border-slate-300 dark:border-slate-600'
                    }`}
                  >
                    {sub.done && <Check className="w-3 h-3 stroke-[3]" />}
                  </span>
                  <span
                    className={`text-[13px] flex-1 ${
                      sub.done
                        ? 'line-through text-slate-400 dark:text-slate-500'
                        : 'text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    {sub.title}
                  </span>
                </div>
              ))}

              <div className="flex items-center gap-2 pt-1">
                <input
                  value={newSubtask}
                  onChange={(e) => setNewSubtask(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleAddSubtask();
                  }}
                  placeholder="Add a subtask..."
                  className="flex-1 text-[13px] px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-[#161922] border border-slate-200 dark:border-[#262B38] text-slate-800 dark:text-slate-200 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500/60"
                />
                <button
                  onClick={handleAddSubtask}
                  className="p-1.5 rounded-lg bg-slate-100 dark:bg-[#1C202B] text-slate-600 dark:text-slate-300 hover:bg-indigo-500 hover:text-white transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-[12.5px] font-semibold text-slate-700 dark:text-slate-300 mb-3">
              Activity & Comments
            </h4>
            <div className="space-y-3">
              {task.comments.length === 0 ? (
                <p className="text-[12.5px] text-slate-400 dark:text-slate-500 italic">
                  No comments yet. Share a quick update below.
                </p>
              ) : (
                task.comments.map((cm) => {
                  const author = getMember(cm.authorId);
                  return (
                    <div key={cm.id} className="flex items-start gap-2.5">
                      <MemberAvatar memberId={cm.authorId} size="sm" />
                      <div className="flex-1 rounded-xl px-3.5 py-2.5 bg-slate-50 dark:bg-[#161922] border border-slate-200/70 dark:border-[#262B38]">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[12px] font-semibold text-slate-800 dark:text-slate-200">
                            {author.name}
                          </span>
                          <span className="text-[11px] text-slate-400">{cm.createdAt}</span>
                        </div>
                        <p className="text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed">
                          {cm.text}
                        </p>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-slate-200 dark:border-[#262B38] bg-slate-50/70 dark:bg-[#12151E] shrink-0">
          <div className="flex items-center gap-2">
            <input
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleAddComment();
                }
              }}
              placeholder="Write a comment... (Enter to send)"
              className="flex-1 text-[13px] px-3.5 py-2 rounded-lg bg-white dark:bg-[#161922] border border-slate-200 dark:border-[#262B38] text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500"
            />
            <button
              onClick={handleAddComment}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-indigo-500 hover:bg-indigo-600 text-white text-[13px] font-medium transition-colors"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Comment</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
