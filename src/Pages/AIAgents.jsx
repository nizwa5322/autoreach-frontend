import React, { useMemo, useState } from "react";

// Import the stylesheet for the AI Agents module.
import "./AIAgents.css";

// Store the 11 AI Agents defined in the AutoReach documentation.
const agentsData = [
  {
    id: "A1",
    name: "Knowledge (RAG) Agent",
    responsibility: "Processes company documents, creates searchable knowledge indexes, and retrieves relevant information.",
    status: "Active",
    category: "Knowledge Management"
  },
  {
    id: "A2",
    name: "ICP & Query Agent",
    responsibility: "Understands the Ideal Customer Profile and generates relevant search queries.",
    status: "Active",
    category: "Lead Discovery"
  },
  {
    id: "A3",
    name: "Discovery Agent",
    responsibility: "Searches for potential companies and collects candidate leads.",
    status: "Running",
    category: "Lead Discovery"
  },
  {
    id: "A4",
    name: "Filter Agent",
    responsibility: "Removes irrelevant websites, directories, duplicate records, and excluded domains.",
    status: "Active",
    category: "Lead Discovery"
  },
  {
    id: "A5",
    name: "Research Agent",
    responsibility: "Researches company websites and news to collect useful evidence and information.",
    status: "Idle",
    category: "Lead Research"
  },
  {
    id: "A6",
    name: "Scoring Agent",
    responsibility: "Calculates lead scores, explains matching results, and qualifies or rejects leads.",
    status: "Active",
    category: "Lead Qualification"
  },
  {
    id: "A7",
    name: "Outreach Writer Agent",
    responsibility: "Creates personalized outreach emails using company research and knowledge base information.",
    status: "Active",
    category: "Email Outreach"
  },
  {
    id: "A8",
    name: "Email Dispatch Agent",
    responsibility: "Manages email approval rules, sending limits, and do-not-contact restrictions.",
    status: "Paused",
    category: "Email Outreach"
  },
  {
    id: "A9",
    name: "Reply Handler Agent",
    responsibility: "Checks incoming replies, identifies their type, and prepares relevant responses.",
    status: "Idle",
    category: "Communication"
  },
  {
    id: "A10",
    name: "Follow-up Agent",
    responsibility: "Schedules and manages follow-up emails when prospects do not respond.",
    status: "Active",
    category: "Communication"
  },
  {
    id: "A11",
    name: "Meeting & Notification Agent",
    responsibility: "Handles simulated meeting bookings and sends dashboard or WhatsApp notifications.",
    status: "Idle",
    category: "Communication"
  }
];

// Main AI Agents component.
function AIAgents() {

  // Store the text entered in the search field.
  const [searchTerm, setSearchTerm] = useState("");

  // Store the selected agent for the details section.
  const [selectedAgent, setSelectedAgent] = useState(null);
  // Maintain the individual status of every AI Agent.
const [agents, setAgents] = useState(agentsData);

  // Filter agents according to the search text.
  const filteredAgents = useMemo(() => {
    return agents.filter((agent) =>
      agent.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      agent.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      agent.category.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, agents]);

  // Calculate the number of agents in each status.

  // Toggle an individual AI Agent between Active and Paused.
  const toggleAgentStatus = (agentId) => {
    setAgents((previousAgents) =>
      previousAgents.map((agent) =>
        agent.id === agentId
          ? {
              ...agent,
              status: agent.status === "Paused" ? "Active" : "Paused"
            }
          : agent
      )
    );
  };

  const activeCount = agents.filter((agent) => agent.status === "Active").length;
  const runningCount = agents.filter((agent) => agent.status === "Running").length;
  const idleCount = agents.filter((agent) => agent.status === "Idle").length;
  const pausedCount = agents.filter((agent) => agent.status === "Paused").length;

  return (
    <div className="ai-agents-page">

      {/* Page heading and introduction. */}
      <div className="ai-agents-heading">
        <div>
          <p className="ai-agents-eyebrow">AUTOMATION MANAGEMENT</p>
          <h1>AI Agents</h1>
          <p className="ai-agents-subtitle">
            Monitor and manage the specialized AI agents powering AutoReach.
          </p>
        </div>
      </div>

      {/* Display summary cards for agent statistics. */}
      <div className="agent-stats-grid">

        <div className="agent-stat-card">
          <span>Total Agents</span>
          <h2>{agentsData.length}</h2>
          <p>Specialized AI agents</p>
        </div>

        <div className="agent-stat-card">
          <span>Active</span>
          <h2>{activeCount}</h2>
          <p>Ready for operations</p>
        </div>

        <div className="agent-stat-card">
          <span>Running</span>
          <h2>{runningCount}</h2>
          <p>Currently processing</p>
        </div>

        <div className="agent-stat-card">
          <span>Idle / Paused</span>
          <h2>{idleCount + pausedCount}</h2>
          <p>Not currently processing</p>
        </div>

      </div>

      {/* Search field for finding a specific agent. */}
      <div className="agents-toolbar">
        <div>
          <h2>Agent Directory</h2>
          <p>View the responsibilities and current status of each agent.</p>
        </div>

        <input
          type="text"
          placeholder="Search agents..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          aria-label="Search AI agents"
        />
      </div>

      {/* Display all matching agent cards. */}
      <div className="agents-grid">

        {filteredAgents.map((agent) => (

          <div className="agent-card" key={agent.id}>

            <div className="agent-card-top">
              <span className="agent-id">{agent.id}</span>

              <span className={`agent-status status-${agent.status.toLowerCase()}`}>
                {agent.status}
              </span>
            </div>

            <h3>{agent.name}</h3>

            <p className="agent-category">{agent.category}</p>

            <p className="agent-description">
              {agent.responsibility}
            </p>

            
<div className="agent-card-actions">

  {/* Open the selected agent's details. */}
  <button
    className="agent-details-button"
    onClick={() => setSelectedAgent(agent)}
  >
    View Details
  </button>

  {/* Individually activate or pause this agent. */}
  <button
    className={`agent-toggle-button ${
      agent.status === "Paused" ? "activate-agent" : "pause-agent"
    }`}
    onClick={() => toggleAgentStatus(agent.id)}
  >
    {agent.status === "Paused" ? "Activate" : "Pause"}
  </button>

</div>


          </div>

        ))}

      </div>

      {/* Display a message when no matching agent is found. */}
      {filteredAgents.length === 0 && (
        <div className="no-agents-found">
          No AI agents found matching "{searchTerm}".
        </div>
      )}

      {/* Display detailed information about the selected agent. */}
      {selectedAgent && (
        <div
          className="agent-modal-overlay"
          onClick={() => setSelectedAgent(null)}
        >
          <div
            className="agent-modal"
            onClick={(event) => event.stopPropagation()}
          >

            <div className="agent-modal-header">
              <div>
                <span className="agent-id">{selectedAgent.id}</span>
                <h2>{selectedAgent.name}</h2>
              </div>

              <button
                className="agent-modal-close"
                onClick={() => setSelectedAgent(null)}
                aria-label="Close details"
              >
                ×
              </button>
            </div>

            <p className="agent-modal-label">RESPONSIBILITY</p>
            <p>{selectedAgent.responsibility}</p>

            <p className="agent-modal-label">CATEGORY</p>
            <p>{selectedAgent.category}</p>

            <p className="agent-modal-label">CURRENT STATUS</p>
            <span className={`agent-status status-${selectedAgent.status.toLowerCase()}`}>
              {selectedAgent.status}
            </span>

            <p className="agent-demo-note">
              This is a frontend demonstration. Actual agent execution
              will require backend integration.
            </p>

          </div>
        </div>
      )}

    </div>
  );
}

// Make the component available for use in App.jsx.
export default AIAgents;