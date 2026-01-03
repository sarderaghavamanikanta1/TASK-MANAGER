export type TaskStatus = 'todo' | 'inProgress' | 'done';
export type TaskPriority = 'low' | 'medium' | 'high';

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  tags: string[];
  dueDate?: string; // ISO date string
  createdAt: string; // ISO date string
  completedAt?: string | null; // ISO date string or null when completed
  deletedAt?: string | null; // ISO date string or null for soft delete
}

export interface TaskFilters {
  search: string;
  priority: TaskPriority | 'all';
}

export interface TaskStore {
  tasks: Task[];
  filters: TaskFilters;
  sortBy: 'createdAt' | 'dueDate' | 'priority';
  sortDirection: 'asc' | 'desc';

  // Actions
  addTask: (task: Omit<Task, 'id' | 'createdAt'>) => void;
  updateTask: (id: string, updates: Partial<Omit<Task, 'id' | 'createdAt'>>) => void;
  deleteTask: (id: string) => void;
  restoreTask: (id: string) => void;

  // Drag & Drop
  moveTask: (taskId: string, newStatus: TaskStatus, newIndex: number) => void;
  reorderWithinColumn: (taskId: string, newIndex: number) => void;

  // Filters
  setFilters: (filters: Partial<TaskFilters>) => void;
  
  // Sorting
  setSort: (sortBy: 'createdAt' | 'dueDate' | 'priority', sortDirection?: 'asc' | 'desc') => void;

  // Persistence
  hydrate: () => void;
}

// Column configuration
export interface ColumnConfig {
  id: TaskStatus;
  title: string;
  color: string;
}

export const COLUMNS: ColumnConfig[] = [
  { id: 'todo', title: 'To Do', color: '#e3f2fd' },
  { id: 'inProgress', title: 'In Progress', color: '#fff3e0' },
  { id: 'done', title: 'Done', color: '#e8f5e8' },
];

// Priority configuration
export interface PriorityConfig {
  value: TaskPriority;
  label: string;
  color: string;
  bgColor: string;
}

export const PRIORITIES: PriorityConfig[] = [
  { value: 'low', label: 'Low', color: '#4caf50', bgColor: '#e8f5e8' },
  { value: 'medium', label: 'Medium', color: '#ff9800', bgColor: '#fff3e0' },
  { value: 'high', label: 'High', color: '#f44336', bgColor: '#ffebee' },
];
