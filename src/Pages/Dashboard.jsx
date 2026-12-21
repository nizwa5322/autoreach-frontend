import React, { useState } from "react";
import "./Dashboard.css";

// Dashboard component receives data and actions from App.jsx.
function Dashboard({
  leads = [],
  pendingApprovalCount = 0,
  approvals = [],
  onDeleteLead,
}) {
  // Controls the details popup when a statistics card is clicked.
  const [selectedCard, setSelectedCard] = useState(null);

  // Calculate qualified leads.
  const qualifiedLeads = leads.filter(
    (lead) => lead.status === "Qualified"
  );

  // Calculate email approval records.
  const generatedEmails = approvals;

  // Calculate emails waiting for approval.
  const pendingApprovals = approvals.filter(
    (approval) => approval.status === "Pending"
  );

  // Divide leads according to their qualification scores.
  const highScoreLeads = leads.filter((lead) => lead.score >= 80);

  const mediumScoreLeads = leads.filter(
    (lead) => lead.score >= 65 && lead.score < 80
  );

  const lowScoreLeads = leads.filter(
    (lead) => lead.score < 65
  );

  // Calculate progress percentage for the pipeline.
  const getPercentage = (value) => {
    return leads.length === 0
      ? 0
      : (value / leads.length) * 100;
  };

  // Prepare details for each clickable statistics card.
  const modalDetails = {
    totalLeads: {
      title: "Total Leads Details",
      description:
        "All leads currently available in your AutoReach workspace.",
      records: leads,
      columns: [
        { heading: "Company", field: "company" },
        { heading: "Contact", field: "contact" },
        { heading: "Industry", field: "industry" },
        { heading: "Location", field: "location" },
        { heading: "Score", field: "score" },
        { heading: "Status", field: "status" },
      ],
    },

    qualifiedLeads: {
      title: "Qualified Leads Details",
      description:
        "Leads marked as qualified in your workspace.",
      records: qualifiedLeads,
      columns: [
        { heading: "Company", field: "company" },
        { heading: "Contact", field: "contact" },
        { heading: "Industry", field: "industry" },
        { heading: "Score", field: "score" },
        { heading: "Status", field: "status" },
      ],
    },

    generatedEmails: {
      title: "Generated Emails Details",
      description:
        "Outreach emails available in the approval workflow.",
      records: generatedEmails,
      columns: [
        { heading: "Company", field: "company" },
        { heading: "Contact", field: "contact" },
        { heading: "Email Subject", field: "subject" },
        { heading: "Date", field: "date" },
        { heading: "Status", field: "status" },
      ],
    },

    pendingApprovals: {
      title: "Pending Approvals Details",
      description:
        "Emails waiting for a review decision.",
      records: pendingApprovals,
      columns: [
        { heading: "Company", field: "company" },
        { heading: "Contact", field: "contact" },
        { heading: "Email Subject", field: "subject" },
        { heading: "Date", field: "date" },
        { heading: "Status", field: "status" },
      ],
    },
  };

  // Get details for the currently selected card.
  const activeModal = selectedCard
    ? modalDetails[selectedCard]
    : null;

  // Sales pipeline stages.
  const pipelineStages = [
    {
      label: "New",
      value: leads.filter((lead) => lead.status === "New").length,
      color: "pipeline-new",
    },
    {
      label: "Researching",
      value: leads.filter(
        (lead) => lead.status === "Researching"
      ).length,
      color: "pipeline-researching",
    },
    {
      label: "Qualified",
      value: qualifiedLeads.length,
      color: "pipeline-qualified",
    },
  ];

  // Dashboard statistics cards.
  const stats = [
    {
      id: "totalLeads",
      title: "Total Leads",
      value: leads.length,
      icon: "◎",
      note: "View all discovered leads",
      color: "blue",
    },
    {
      id: "qualifiedLeads",
      title: "Qualified Leads",
      value: qualifiedLeads.length,
      icon: "✓",
      note: "View qualified leads",
      color: "green",
    },
    {
      id: "generatedEmails",
      title: "Emails Generated",
      value: generatedEmails.length,
      icon: "✉",
      note: "View outreach email records",
      color: "purple",
    },
    {
      id: "pendingApprovals",
      title: "Pending Approvals",
      value: pendingApprovalCount,
      icon: "◷",
      note: "View emails awaiting review",
      color: "orange",
    },
  ];

  // Format the current month and year.
  const currentDate = new Date().toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  return (
    <div className="page-content dashboard-page">

      {/* Welcome heading and current date */}
      <div className="dashboard-welcome">
        <div>
          <span className="dashboard-eyebrow">
            AUTOREACH WORKSPACE
          </span>

          <h1>Welcome back, Admin!</h1>

          <p>
            Here's what's happening with your sales pipeline today.
          </p>
        </div>

        <div className="dashboard-date">
          <span className="dashboard-date-icon">▦</span>
          <div>
            <small>Current Period</small>
            <strong>{currentDate}</strong>
          </div>
        </div>
      </div>

      {/* Statistics cards */}
      <div className="dashboard-stats-grid">
        {stats.map((stat) => (
          <button
            type="button"
            className="dashboard-stat-card"
            key={stat.id}
            onClick={() => setSelectedCard(stat.id)}
          >
            <div className="dashboard-stat-top">
              <span>{stat.title}</span>

              <span
                className={`dashboard-stat-icon ${stat.color}`}
              >
                {stat.icon}
              </span>
            </div>

            <h2>{stat.value}</h2>

            <div className="dashboard-stat-bottom">
              <span>{stat.note}</span>
              <span className="dashboard-stat-arrow">→</span>
            </div>
          </button>
        ))}
      </div>

      {/* Pipeline and lead score overview */}
      <div className="dashboard-overview-grid">

        {/* Sales pipeline */}
        <section className="dashboard-panel">
          <div className="dashboard-panel-heading">
            <div>
              <h3>Sales Pipeline</h3>
              <p>Track your leads across different stages.</p>
            </div>

            <span className="dashboard-panel-tag">
              Lead Progress
            </span>
          </div>

          <div className="dashboard-pipeline-list">
            {pipelineStages.map((stage) => (
              <div
                className="dashboard-pipeline-item"
                key={stage.label}
              >
                <div className="dashboard-pipeline-info">
                  <span>{stage.label}</span>
                  <strong>{stage.value}</strong>
                </div>

                <div className="dashboard-progress-track">
                  <div
                    className={`dashboard-progress-fill ${stage.color}`}
                    style={{
                      width: `${getPercentage(stage.value)}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="dashboard-pipeline-footer">
            <span>Total leads in pipeline</span>
            <strong>{leads.length}</strong>
          </div>
        </section>

        {/* Lead score distribution */}
        <section className="dashboard-panel">
          <div className="dashboard-panel-heading">
            <div>
              <h3>Lead Score Distribution</h3>
              <p>Understand your lead qualification scores.</p>
            </div>

            <span className="dashboard-panel-tag">
              Score Overview
            </span>
          </div>

          <div className="dashboard-score-list">
            <div className="dashboard-score-item">
              <div className="dashboard-score-label">
                <span className="dashboard-score-dot high" />
                <span>High Score</span>
              </div>
              <strong>{highScoreLeads.length}</strong>
            </div>

            <div className="dashboard-score-item">
              <div className="dashboard-score-label">
                <span className="dashboard-score-dot medium" />
                <span>Medium Score</span>
              </div>
              <strong>{mediumScoreLeads.length}</strong>
            </div>

            <div className="dashboard-score-item">
              <div className="dashboard-score-label">
                <span className="dashboard-score-dot low" />
                <span>Low Score</span>
              </div>
              <strong>{lowScoreLeads.length}</strong>
            </div>
          </div>

          <div className="dashboard-score-summary">
            <div>
              <strong>{leads.length}</strong>
              <span>Total leads analyzed</span>
            </div>

            <span className="dashboard-score-summary-icon">
              ↗
            </span>
          </div>
        </section>
      </div>

      {/* Recent leads */}
      <section className="dashboard-panel dashboard-table-panel">
        <div className="dashboard-panel-heading">
          <div>
            <h3>Recent Leads</h3>
            <p>
              Latest companies added to your sales pipeline.
            </p>
          </div>

          <span className="dashboard-panel-tag">
            Latest Records
          </span>
        </div>

        <div className="dashboard-table-wrapper">
          <table className="dashboard-table">
            <thead>
              <tr>
                <th>COMPANY</th>
                <th>CONTACT</th>
                <th>INDUSTRY</th>
                <th>LEAD SCORE</th>
                <th>STATUS</th>
                <th>ACTION</th>
              </tr>
            </thead>

            <tbody>
              {leads.slice(0, 4).map((lead) => (
                <tr key={lead.id}>
                  <td>
                    <strong>{lead.company || "—"}</strong>
                  </td>

                  <td>{lead.contact || "—"}</td>

                  <td>{lead.industry || "—"}</td>

                  <td>
                    <span
                      className={`dashboard-score-pill ${
                        lead.score >= 80
                          ? "high"
                          : lead.score >= 65
                          ? "medium"
                          : "low"
                      }`}
                    >
                      {lead.score}
                    </span>
                  </td>

                  <td>
                    <span
                      className={`dashboard-status-pill ${
                        String(lead.status || "")
                          .toLowerCase()
                          .replace(/\s+/g, "-")
                      }`}
                    >
                      {lead.status || "Unknown"}
                    </span>
                  </td>

                  <td>
                    <button
                      type="button"
                      className="dashboard-remove-button"
                      onClick={() => onDeleteLead?.(lead.id)}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}

              {leads.length === 0 && (
                <tr>
                  <td colSpan="6">
                    <div className="dashboard-empty-table">
                      No leads are available yet.
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Statistics details popup */}
      {activeModal && (
        <div
          className="dashboard-modal-overlay"
          onClick={() => setSelectedCard(null)}
        >
          <div
            className="dashboard-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="dashboard-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="dashboard-modal-header">
              <div>
                <span className="dashboard-eyebrow">
                  AUTOREACH DETAILS
                </span>

                <h2 id="dashboard-modal-title">
                  {activeModal.title}
                </h2>

                <p>{activeModal.description}</p>
              </div>

              <button
                type="button"
                className="dashboard-modal-close"
                onClick={() => setSelectedCard(null)}
                aria-label="Close details"
              >
                ×
              </button>
            </div>

            <div className="dashboard-modal-body">
              {activeModal.records.length > 0 ? (
                <div className="dashboard-modal-table-wrapper">
                  <table className="dashboard-modal-table">
                    <thead>
                      <tr>
                        {activeModal.columns.map((column) => (
                          <th key={column.field}>
                            {column.heading}
                          </th>
                        ))}
                      </tr>
                    </thead>

                    <tbody>
                      {activeModal.records.map((record, index) => (
                        <tr key={record.id ?? index}>
                          {activeModal.columns.map((column) => (
                            <td key={column.field}>
                              {record[column.field] ?? "—"}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="dashboard-modal-empty">
                  <span>◎</span>
                  <h3>No records available</h3>
                  <p>
                    There are currently no records to display
                    in this section.
                  </p>
                </div>
              )}
            </div>

            <div className="dashboard-modal-footer">
              <button
                type="button"
                className="dashboard-modal-primary"
                onClick={() => setSelectedCard(null)}
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;