import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { Task, TaskStatus, TaskPriority, TaskFilters, TaskStore } from '../utils/types';

// Generate unique IDs for tasks
const generateId = () => `task_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

// Task templates for quick creation
export const TASK_TEMPLATES = [
  {
    title: 'Review project requirements',
    description: 'Go through all project requirements and clarify any ambiguities',
    priority: 'high',
    tags: ['review', 'planning'],
    dueDate: undefined
  },
  {
    title: 'Create wireframes',
    description: 'Design initial wireframes for the main user flows',
    priority: 'medium',
    tags: ['design', 'ux'],
    dueDate: undefined
  },
  {
    title: 'Write unit tests',
    description: 'Implement unit tests for all core functionality',
    priority: 'medium',
    tags: ['testing', 'quality'],
    dueDate: undefined
  },
  {
    title: 'Code review',
    description: 'Review pull requests from team members',
    priority: 'low',
    tags: ['review', 'collaboration'],
    dueDate: undefined
  },
  {
    title: 'Update documentation',
    description: 'Ensure all documentation is up to date with latest changes',
    priority: 'low',
    tags: ['documentation'],
    dueDate: undefined
  }
];

// Storage key for localStorage
const STORAGE_KEY = 'taskboard_data';

// Default filters
const defaultFilters: TaskFilters = {
  search: '',
  priority: 'all',
};

interface PersistedState {
  tasks: Task[];
  filters: TaskFilters;
}

const useTaskStore = create<TaskStore>()(
  persist(
    (set, get) => ({
      tasks: [
        {
          id: 'sample-1',
          title: 'Welcome to your task board!',
          description: 'This is a sample task to help you get started. You can edit or delete it anytime.',
          status: 'todo',
          priority: 'medium',
          tags: ['welcome', 'sample'],
          dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 7 days from now
          createdAt: new Date().toISOString(),
          deletedAt: null,
        },
        {
          id: 'sample-2',
          title: 'Try drag and drop',
          description: 'Drag this card to different columns to move tasks between stages.',
          status: 'todo',
          priority: 'low',
          tags: ['tutorial'],
          dueDate: undefined,
          createdAt: new Date().toISOString(),
          deletedAt: null,
        },
        {
          id: 'sample-3',
          title: 'Use search and filters',
          description: 'Try the search bar and priority filters in the top navigation.',
          status: 'inProgress',
          priority: 'high',
          tags: ['tutorial', 'productivity'],
          dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 3 days from now
          createdAt: new Date().toISOString(),
          deletedAt: null,
        },
      ],
      filters: defaultFilters,
      sortBy: 'createdAt',
      sortDirection: 'desc',

      // Add a new task
      addTask: (taskData) => {
        const newTask: Task = {
          ...taskData,
          id: generateId(),
          createdAt: new Date().toISOString(),
          deletedAt: null,
        };

        set((state) => ({
          tasks: [...state.tasks, newTask],
        }));
      },

      // Update an existing task
      updateTask: (id, updates) => {
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id
              ? { ...task, ...updates }
              : task
          ),
        }));
      },

      // Soft delete a task
      deleteTask: (id) => {
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id
              ? { ...task, deletedAt: new Date().toISOString() }
              : task
          ),
        }));
      },

      // Restore a soft-deleted task
      restoreTask: (id) => {
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id
              ? { ...task, deletedAt: null }
              : task
          ),
        }));
      },

      // Move task between columns or reorder within column
      moveTask: (taskId, newStatus, newIndex) => {
        const { tasks } = get();

        // Find the task to move
        const taskToMove = tasks.find(t => t.id === taskId);
        if (!taskToMove) return;

        // Remove task from current position
        const filteredTasks = tasks.filter(t => t.id !== taskId);

        // Create updated task with new status
        const updatedTask = { 
          ...taskToMove, 
          status: newStatus,
          // Set completedAt when moving to done column
          completedAt: newStatus === 'done' && taskToMove.status !== 'done' 
            ? new Date().toISOString() 
            : taskToMove.completedAt
        };

        // Get tasks in the target column (excluding the moved task)
        const targetColumnTasks = filteredTasks.filter(t => t.status === newStatus);

        // Insert at the specified index
        targetColumnTasks.splice(newIndex, 0, updatedTask);

        // Get tasks from other columns
        const otherTasks = filteredTasks.filter(t => t.status !== newStatus);

        // Combine all tasks
        const newTasks = [...otherTasks, ...targetColumnTasks];

        set({ tasks: newTasks });
      },

      // Reorder task within the same column
      reorderWithinColumn: (taskId, newIndex) => {
        const { tasks } = get();
        const task = tasks.find(t => t.id === taskId);
        if (!task) return;

        // Move within the same column
        get().moveTask(taskId, task.status, newIndex);
      },

      // Update filters
      setFilters: (newFilters) => {
        set((state) => ({
          filters: { ...state.filters, ...newFilters },
        }));
      },

      // Hydrate from localStorage (called on app init)
      hydrate: () => {
        // This is handled by zustand persist middleware
      },

      // Add task from template
      addTaskFromTemplate: (template, status = 'todo') => {
        const newTask = {
          ...template,
          id: generateId(),
          status: status,
          createdAt: new Date().toISOString(),
          completedAt: undefined,
          deletedAt: null,
        };

        set((state) => ({
          tasks: [...state.tasks, newTask],
        }));
      },

      // Set sorting options
      setSort: (sortBy, sortDirection = 'asc') => {
        set({ sortBy, sortDirection });
      },
    }),
    {
      name: STORAGE_KEY,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        tasks: state.tasks,
        filters: state.filters,
      }),
    }
  )
);

// Selectors for filtered tasks
export const useFilteredTasks = () => {
  const { tasks, filters, sortBy, sortDirection } = useTaskStore();

  const filteredTasks = tasks.filter((task) => {
    // Skip deleted tasks
    if (task.deletedAt) return false;

    // Apply search filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      const matchesTitle = task.title.toLowerCase().includes(searchLower);
      const matchesDescription = task.description?.toLowerCase().includes(searchLower);
      const matchesTags = task.tags.some(tag => tag.toLowerCase().includes(searchLower));

      if (!matchesTitle && !matchesDescription && !matchesTags) {
        return false;
      }
    }

    // Apply priority filter
    if (filters.priority !== 'all' && task.priority !== filters.priority) {
      return false;
    }

    return true;
  });

  // Sort tasks
  return filteredTasks.sort((a, b) => {
    let comparison = 0;
    
    switch (sortBy) {
      case 'dueDate':
        // Handle undefined due dates by putting them at the end
        if (!a.dueDate && !b.dueDate) return 0;
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        comparison = new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
        break;
      case 'priority':
        const priorityOrder = { high: 3, medium: 2, low: 1 };
        comparison = priorityOrder[a.priority] - priorityOrder[b.priority];
        break;
      case 'createdAt':
      default:
        comparison = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        break;
    }
    
    return sortDirection === 'asc' ? comparison : -comparison;
  });
};

// Get tasks by status
export const useTasksByStatus = (status: TaskStatus) => {
  const filteredTasks = useFilteredTasks();
  return filteredTasks.filter(task => task.status === status);
};

// Get task counts by status
export const useTaskCounts = () => {
  const { tasks } = useTaskStore();

  return {
    todo: tasks.filter(t => t.status === 'todo' && !t.deletedAt).length,
    inProgress: tasks.filter(t => t.status === 'inProgress' && !t.deletedAt).length,
    done: tasks.filter(t => t.status === 'done' && !t.deletedAt).length,
    total: tasks.filter(t => !t.deletedAt).length,
    deleted: tasks.filter(t => t.deletedAt).length,
  };
};

export default useTaskStore;
