import React from 'react';
import './RightSidebar.css';
import { FiRotateCw, FiBox, FiUsers, FiSettings, FiHelpCircle, FiDownload } from 'react-icons/fi';


const RightSidebar = () => {
  return (
    <div className="right-sidebar">
      <div className="sidebar-icons">
        <button className="icon-btn"><FiRotateCw /></button>
        <button className="icon-btn"><FiBox /></button>
        <button className="icon-btn"><FiUsers /></button>
        <button className="icon-btn"><FiSettings /></button>
        <button className="icon-btn"><FiHelpCircle /></button>
        <button className="icon-btn"><FiDownload /></button>
      </div>
    </div>
  );
};

export default RightSidebar;
