import React, { useState } from 'react';
import { X } from 'lucide-react';
import { Priority, SprintId, Status, Task, TaskLabel, TeamId } from '../types';
import { CURRENT_USER_ID, MEMBERS, TEAMS } from '../data/seed';

interface NewTaskModalProps {
  open: boolean;
  onClose: () => void;
  onCreate: (task: Omit<Task, 'id' | 'subtasks' | 'comments' | 'createdAt'>) => void;
}

export const NewTaskModal: React.FC<NewTaskModalProps> = ({ open, onClose, onCreate }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<Status>('todo');
  const [priority, setPriority] = useState<Priority>('medium');
  const [points, setPoints] = useState(3);
  const [label, setLabel] = useState<TaskLabel>('Frontend');
  const [assigneeId, setAssigneeId] = useState(CURRENT_USER_ID);
  const [teamId, setTeamId] = useState<TeamId>('core');
  const [sprintId, setSprintId] = useState<SprintId>('sprint-24');

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onCreate({
      title: title.trim(),
      description: description.trim(),
      status,
      priority,
      points,
      label,
      assigneeId,
      teamId,
      sprintId,
      startDay: 10,
      durationDays: 3,
    });
    setTitle('');
    setDescription('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <div onClick={onClose} className="fixed inset-0 bg-black/55 backdrop-blur-[2px]" />
      <form
        onSubmit={handleSubmit}
        className="relative z-10 w-full max-w-[540px] rounded-2xl bg-white dark:bg-[#161922] border border-slate-200 dark:border-[#2C3242] shadow-2xl overflow-hidden animate-fade-in-scale"
      >
        <div className="px-5 py-3.5 border-b border-slate-200 dark:border-[#262B38] flex items-center justify-between">
          <span className="text-[13px] font-semibold text-slate-800 dark:text-slate-100">
            New Task
          </span>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <input
            autoFocus
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Task title (e.g. Add Redis rate limiter)"
            className="w-full text-[16px] font-medium bg-transparent text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
          />

          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            placeholder="Add context, acceptance criteria, or technical notes..."
            className="w-full rounded-xl p-3 text-[13px] bg-slate-50 dark:bg-[#0F1117] border border-slate-200 dark:border-[#262B38] text-slate-800 dark:text-slate-200 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500/60 resize-none"
          />

          <div className="grid grid-cols-3 gap-2.5">
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as Status)}
              className="text-[12px] px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-[#0F1117] border border-slate-200 dark:border-[#262B38] text-slate-700 dark:text-slate-200"
            >
              <option value="todo">To Do</option>
              <option value="in_progress">In Progress</option>
              <option value="in_review">In Review</option>
              <option value="done">Done</option>
            </select>

            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as Priority)}
              className="text-[12px] px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-[#0F1117] border border-slate-200 dark:border-[#262B38] text-slate-700 dark:text-slate-200"
            >
              <option value="urgent">Urgent</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>

            <select
              value={points}
              onChange={(e) => setPoints(Number(e.target.value))}
              className="text-[12px] font-mono px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-[#0F1117] border border-slate-200 dark:border-[#262B38] text-slate-700 dark:text-slate-200"
            >
              {[1, 2, 3, 5, 8, 13].map((p) => (
                <option key={p} value={p}>
                  {p} pt
                </option>
              ))}
            </select>

            <select
              value={label}
              onChange={(e) => setLabel(e.target.value as TaskLabel)}
              className="text-[12px] px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-[#0F1117] border border-slate-200 dark:border-[#262B38] text-slate-700 dark:text-slate-200"
            >
              {['Frontend', 'Backend', 'API', 'Design', 'Bug', 'Infra'].map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </select>

            <select
              value={assigneeId}
              onChange={(e) => setAssigneeId(e.target.value)}
              className="text-[12px] px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-[#0F1117] border border-slate-200 dark:border-[#262B38] text-slate-700 dark:text-slate-200"
            >
              {MEMBERS.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name}
                </option>
              ))}
            </select>

            <select
              value={sprintId}
              onChange={(e) => setSprintId(e.target.value as SprintId)}
              className="text-[12px] px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-[#0F1117] border border-slate-200 dark:border-[#262B38] text-slate-700 dark:text-slate-200"
            >
              <option value="sprint-24">Sprint 24</option>
              <option value="backlog">Backlog</option>
            </select>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-slate-200 dark:border-[#262B38]">
            <select
              value={teamId}
              onChange={(e) => setTeamId(e.target.value as TeamId)}
              className="text-[12px] px-2 py-1 rounded-md bg-transparent text-slate-500 dark:text-slate-400 focus:outline-none"
            >
              {TEAMS.map((t) => (
                <option key={t.id} value={t.id}>
                  Team: {t.name}
                </option>
              ))}
            </select>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-3 py-1.5 rounded-lg text-[12.5px] text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-1.5 rounded-lg bg-indigo-500 hover:bg-indigo-600 text-white text-[12.5px] font-medium shadow-sm shadow-indigo-500/25"
              >
                Create Task
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};
