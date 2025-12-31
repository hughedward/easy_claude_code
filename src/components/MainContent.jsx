import React from 'react';
import './MainContent.css';
import { FiEdit, FiCopy, FiPlus, FiSend, FiCpu, FiServer, FiPaperclip } from 'react-icons/fi';

const MainContent = () => {
  return (
    <div className="main-content-container">
      <header className="main-header">
        <div className="model-selector">
          gpt-4.1
        </div>
        <div className="header-icons">
          <button className="header-icon-btn"><FiEdit /></button>
          <button className="header-icon-btn"><FiCopy /></button>
          <button className="header-icon-btn"><FiPlus /></button>
        </div>
      </header>
      <div className="chat-area">
        <div className="welcome-message">
          <div className="welcome-icon-container">
            <FiCpu />
          </div>
          <h1>Good morning, LibreChat</h1>
        </div>
      </div>
      <footer className="main-footer">
         <div className="message-input-container">
          <button className="input-icon-btn"><FiPaperclip /></button>
          <textarea placeholder="Message GPT-4.1"></textarea>
          <div className="input-options">
            <button className="input-chip-btn"><FiCpu /> Code Interpreter</button>
            <button className="input-chip-btn"><FiServer /> MCP Servers</button>
          </div>
          <button className="send-btn"><FiSend /></button>
        </div>
        <div className="footer-text">
          LibreChat v0.7.7 - Every AI for Everyone.
        </div>
      </footer>
    </div>
  );
};

export default MainContent;
