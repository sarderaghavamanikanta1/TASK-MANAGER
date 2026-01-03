import React from 'react';
import {
  useDroppable,
} from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { useTasksByStatus } from '../store/taskStore';
import TaskCard from './TaskCard';
import './Column.css';

const Column = ({ column, onAddTask, onEditTask }) => {
  const tasks = useTasksByStatus(column.id);
  const taskIds = tasks.map(task => task.id);

  const {
    setNodeRef,
    isOver,
  } = useDroppable({
    id: column.id,
  });

  return (
    <div 
      ref={setNodeRef}
      className={`column ${isOver ? 'column--over' : ''}`}
    >
      <div className="column-header">
        <div className="column-title-section">
          <h2 className="column-title">{column.title}</h2>
          <span className="column-count">{tasks.length}</span>
        </div>
        <button
          className="column-add-button"
          onClick={() => onAddTask(column.id)}
          aria-label={`Add task to ${column.title}`}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M12 5v14M5 12h14" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>

      <div className="column-content">
        <SortableContext items={taskIds} strategy={verticalListSortingStrategy}>
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={onEditTask}
            />
          ))}
        </SortableContext>

        {tasks.length === 0 && (
          <div className="column-empty">
            <p className="column-empty-text">No tasks yet</p>
            <p className="column-empty-subtext">Click the + button to add one</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Column;