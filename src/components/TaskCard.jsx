import React, { useEffect, useRef } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { format } from 'date-fns';
import { PRIORITIES } from '../utils/types';
import './TaskCard.css';

const TaskCard = ({ task, onEdit }) => {
  const taskCardRef = useRef(null);
  
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: task.id,
  });

  // Add completion animation when task is moved to done column
  useEffect(() => {
    if (task.status === 'done' && taskCardRef.current) {
      taskCardRef.current.classList.add('task-card--completed');
      
      // Remove the class after animation completes
      const timer = setTimeout(() => {
        if (taskCardRef.current) {
          taskCardRef.current.classList.remove('task-card--completed');
        }
      }, 2000);
      
      return () => clearTimeout(timer);
    }
  }, [task.status]);

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const priorityConfig = PRIORITIES.find(p => p.value === task.priority);
  const dueDate = task.dueDate ? new Date(task.dueDate) : null;
  const isOverdue = dueDate && dueDate < new Date() && task.status !== 'done';

  return (
    <div
      ref={(node) => {
        setNodeRef(node);
        taskCardRef.current = node;
      }}
      style={style}
      className={`task-card ${isDragging ? 'task-card--dragging' : ''} ${isOverdue ? 'task-card--overdue' : ''}`}
      {...attributes}
    >
      <div className="task-card-content">
        <div className="task-card-header">
          <h3 className="task-card-title">{task.title}</h3>
          <button
            className="task-card-drag-handle"
            {...listeners}
            {...attributes}
            aria-label="Drag to reorder"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <circle cx="9" cy="6" r="1.5"/>
              <circle cx="15" cy="6" r="1.5"/>
              <circle cx="9" cy="12" r="1.5"/>
              <circle cx="15" cy="12" r="1.5"/>
              <circle cx="9" cy="18" r="1.5"/>
              <circle cx="15" cy="18" r="1.5"/>
            </svg>
          </button>
        </div>

        {task.description && (
          <p className="task-card-description">{task.description}</p>
        )}

        <div className="task-card-meta">
          <div className="task-card-meta-row">
            {dueDate && (
              <div className={`task-card-due-date ${isOverdue ? 'overdue' : ''}`}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12,6 12,12 16,14"/>
                </svg>
                <span>{format(dueDate, 'MMM d')}</span>
              </div>
            )}

            <div
              className="task-card-priority"
              style={{
                backgroundColor: priorityConfig.bgColor,
                color: priorityConfig.color,
              }}
            >
              {priorityConfig.label}
            </div>
          </div>

          {task.tags.length > 0 && (
            <div className="task-card-tags">
              {task.tags.slice(0, 3).map((tag, index) => (
                <span key={index} className="task-card-tag">
                  {tag}
                </span>
              ))}
              {task.tags.length > 3 && (
                <span className="task-card-tag-more">
                  +{task.tags.length - 3}
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      <button
        className="task-card-edit-button"
        onClick={() => onEdit(task)}
        aria-label="Edit task"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
          <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
        </svg>
      </button>
    </div>
  );
};

export default TaskCard;
