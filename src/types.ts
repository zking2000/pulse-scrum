export type Status = 'todo' | 'in_progress' | 'in_review' | 'done';

export type Priority = 'urgent' | 'high' | 'medium' | 'low';

export type TaskLabel = 'Frontend' | 'Backend' | 'API' | 'Design' | 'Bug' | 'Infra';

export type TeamId = 'core' | 'growth' | 'design';

export type SprintId = 'sprint-24' | 'backlog';

export type NavSection = 'my_tasks' | 'active_sprint' | 'backlog' | 'standup' | 'analytics';

export type ViewMode = 'board' | 'list' | 'timeline';

export type QuickFilter = 'all' | 'my_issues' | 'high_priority' | 'bugs';

export interface Member {
  id: string;
  name: string;
  role: string;
  initials: string;
  gradient: string;
}

export interface Subtask {
  id: string;
  title: string;
  done: boolean;
}

export interface Comment {
  id: string;
  authorId: string;
  text: string;
  createdAt: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: Status;
  priority: Priority;
  points: number;
  label: TaskLabel;
  assigneeId: string;
  teamId: TeamId;
  sprintId: SprintId;
  subtasks: Subtask[];
  comments: Comment[];
  startDay: number; // 1..14 within sprint
  durationDays: number; // 1..6
  createdAt: string;
}

export interface SprintMeta {
  id: SprintId;
  name: string;
  subtitle: string;
  daysLeft: number;
  totalDays: number;
  currentDay: number;
  wipLimitInProgress: number;
}
