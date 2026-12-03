import React from 'react';
import { Task } from '../types';
import { MEMBERS, VELOCITY_HISTORY } from '../data/seed';
import { MemberAvatar } from './badges';

interface AnalyticsViewProps {
  tasks: Task[];
}

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({ tasks }) => {
  const sprintTasks = tasks.filter((t) => t.sprintId === 'sprint-24');
  const totalPts = sprintTasks.reduce((s, t) => s + t.points, 0);
  const donePts = sprintTasks.filter((t) => t.status === 'done').reduce((s, t) => s + t.points, 0);
  const inReviewPts = sprintTasks
    .filter((t) => t.status === 'in_review')
    .reduce((s, t) => s + t.points, 0);
  const completionPct = totalPts > 0 ? Math.round((donePts / totalPts) * 100) : 0;

  const stats = [
    { label: 'Sprint Completion', value: `${completionPct}%`, sub: `${donePts} of ${totalPts} pts done` },
    { label: 'In Review Queue', value: `${inReviewPts} pt`, sub: `${sprintTasks.filter((t) => t.status === 'in_review').length} PRs open` },
    { label: 'Avg Velocity (4 Sprints)', value: '44.0 pt', sub: '+6.2% vs prior quarter' },
    { label: 'Cycle Time (Median)', value: '1.8 d', sub: 'From In Progress to Done' },
  ];

  const maxVel = 55;

  return (
    <div className="h-full overflow-y-auto px-6 py-5 space-y-6 max-w-6xl">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-xl border border-slate-200 dark:border-[#262B38] bg-white dark:bg-[#161922] p-4"
          >
            <div className="text-[12px] text-slate-400 mb-1">{s.label}</div>
            <div className="text-[24px] font-semibold font-mono text-slate-900 dark:text-white">
              {s.value}
            </div>
            <div className="text-[11.5px] text-slate-500 dark:text-slate-400 mt-1">{s.sub}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-xl border border-slate-200 dark:border-[#262B38] bg-white dark:bg-[#161922] p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-[14px] font-semibold text-slate-900 dark:text-white">
                Sprint 24 Burndown
              </h3>
              <p className="text-[12px] text-slate-400">Remaining story points over 14 days</p>
            </div>
            <div className="flex items-center gap-3 text-[11px] text-slate-400">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-0.5 bg-emerald-400 inline-block" /> Actual
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-0.5 bg-slate-500 inline-block" /> Ideal
              </span>
            </div>
          </div>

          <svg viewBox="0 0 420 180" className="w-full h-44">
            {[0, 1, 2, 3].map((row) => (
              <line
                key={row}
                x1="24"
                y1={20 + row * 45}
                x2="405"
                y2={20 + row * 45}
                stroke="currentColor"
                className="text-slate-200 dark:text-[#262B38]"
                strokeWidth="1"
              />
            ))}
            <line
              x1="24"
              y1="20"
              x2="405"
              y2="155"
              stroke="#64748B"
              strokeDasharray="4 4"
              strokeWidth="1.5"
            />
            <path
              d="M24,20 L62,24 L100,36 L138,44 L176,58 L214,66 L252,82 L290,94"
              fill="none"
              stroke="#34D399"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M290,94 L405,148"
              fill="none"
              stroke="#818CF8"
              strokeWidth="2"
              strokeDasharray="4 4"
              strokeLinecap="round"
            />
            <circle cx="290" cy="94" r="4.5" fill="#FFFFFF" stroke="#6366F1" strokeWidth="2" />
            <text x="24" y="172" className="fill-slate-400 text-[10px] font-mono">
              Day 1
            </text>
            <text x="275" y="172" className="fill-indigo-400 text-[10px] font-mono">
              Today (D10)
            </text>
            <text x="372" y="172" className="fill-slate-400 text-[10px] font-mono">
              Day 14
            </text>
          </svg>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-[#262B38] bg-white dark:bg-[#161922] p-5">
          <div className="mb-4">
            <h3 className="text-[14px] font-semibold text-slate-900 dark:text-white">
              Team Velocity
            </h3>
            <p className="text-[12px] text-slate-400">Committed vs. completed points per sprint</p>
          </div>

          <div className="h-44 flex items-end justify-between gap-4 pt-4 px-2">
            {VELOCITY_HISTORY.map((v) => {
              const committedH = (v.committed / maxVel) * 100;
              const completedH = (v.completed / maxVel) * 100;
              return (
                <div key={v.sprint} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                  <div className="w-full flex items-end justify-center gap-1.5 h-32">
                    <div
                      title={`Committed: ${v.committed} pt`}
                      style={{ height: `${committedH}%` }}
                      className="w-4 rounded-t bg-slate-200 dark:bg-[#262B38]"
                    />
                    <div
                      title={`Completed: ${v.completed} pt`}
                      style={{ height: `${completedH}%` }}
                      className="w-4 rounded-t bg-indigo-500"
                    />
                  </div>
                  <span className="text-[11px] font-mono text-slate-400">
                    {v.sprint.replace('Sprint ', 'S')}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 dark:border-[#262B38] bg-white dark:bg-[#161922] p-5">
        <h3 className="text-[14px] font-semibold text-slate-900 dark:text-white mb-4">
          Sprint 24 Workload Balance
        </h3>
        <div className="space-y-3">
          {MEMBERS.map((m) => {
            const mTasks = sprintTasks.filter((t) => t.assigneeId === m.id);
            const mPts = mTasks.reduce((s, t) => s + t.points, 0);
            const mDone = mTasks
              .filter((t) => t.status === 'done')
              .reduce((s, t) => s + t.points, 0);
            const widthPct = Math.min(100, (mPts / 18) * 100);
            const donePct = mPts > 0 ? (mDone / mPts) * 100 : 0;

            return (
              <div key={m.id} className="flex items-center gap-4">
                <div className="w-40 flex items-center gap-2.5 shrink-0">
                  <MemberAvatar memberId={m.id} size="sm" />
                  <span className="text-[13px] font-medium text-slate-800 dark:text-slate-200 truncate">
                    {m.name}
                  </span>
                </div>
                <div className="flex-1 h-2.5 rounded-full bg-slate-100 dark:bg-[#0F1117] overflow-hidden">
                  <div
                    style={{ width: `${widthPct}%` }}
                    className="h-full rounded-full bg-indigo-500/30 overflow-hidden"
                  >
                    <div
                      style={{ width: `${donePct}%` }}
                      className="h-full rounded-full bg-indigo-500"
                    />
                  </div>
                </div>
                <span className="w-24 text-right text-[12px] font-mono text-slate-500 dark:text-slate-400">
                  {mDone}/{mPts} pt
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
