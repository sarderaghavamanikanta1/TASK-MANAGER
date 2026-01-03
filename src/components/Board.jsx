import React from 'react';
import {
  DndContext,
  DragOverlay,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import Column from './Column';
import TaskCard from './TaskCard';
import { COLUMNS } from '../utils/types';
import './Board.css';

const Board = ({ activeTask, onDragStart, onDragEnd, onAddTask, onEditTask }) => {
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor)
  );

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
    >
      <div className="board">
        <div className="board-columns">
          {COLUMNS.map((column) => (
            <Column
              key={column.id}
              column={column}
              onAddTask={onAddTask}
              onEditTask={onEditTask}
            />
          ))}
        </div>
      </div>

      <DragOverlay>
        {activeTask && (
          <div className="drag-overlay">
            <TaskCard
              task={activeTask}
              onEdit={onEditTask}
            />
          </div>
        )}
      </DragOverlay>
    </DndContext>
  );
};

export default Board;