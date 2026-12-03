import React from 'react';
import { AlertCircle, ArrowDown, ArrowRight, ArrowUp } from 'lucide-react';
import { Member, Priority, Status, TaskLabel } from '../types';
import { MEMBERS } from '../data/seed';

export const STATUS_CONFIG: Record<
  Status,
  { label: string; dot: string; pill: string; bar: string }
> = {
  todo: {
    label: 'To Do',
    dot: 'bg-slate-400',
    pill: 'bg-slate-500/12 text-slate-600 dark:text-slate-300 border-slate-500/20',
    bar: 'bg-slate-500',
  },
  in_progress: {
    label: 'In Progress',
    dot: 'bg-amber-400',
    pill: 'bg-amber-500/15 text-amber-600 dark:text-amber-300 border-amber-500/25',
    bar: 'bg-amber-500',
  },
  in_review: {
    label: 'In Review',
    dot: 'bg-indigo-400',
    pill: 'bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 border-indigo-500/25',
    bar: 'bg-indigo-500',
  },
  done: {
    label: 'Done',
    dot: 'bg-emerald-400',
    pill: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border-emerald-500/25',
    bar: 'bg-emerald-500',
  },
};

export const PRIORITY_CONFIG: Record<
  Priority,
  { label: string; color: string; pill: string }
> = {
  urgent: {
    label: 'Urgent',
    color: 'text-rose-500 dark:text-rose-400',
    pill: 'bg-rose-500/15 text-rose-600 dark:text-rose-300 border-rose-500/25',
  },
  high: {
    label: 'High',
    color: 'text-orange-500 dark:text-orange-400',
    pill: 'bg-orange-500/15 text-orange-600 dark:text-orange-300 border-orange-500/25',
  },
  medium: {
    label: 'Medium',
    color: 'text-amber-500 dark:text-amber-400',
    pill: 'bg-amber-500/12 text-amber-600 dark:text-amber-300 border-amber-500/20',
  },
  low: {
    label: 'Low',
    color: 'text-slate-400',
    pill: 'bg-slate-500/12 text-slate-500 dark:text-slate-400 border-slate-500/20',
  },
};

export const LABEL_STYLES: Record<TaskLabel, string> = {
  Frontend: 'bg-sky-500/10 text-sky-600 dark:text-sky-300 border-sky-500/20',
  Backend: 'bg-violet-500/10 text-violet-600 dark:text-violet-300 border-violet-500/20',
  API: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 border-indigo-500/20',
  Design: 'bg-pink-500/10 text-pink-600 dark:text-pink-300 border-pink-500/20',
  Bug: 'bg-rose-500/10 text-rose-600 dark:text-rose-300 border-rose-500/20',
  Infra: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-300 border-emerald-500/20',
};

export const PriorityIcon: React.FC<{ priority: Priority; className?: string }> = ({
  priority,
  className = 'w-3.5 h-3.5',
}) => {
  const cfg = PRIORITY_CONFIG[priority];
  if (priority === 'urgent') return <AlertCircle className={`${className} ${cfg.color}`} />;
  if (priority === 'high') return <ArrowUp className={`${className} ${cfg.color}`} />;
  if (priority === 'medium') return <ArrowRight className={`${className} ${cfg.color}`} />;
  return <ArrowDown className={`${className} ${cfg.color}`} />;
};

export const getMember = (id: string): Member =>
  MEMBERS.find((m) => m.id === id) ?? MEMBERS[0];

export const MemberAvatar: React.FC<{ memberId: string; size?: 'xs' | 'sm' | 'md' }> = ({
  memberId,
  size = 'sm',
}) => {
  const m = getMember(memberId);
  const dims =
    size === 'xs'
      ? 'w-5 h-5 text-[9px]'
      : size === 'sm'
      ? 'w-6 h-6 text-[10px]'
      : 'w-7 h-7 text-[11px]';
  return (
    <div
      title={`${m.name} (${m.role})`}
      className={`${dims} rounded-full bg-gradient-to-br ${m.gradient} flex items-center justify-center font-semibold text-white shrink-0 shadow-sm`}
    >
      {m.initials}
    </div>
  );
};
