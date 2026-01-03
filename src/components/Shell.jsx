import React from 'react';
import './Shell.css';

const Shell = ({ children }) => {
  return (
    <div className="shell">
      <div className="shell-content">
        {children}
      </div>
    </div>
  );
};

export default Shell;
