# Pulse — Modern Scrum Workspace

A sleek, keyboard-first Scrum & task management workspace designed to replace bloated Jira workflows. Built with React, TypeScript, Vite, and Tailwind CSS.

## UI Preview

### Active Sprint Kanban Board
![Pulse Active Sprint Board](docs/screenshots/sprint-board.jpg)

### Slide-Over Task Detail Drawer
![Pulse Slide-Over Task Detail Drawer](docs/screenshots/task-drawer.jpg)

## Highlights

- **Zero-reload Slide-Over Detail Drawer**: Edit title, description, status, priority, story points, subtasks, and comments without leaving the Sprint board.
- **Drag-and-Drop Sprint Board**: 4-column Kanban with live WIP limit indicators, high-signal task cards, and inline column quick-add.
- **Multi-View Workspace**: Switch seamlessly between **Board**, **List**, and **Timeline** (`1` / `2` / `3`), plus **My Tasks**, **Backlog Planning**, **Daily Standup**, and **Sprint Analytics** (burndown, velocity, workload).
- **Keyboard-First Flow**: `⌘K` / `Ctrl+K` Command Palette, `C` to create a task, `Esc` to dismiss.
- **Dark & Light Themes + Local Persistence**: Automatically persists state in `localStorage` with one-click JSON export and demo reset.

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```
