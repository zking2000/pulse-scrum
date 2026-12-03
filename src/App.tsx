import React, { useEffect, useMemo, useState } from 'react';
import {
  NavSection,
  QuickFilter,
  SprintId,
  Status,
  Task,
  TeamId,
  ViewMode,
} from './types';
import { CURRENT_USER_ID, INITIAL_TASKS } from './data/seed';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { KanbanBoard } from './components/KanbanBoard';
import { ListView } from './components/ListView';
import { TimelineView } from './components/TimelineView';
import { TaskDrawer } from './components/TaskDrawer';
import { CommandPalette } from './components/CommandPalette';
import { NewTaskModal } from './components/NewTaskModal';
import { BacklogView } from './components/BacklogView';
import { StandupView } from './components/StandupView';
import { AnalyticsView } from './components/AnalyticsView';

const STORAGE_KEY = 'pulse_scrum_tasks_v1';
const THEME_KEY = 'pulse_scrum_theme_v1';

export default function App() {
  const [tasks, setTasks] = useState<Task[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore storage errors
    }
    return INITIAL_TASKS;
  });

  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem(THEME_KEY);
    return saved === 'light' ? 'light' : 'dark';
  });

  const [activeNav, setActiveNav] = useState<NavSection>('active_sprint');
  const [viewMode, setViewMode] = useState<ViewMode>('board');
  const [quickFilter, setQuickFilter] = useState<QuickFilter>('all');
  const [selectedTeam, setSelectedTeam] = useState<TeamId | 'all'>('all');
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  const [commandOpen, setCommandOpen] = useState(false);
  const [newTaskOpen, setNewTaskOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // ignore
    }
  }, [tasks]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2200);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      const isInput = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
        return;
      }

      if (e.key === 'Escape') {
        if (commandOpen) setCommandOpen(false);
        else if (newTaskOpen) setNewTaskOpen(false);
        else if (selectedTaskId) setSelectedTaskId(null);
        return;
      }

      if (isInput || e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key.toLowerCase() === 'c') {
        e.preventDefault();
        setNewTaskOpen(true);
      } else if (activeNav === 'active_sprint') {
        if (e.key === '1') setViewMode('board');
        if (e.key === '2') setViewMode('list');
        if (e.key === '3') setViewMode('timeline');
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeNav, commandOpen, newTaskOpen, selectedTaskId]);

  const nextTaskId = () => {
    const maxNum = tasks.reduce((max, t) => {
      const n = parseInt(t.id.replace('PLS-', ''), 10);
      return Number.isNaN(n) ? max : Math.max(max, n);
    }, 140);
    return `PLS-${maxNum + 1}`;
  };

  const handleQuickCreate = (title: string, status: Status) => {
    const id = nextTaskId();
    const newTask: Task = {
      id,
      title,
      description: '',
      status,
      priority: 'medium',
      points: 2,
      label: 'Frontend',
      assigneeId: CURRENT_USER_ID,
      teamId: selectedTeam === 'all' ? 'core' : selectedTeam,
      sprintId: 'sprint-24',
      subtasks: [],
      comments: [],
      startDay: 10,
      durationDays: 2,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setTasks((prev) => [newTask, ...prev]);
    showToast(`Created ${id}`);
  };

  const handleCreateTask = (data: Omit<Task, 'id' | 'subtasks' | 'comments' | 'createdAt'>) => {
    const id = nextTaskId();
    const newTask: Task = {
      ...data,
      id,
      subtasks: [],
      comments: [],
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setTasks((prev) => [newTask, ...prev]);
    showToast(`Created ${id}`);
  };

  const handleUpdateTask = (taskId: string, patch: Partial<Task>) => {
    setTasks((prev) => prev.map((t) => (t.id === taskId ? { ...t, ...patch } : t)));
  };

  const handleMoveTask = (taskId: string, newStatus: Status) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, status: newStatus } : t))
    );
  };

  const handleMoveSprint = (taskId: string, sprintId: SprintId) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, sprintId } : t))
    );
    showToast(sprintId === 'sprint-24' ? `Added ${taskId} to Sprint 24` : `Moved ${taskId} to Backlog`);
  };

  const handleDeleteTask = (taskId: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
    showToast(`Deleted ${taskId}`);
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(tasks, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pulse-scrum-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Exported tasks JSON');
  };

  const handleResetDemo = () => {
    setTasks(INITIAL_TASKS);
    localStorage.removeItem(STORAGE_KEY);
    showToast('Reset to demo workspace');
  };

  const teamScopedTasks = useMemo(
    () => (selectedTeam === 'all' ? tasks : tasks.filter((t) => t.teamId === selectedTeam)),
    [tasks, selectedTeam]
  );

  const sprintTasks = useMemo(
    () => teamScopedTasks.filter((t) => t.sprintId === 'sprint-24'),
    [teamScopedTasks]
  );

  const filteredSprintTasks = useMemo(() => {
    return sprintTasks.filter((t) => {
      if (quickFilter === 'my_issues') return t.assigneeId === CURRENT_USER_ID;
      if (quickFilter === 'high_priority') return t.priority === 'urgent' || t.priority === 'high';
      if (quickFilter === 'bugs') return t.label === 'Bug';
      return true;
    });
  }, [sprintTasks, quickFilter]);

  const myTasks = useMemo(
    () => teamScopedTasks.filter((t) => t.assigneeId === CURRENT_USER_ID),
    [teamScopedTasks]
  );

  const selectedTask = useMemo(
    () => tasks.find((t) => t.id === selectedTaskId) ?? null,
    [tasks, selectedTaskId]
  );

  return (
    <div className="h-screen w-screen flex overflow-hidden bg-[#F8FAFC] dark:bg-[#0F1117] text-slate-900 dark:text-slate-100">
      <Sidebar
        activeNav={activeNav}
        onSelectNav={setActiveNav}
        selectedTeam={selectedTeam}
        onSelectTeam={setSelectedTeam}
        onOpenCommandPalette={() => setCommandOpen(true)}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        onExportJson={handleExportJson}
        onResetDemo={handleResetDemo}
        counts={{
          myTasks: tasks.filter((t) => t.assigneeId === CURRENT_USER_ID && t.status !== 'done').length,
          activeSprint: tasks.filter((t) => t.sprintId === 'sprint-24').length,
          backlog: tasks.filter((t) => t.sprintId === 'backlog').length,
        }}
      />

      <div className="flex-1 flex flex-col min-w-0 h-full relative">
        <TopBar
          activeNav={activeNav}
          viewMode={viewMode}
          onChangeViewMode={setViewMode}
          quickFilter={quickFilter}
          onChangeQuickFilter={setQuickFilter}
          onOpenNewTask={() => setNewTaskOpen(true)}
          sprintTasks={sprintTasks}
        />

        <main className="flex-1 overflow-hidden">
          {activeNav === 'active_sprint' && viewMode === 'board' && (
            <KanbanBoard
              tasks={filteredSprintTasks}
              selectedTaskId={selectedTaskId}
              onSelectTask={setSelectedTaskId}
              onMoveTask={handleMoveTask}
              onQuickCreate={handleQuickCreate}
            />
          )}
          {activeNav === 'active_sprint' && viewMode === 'list' && (
            <ListView
              tasks={filteredSprintTasks}
              selectedTaskId={selectedTaskId}
              onSelectTask={setSelectedTaskId}
              onMoveTask={handleMoveTask}
            />
          )}
          {activeNav === 'active_sprint' && viewMode === 'timeline' && (
            <TimelineView
              tasks={filteredSprintTasks}
              selectedTaskId={selectedTaskId}
              onSelectTask={setSelectedTaskId}
            />
          )}
          {activeNav === 'my_tasks' && (
            <ListView
              tasks={myTasks}
              selectedTaskId={selectedTaskId}
              onSelectTask={setSelectedTaskId}
              onMoveTask={handleMoveTask}
            />
          )}
          {activeNav === 'backlog' && (
            <BacklogView
              tasks={teamScopedTasks}
              onSelectTask={setSelectedTaskId}
              onMoveSprint={handleMoveSprint}
            />
          )}
          {activeNav === 'standup' && (
            <StandupView tasks={teamScopedTasks} onSelectTask={setSelectedTaskId} />
          )}
          {activeNav === 'analytics' && <AnalyticsView tasks={teamScopedTasks} />}
        </main>

        <div className="pointer-events-none fixed bottom-4 left-[256px] hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/85 dark:bg-[#161922]/90 border border-slate-200 dark:border-[#262B38] text-[11px] text-slate-500 dark:text-slate-400 shadow-sm backdrop-blur">
          <span>
            Press <kbd className="font-mono text-slate-700 dark:text-slate-200">⌘K</kbd> for Quick
            Actions
          </span>
          <span className="opacity-40">·</span>
          <span>
            <kbd className="font-mono text-slate-700 dark:text-slate-200">C</kbd> to Create
          </span>
          <span className="opacity-40">·</span>
          <span>
            <kbd className="font-mono text-slate-700 dark:text-slate-200">1/2/3</kbd> Views
          </span>
        </div>
      </div>

      <TaskDrawer
        task={selectedTask}
        onClose={() => setSelectedTaskId(null)}
        onUpdate={handleUpdateTask}
        onDelete={handleDeleteTask}
        onToast={showToast}
      />

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        tasks={tasks}
        onSelectTask={setSelectedTaskId}
        onOpenNewTask={() => setNewTaskOpen(true)}
        onSelectNav={setActiveNav}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
      />

      <NewTaskModal
        open={newTaskOpen}
        onClose={() => setNewTaskOpen(false)}
        onCreate={handleCreateTask}
      />

      {toast && (
        <div className="fixed bottom-5 right-6 z-50 px-3.5 py-2 rounded-lg bg-slate-900 dark:bg-indigo-600 text-white text-[12.5px] font-medium shadow-lg animate-fade-in-scale">
          {toast}
        </div>
      )}
    </div>
  );
}
