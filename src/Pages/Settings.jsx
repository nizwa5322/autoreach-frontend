
import React, { useState } from "react";
import "./Settings.css";

// Main Settings component.
function Settings() {
  const [activeTab, setActiveTab] = useState("General");
  const [appMode, setAppMode] = useState("Simple");
  const [approvalMode, setApprovalMode] = useState(true);
  const [testMode, setTestMode] = useState(false);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [agentAutomation, setAgentAutomation] = useState(true);
  const [allowedEmail, setAllowedEmail] = useState("demo@example.com");
  const [workspaceName, setWorkspaceName] = useState("AutoReach Workspace");
  const [saveMessage, setSaveMessage] = useState("");

  // Available settings sections.
  const tabs = [
    "General",
    "AI Agents",
    "Email & Outreach",
    "Safety & Approval",
    "Notifications",
  ];

  // Reusable toggle switch.
  const Toggle = ({ checked, onChange }) => (
    <button
      type="button"
      className={`settings-toggle ${checked ? "active" : ""}`}
      onClick={() => onChange(!checked)}
      aria-pressed={checked}
    >
      <span className="settings-toggle-circle" />
    </button>
  );

  // Save settings in the frontend demo.
  const handleSave = () => {
    setSaveMessage("Settings saved successfully in this demo!");
  };

  // Display only the selected settings section.
  const renderSelectedSettings = () => {
    switch (activeTab) {
      case "General":
        return (
          <div className="settings-card">
            <h2 className="settings-card-title">General Settings</h2>
            <p className="settings-card-description">
              Manage your basic workspace information and application preferences.
            </p>

            <label className="settings-label">Workspace Name</label>
            <input
              className="settings-input"
              value={workspaceName}
              onChange={(event) => setWorkspaceName(event.target.value)}
            />

            <label className="settings-label">Application Mode</label>
            <select
              className="settings-select"
              value={appMode}
              onChange={(event) => setAppMode(event.target.value)}
            >
              <option value="Simple">Simple Mode</option>
              <option value="Advanced">Advanced Mode</option>
            </select>
          </div>
        );

      case "AI Agents":
        return (
          <div className="settings-card">
            <h2 className="settings-card-title">
              AI Agent Configuration
            </h2>
            <p className="settings-card-description">
              Control how AI agents operate in your workspace.
            </p>

            <div className="settings-row">
              <div>
                <div className="settings-row-title">
                  Enable AI Agent Automation
                </div>
                <div className="settings-row-description">
                  Allow agents to process assigned tasks automatically.
                </div>
              </div>

              <Toggle
                checked={agentAutomation}
                onChange={setAgentAutomation}
              />
            </div>
          </div>
        );

      case "Email & Outreach":
        return (
          <div className="settings-card">
            <h2 className="settings-card-title">Email & Outreach</h2>
            <p className="settings-card-description">
              Configure your demo email outreach preferences.
            </p>

            <label className="settings-label">
              Test Mode Allow-list Email
            </label>

            <input
              className="settings-input"
              type="email"
              value={allowedEmail}
              onChange={(event) => setAllowedEmail(event.target.value)}
            />
          </div>
        );

      case "Safety & Approval":
        return (
          <div className="settings-card">
            <h2 className="settings-card-title">
              Safety & Approval Controls
            </h2>
            <p className="settings-card-description">
              Manage important safeguards before outreach activities.
            </p>

            <div className="settings-row">
              <div>
                <div className="settings-row-title">Approval Mode</div>
                <div className="settings-row-description">
                  Require approval before sending outreach emails.
                </div>
              </div>

              <Toggle
                checked={approvalMode}
                onChange={setApprovalMode}
              />
            </div>

            <div className="settings-row">
              <div>
                <div className="settings-row-title">Test Mode</div>
                <div className="settings-row-description">
                  Restrict demo outreach to the allow-list email address.
                </div>
              </div>

              <Toggle
                checked={testMode}
                onChange={setTestMode}
              />
            </div>

            <div className="settings-safety-note">
              Safety reminder: Approval Mode is enabled by default.
              These controls are frontend demonstrations and do not
              enforce real email restrictions.
            </div>
          </div>
        );

      case "Notifications":
        return (
          <div className="settings-card">
            <h2 className="settings-card-title">
              Notification Settings
            </h2>
            <p className="settings-card-description">
              Manage the notifications you receive from AutoReach.
            </p>

            <div className="settings-row">
              <div>
                <div className="settings-row-title">
                  Email Notifications
                </div>
                <div className="settings-row-description">
                  Receive notifications about email and outreach activity.
                </div>
              </div>

              <Toggle
                checked={emailNotifications}
                onChange={setEmailNotifications}
              />
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="settings-page">
      {/* Page heading. */}
      <h1 className="settings-heading">Settings</h1>

      <p className="settings-subtitle">
        Manage your workspace, automation preferences and security controls.
      </p>

      {/* Settings navigation and selected content. */}
      <div className="settings-layout">

        {/* Navigation tabs. */}
        <div className="settings-navigation">
          {tabs.map((item) => (
            <button
              key={item}
              type="button"
              className={`settings-nav-item ${
                activeTab === item ? "selected" : ""
              }`}
              onClick={() => {
                setActiveTab(item);
                setSaveMessage("");
              }}
            >
              {item}
              <span className="settings-nav-arrow">›</span>
            </button>
          ))}
        </div>

        {/* Selected settings section. */}
        <div className="settings-content">
          {renderSelectedSettings()}

          <div className="settings-save-area">
            <button
              className="settings-save-button"
              onClick={handleSave}
            >
              Save Changes
            </button>

            {saveMessage && (
              <span className="settings-save-message">
                {saveMessage}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Settings;
