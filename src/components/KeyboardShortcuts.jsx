import React, { useEffect } from 'react';
import useToastStore from '../store/toastStore';
import './KeyboardShortcuts.css';

const KeyboardShortcuts = ({ onAddTask, onToggleTheme, onClearFilters }) => {
  const { addToast } = useToastStore();

  useEffect(() => {
    const handleKeyDown = (e) => {
      // Ignore if typing in an input or textarea
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
        return;
      }

      // Ctrl/Cmd + N - Add new task
      if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
        e.preventDefault();
        onAddTask('todo');
        addToast('New task created', 'success');
      }

      // Ctrl/Cmd + Shift + N - Add task to In Progress
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'N') {
        e.preventDefault();
        onAddTask('inProgress');
        addToast('New task created in Progress', 'success');
      }

      // Ctrl/Cmd + T - Toggle theme
      if ((e.ctrlKey || e.metaKey) && e.key === 't') {
        e.preventDefault();
        onToggleTheme();
        addToast('Theme toggled', 'info');
      }

      // Ctrl/Cmd + Shift + F - Clear filters
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'F') {
        e.preventDefault();
        onClearFilters();
        addToast('Filters cleared', 'info');
      }

      // Ctrl/Cmd + K - Show shortcuts (help)
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        addToast('Keyboard shortcuts activated! Press Ctrl/Cmd + K to see this help again.', 'info', 5000);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [onAddTask, onToggleTheme, onClearFilters, addToast]);

  return null; // This component doesn't render anything visible
};

export default KeyboardShortcuts;