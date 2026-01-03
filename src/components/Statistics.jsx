import React from 'react';
import { useTaskCounts } from '../store/taskStore';
import { PRIORITIES } from '../utils/types';
import './Statistics.css';

const Statistics = () => {
  const taskCounts = useTaskCounts();
  
  // Calculate completion percentage
  const totalTasks = taskCounts.todo + taskCounts.inProgress + taskCounts.done;
  const completionPercentage = totalTasks > 0 
    ? Math.round((taskCounts.done / totalTasks) * 100) 
    : 0;
  
  // Calculate priority distribution
  const priorityCounts = PRIORITIES.map(priority => {
    const count = useTaskCounts()[priority.value] || 0;
    return { ...priority, count };
  });

  // Calculate status distribution for the new chart
  const statusData = [
    { 
      status: 'todo', 
      label: 'To Do', 
      count: taskCounts.todo, 
      color: '#3b82f6', 
      bgColor: 'rgba(59, 130, 246, 0.1)' 
    },
    { 
      status: 'inProgress', 
      label: 'In Progress', 
      count: taskCounts.inProgress, 
      color: '#f59e0b', 
      bgColor: 'rgba(245, 158, 11, 0.1)' 
    },
    { 
      status: 'done', 
      label: 'Done', 
      count: taskCounts.done, 
      color: '#10b981', 
      bgColor: 'rgba(16, 185, 129, 0.1)' 
    }
  ];

  return (
    <div className="statistics">
      <div className="statistics-header">
        <h2>Board Statistics</h2>
      </div>
      
      <div className="statistics-content">
        {/* Progress Ring */}
        <div className="progress-container">
          <div className="progress-ring">
            <svg className="progress-ring-svg" viewBox="0 0 36 36">
              <path
                className="progress-ring-circle-bg"
                d="M18 2.0845
                  a 15.9155 15.9155 0 0 1 0 31.831
                  a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="progress-ring-circle"
                strokeDasharray={`${completionPercentage}, 100`}
                d="M18 2.0845
                  a 15.9155 15.9155 0 0 1 0 31.831
                  a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <div className="progress-text">
              <span className="progress-percentage">{completionPercentage}%</span>
              <span className="progress-label">Complete</span>
            </div>
          </div>
        </div>
        
        {/* Task Counts */}
        <div className="task-counts">
          <div className="task-count-item">
            <span className="task-count-number">{taskCounts.todo}</span>
            <span className="task-count-label">To Do</span>
          </div>
          <div className="task-count-item">
            <span className="task-count-number">{taskCounts.inProgress}</span>
            <span className="task-count-label">In Progress</span>
          </div>
          <div className="task-count-item">
            <span className="task-count-number">{taskCounts.done}</span>
            <span className="task-count-label">Done</span>
          </div>
          <div className="task-count-item">
            <span className="task-count-number">{totalTasks}</span>
            <span className="task-count-label">Total Tasks</span>
          </div>
        </div>
        
        {/* Status Distribution Chart */}
        <div className="status-distribution">
          <h3>Status Distribution</h3>
          <div className="status-chart">
            {statusData.map((item) => (
              <div key={item.status} className="status-bar-container">
                <div className="status-bar-header">
                  <div className="status-info">
                    <span 
                      className="status-color-dot" 
                      style={{ backgroundColor: item.color }}
                    ></span>
                    <span className="status-label">{item.label}</span>
                  </div>
                  <span className="status-count">{item.count}</span>
                </div>
                <div className="status-bar-track">
                  <div 
                    className="status-bar-fill"
                    style={{
                      width: totalTasks > 0 ? `${(item.count / totalTasks) * 100}%` : '0%',
                      backgroundColor: item.color,
                      boxShadow: `0 0 8px ${item.color}`
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Priority Distribution */}
        <div className="priority-distribution">
          <h3>Priority Distribution</h3>
          <div className="priority-bars">
            {priorityCounts.map((priority) => (
              <div key={priority.value} className="priority-bar-container">
                <div className="priority-bar-header">
                  <div className="priority-info">
                    <span 
                      className="priority-color-dot" 
                      style={{ backgroundColor: priority.color }}
                    ></span>
                    <span className="priority-label">{priority.label}</span>
                  </div>
                  <span className="priority-count">{priority.count}</span>
                </div>
                <div className="priority-bar-track">
                  <div 
                    className="priority-bar-fill"
                    style={{
                      width: totalTasks > 0 ? `${(priority.count / totalTasks) * 100}%` : '0%',
                      backgroundColor: priority.color,
                      boxShadow: `0 0 8px ${priority.color}`
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Statistics;