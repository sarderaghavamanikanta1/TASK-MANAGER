import React, { useState, useEffect } from "react";
import Shell from "./components/Shell";
import TopBar from "./components/TopBar";
import Board from "./components/Board";
import TaskModal from "./components/TaskModal";
import ToastContainer from "./components/Toast";
import Statistics from "./components/Statistics";
import ProductivityTip from "./components/ProductivityTip";
import KeyboardShortcuts from "./components/KeyboardShortcuts";
import { triggerTaskCompletionConfetti } from "./utils/confetti";
import useTaskStore from "./store/taskStore";
import useToastStore from "./store/toastStore";
import useThemeStore from "./store/themeStore";
import "./App.css";

function App() {
  const [activeTask, setActiveTask] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalTask, setModalTask] = useState(null);
  const [modalInitialStatus, setModalInitialStatus] = useState("todo");

  const { moveTask, setFilters, addTaskFromTemplate } = useTaskStore();
  const { toggleTheme } = useThemeStore();

  // Hydrate stores on app load
  useEffect(() => {
    useTaskStore.getState().hydrate();
    useThemeStore.getState().setTheme(useThemeStore.getState().theme);
  }, []);

  const handleDragStart = (event) => {
    const { active } = event;
    // Find the task being dragged
    const allTasks = useTaskStore.getState().tasks;
    const task = allTasks.find((t) => t.id === active.id);
    setActiveTask(task);
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    setActiveTask(null);

    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    // Get current tasks
    const allTasks = useTaskStore.getState().tasks;
    const activeTask = allTasks.find((t) => t.id === activeId);

    if (!activeTask) return;

    // Check if dropping on a column header
    const COLUMN_IDS = ["todo", "inProgress", "done"];
    let newStatus = activeTask.status;
    
    if (COLUMN_IDS.includes(overId)) {
      // Dropping on a column - move to end of that column
      if (activeTask.status !== overId) {
        const tasksInColumn = allTasks.filter(
          (t) => t.status === overId && !t.deletedAt
        );
        moveTask(activeId, overId, tasksInColumn.length);
        newStatus = overId;
        addToast(
          `Task moved to ${
            overId === "todo"
              ? "To Do"
              : overId === "inProgress"
              ? "In Progress"
              : "Done"
          }`,
          "success"
        );
      }
    } else {
      // Check if we're dropping on a column (by checking if overId is a column)
      // This handles cases where we drop on the column container rather than specific elements
      const targetColumn = COLUMN_IDS.find(colId => overId === colId || 
        (typeof overId === 'string' && overId.startsWith(colId)));
      
      if (targetColumn && activeTask.status !== targetColumn) {
        const tasksInColumn = allTasks.filter(
          (t) => t.status === targetColumn && !t.deletedAt
        );
        moveTask(activeId, targetColumn, tasksInColumn.length);
        newStatus = targetColumn;
        addToast(
          `Task moved to ${
            targetColumn === "todo"
              ? "To Do"
              : targetColumn === "inProgress"
              ? "In Progress"
              : "Done"
          }`,
          "success"
        );
      } else {
        // Dropping on another task - find the target task
        const overTask = allTasks.find((t) => t.id === overId);
        if (!overTask) return;

        if (activeTask.status === overTask.status) {
          // Same column - for now, just move to end (simplified)
          // In a real app, you'd calculate proper index
          const columnTasks = allTasks.filter(
            (t) => t.status === activeTask.status && !t.deletedAt
          );
          if (columnTasks.length > 1) {
            moveTask(activeId, activeTask.status, columnTasks.length - 1);
            addToast("Task reordered", "info");
          }
        } else {
          // Different column - move to new column at end
          const targetColumnTasks = allTasks.filter(
            (t) => t.status === overTask.status && !t.deletedAt
          );
          moveTask(activeId, overTask.status, targetColumnTasks.length);
          newStatus = overTask.status;
          addToast(
            `Task moved to ${
              overTask.status === "todo"
                ? "To Do"
                : overTask.status === "inProgress"
                ? "In Progress"
                : "Done"
            }`,
            "success"
          );
        }
      }
    }
    
    // Trigger confetti if task was moved to done column
    if (newStatus === 'done' && activeTask.status !== 'done') {
      triggerTaskCompletionConfetti();
    }
  };

  const handleAddTask = (status) => {
    setModalTask(null);
    setModalInitialStatus(status);
    setIsModalOpen(true);
  };

  const handleEditTask = (task) => {
    setModalTask(task);
    setModalInitialStatus(task.status);
    setIsModalOpen(true);
  };

  const { addToast } = useToastStore();

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setModalTask(null);
    setModalInitialStatus("todo");
  };

  const handleModalSuccess = (action) => {
    addToast(`Task ${action} successfully!`, "success");
  };

  const handleClearFilters = () => {
    setFilters({ search: '', priority: 'all' });
  };

  return (
    <Shell>
      <TopBar onAddTask={() => handleAddTask("todo")} />
      <Statistics />
      <ProductivityTip />
      <Board
        activeTask={activeTask}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onAddTask={handleAddTask}
        onEditTask={handleEditTask}
      />
      <TaskModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        task={modalTask}
        initialStatus={modalInitialStatus}
        onSuccess={handleModalSuccess}
      />
      <ToastContainer />
      <KeyboardShortcuts 
        onAddTask={handleAddTask}
        onToggleTheme={toggleTheme}
        onClearFilters={handleClearFilters}
      />
    </Shell>
  );
}

export default App;
