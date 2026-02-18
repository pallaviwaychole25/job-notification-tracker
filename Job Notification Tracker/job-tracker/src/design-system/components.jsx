import React from 'react';

export const TopBar = ({ projectName, step, totalSteps, status }) => (
  <div className="top-bar">
    <div className="top-bar-left">{projectName}</div>
    <div className="top-bar-center">Step {step} / {totalSteps}</div>
    <div className="top-bar-right">
      <span className={`badge badge-${status.toLowerCase().replace(' ', '-')}`}>
        {status}
      </span>
    </div>
  </div>
);

export const ContextHeader = ({ title, subtitle }) => (
  <div className="context-header">
    <h1>{title}</h1>
    <p>{subtitle}</p>
  </div>
);

export const MainContent = ({ children }) => (
  <div className="main-content">{children}</div>
);

export const PrimaryWorkspace = ({ children }) => (
  <div className="primary-workspace">{children}</div>
);

export const SecondaryPanel = ({ children }) => (
  <div className="secondary-panel">{children}</div>
);

export const SecondaryPanelSection = ({ title, description, prompt, actions }) => (
  <div className="secondary-panel-section">
    {title && <h3>{title}</h3>}
    {description && <p>{description}</p>}
    {prompt && <div className="prompt-box">{prompt}</div>}
    {actions && <div className="action-buttons">{actions}</div>}
  </div>
);

export const ProofFooter = ({ items, onCheck }) => (
  <div className="proof-footer">
    <div className="proof-checklist">
      {items.map((item, i) => (
        <div key={i} className="proof-item">
          <input
            type="checkbox"
            checked={item.checked}
            onChange={() => onCheck(i)}
          />
          <span>{item.label}</span>
        </div>
      ))}
    </div>
  </div>
);

export const Button = ({ variant = 'primary', children, ...props }) => (
  <button className={`btn btn-${variant}`} {...props}>
    {children}
  </button>
);

export const Input = ({ error, ...props }) => (
  <input className={`input ${error ? 'input-error' : ''}`} {...props} />
);

export const Card = ({ children }) => (
  <div className="card">{children}</div>
);

export const EmptyState = ({ title, description, action }) => (
  <div className="empty-state">
    <h3>{title}</h3>
    <p>{description}</p>
    {action}
  </div>
);

export const ErrorState = ({ title, description }) => (
  <div className="error-state">
    <h3>{title}</h3>
    <p>{description}</p>
  </div>
);

export const SuccessMessage = ({ children }) => (
  <div className="success-message">{children}</div>
);
