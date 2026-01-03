import React, { useState } from 'react';
import useTaskStore, { TASK_TEMPLATES } from '../store/taskStore';
import { PRIORITIES } from '../utils/types';
import ThemeToggle from './ThemeToggle';
import './TopBar.css';

const TopBar = ({ onAddTask }) => {
  const { filters, sortBy, sortDirection, setFilters, setSort } = useTaskStore();
  const [searchValue, setSearchValue] = useState(filters.search);
  const [showTemplates, setShowTemplates] = useState(false);
  const [showSortOptions, setShowSortOptions] = useState(false);

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchValue(value);
    setFilters({ search: value });
  };

  const handlePriorityFilter = (priority) => {
    setFilters({ priority: filters.priority === priority ? 'all' : priority });
  };

  const handleAddFromTemplate = (template) => {
    useTaskStore.getState().addTaskFromTemplate(template);
    setShowTemplates(false);
  };

  const handleSortChange = (newSortBy) => {
    if (sortBy === newSortBy) {
      // Toggle direction if same sort is clicked
      setSort(newSortBy, sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      // Change sort type, default to ascending
      setSort(newSortBy, 'asc');
    }
    setShowSortOptions(false);
  };

  const getSortIcon = (sortType) => {
    if (sortBy !== sortType) return '↕️';
    return sortDirection === 'asc' ? '↑' : '↓';
  };

  return (
    <div className="topbar">
      <div className="topbar-header">
        <div className="topbar-title-section">
          <h1 className="topbar-title">Manage your tasks</h1>
          <p className="topbar-subtitle">Stay organized and productive</p>
        </div>
        <div className="topbar-actions">
          <div className="template-selector">
            <button 
              className="template-button"
              onClick={() => setShowTemplates(!showTemplates)}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14,2 14,8 20,8"></polyline>
                <line x1="16" y1="13" x2="8" y2="13"></line>
                <line x1="16" y1="17" x2="8" y2="17"></line>
                <polyline points="10,9 9,9 8,9"></polyline>
              </svg>
              Templates
            </button>
            
            {showTemplates && (
              <div className="template-dropdown">
                <div className="template-dropdown-header">
                  <h3>Quick Templates</h3>
                  <button 
                    className="template-close"
                    onClick={() => setShowTemplates(false)}
                  >
                    ×
                  </button>
                </div>
                <div className="template-list">
                  {TASK_TEMPLATES.map((template, index) => (
                    <button
                      key={index}
                      className="template-item"
                      onClick={() => handleAddFromTemplate(template)}
                    >
                      <div className="template-title">{template.title}</div>
                      <div className="template-description">{template.description}</div>
                      <div className="template-meta">
                        <span className="template-priority" style={{
                          color: PRIORITIES.find(p => p.value === template.priority)?.color
                        }}>
                          {PRIORITIES.find(p => p.value === template.priority)?.label}
                        </span>
                        {template.tags.length > 0 && (
                          <span className="template-tags">
                            {template.tags.join(', ')}
                          </span>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
          
          <div className="sort-selector">
            <button 
              className="sort-button"
              onClick={() => setShowSortOptions(!showSortOptions)}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="6" y1="12" x2="21" y2="12"></line>
                <line x1="10" y1="18" x2="21" y2="18"></line>
              </svg>
              Sort
            </button>
            
            {showSortOptions && (
              <div className="sort-dropdown">
                <div className="sort-dropdown-header">
                  <h3>Sort By</h3>
                  <button 
                    className="sort-close"
                    onClick={() => setShowSortOptions(false)}
                  >
                    ×
                  </button>
                </div>
                <div className="sort-options">
                  <button
                    className={`sort-option ${sortBy === 'createdAt' ? 'active' : ''}`}
                    onClick={() => handleSortChange('createdAt')}
                  >
                    <span>Date Created</span>
                    <span className="sort-indicator">{getSortIcon('createdAt')}</span>
                  </button>
                  <button
                    className={`sort-option ${sortBy === 'dueDate' ? 'active' : ''}`}
                    onClick={() => handleSortChange('dueDate')}
                  >
                    <span>Due Date</span>
                    <span className="sort-indicator">{getSortIcon('dueDate')}</span>
                  </button>
                  <button
                    className={`sort-option ${sortBy === 'priority' ? 'active' : ''}`}
                    onClick={() => handleSortChange('priority')}
                  >
                    <span>Priority</span>
                    <span className="sort-indicator">{getSortIcon('priority')}</span>
                  </button>
                </div>
              </div>
            )}
          </div>
          
          <button className="add-task-button" onClick={() => onAddTask('todo')}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
            Add Task
          </button>
          
          <ThemeToggle />
        </div>
      </div>

      <div className="topbar-controls">
        <div className="search-container">
          <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.35-4.35"></path>
          </svg>
          <input
            type="text"
            placeholder="Search tasks, descriptions, or tags..."
            value={searchValue}
            onChange={handleSearchChange}
            className="search-input"
          />
        </div>

        <div className="filter-chips">
          <button
            className={`filter-chip ${filters.priority === 'all' ? 'active' : ''}`}
            onClick={() => handlePriorityFilter('all')}
          >
            All
          </button>
          {PRIORITIES.map((priority) => (
            <button
              key={priority.value}
              className={`filter-chip ${filters.priority === priority.value ? 'active' : ''}`}
              onClick={() => handlePriorityFilter(priority.value)}
              data-priority={priority.value}
            >
              {priority.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TopBar;