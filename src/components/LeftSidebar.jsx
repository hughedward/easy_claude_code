import React from 'react';
import './LeftSidebar.css';
import { FiPlus, FiMessageSquare, FiBookmark, FiCode, FiGitPullRequest, FiCpu, FiCompass, FiMusic, FiTool, FiFilm, FiZap } from 'react-icons/fi';

const LeftSidebar = () => {
  return (
    <div className="left-sidebar">
      <div className="sidebar-header">
        <button className="new-chat-btn">
          <FiPlus /> New chat
        </button>
      </div>
      <div className="search-messages">
        <input type="text" placeholder="Search messages" />
      </div>
      <div className="sidebar-section">
        <h2 className="section-title">Bookmarks</h2>
        <nav className="chat-history">
          <ul>
            <li><a href="#"><FiCompass className="sidebar-icon" />AI Assistance Tips</a></li>
            <li><a href="#"><FiGitPullRequest className="sidebar-icon" />Pull PR From Repo</a></li>
            <li><a href="#"><FiCode className="sidebar-icon" />Remove break-all class</a></li>
          </ul>
        </nav>
      </div>
       <div className="sidebar-section">
        <nav className="chat-history">
          <ul>
            <li><a href="#"><FiCpu className="sidebar-icon" />Evolution Of Computers...</a></li>
            <li><a href="#"><FiZap className="sidebar-icon" />Cool Artifacts for Show...</a></li>
            <li><a href="#"><FiMessageSquare className="sidebar-icon" />Understanding Climate...</a></li>
            <li><a href="#"><FiMusic className="sidebar-icon" />Best Apps for Learning...</a></li>
            <li><a href="#"><FiTool className="sidebar-icon" />How to Start Running for...</a></li>
            <li><a href="#"><FiMessageSquare className="sidebar-icon" />Turn on living room light...</a></li>
            <li><a href="#"><FiBookmark className="sidebar-icon" />Is This a Good Invest...</a></li>
          </ul>
        </nav>
      </div>
      <div className="user-menu">
        <span>LibreChat</span>
      </div>
    </div>
  );
};

export default LeftSidebar;
