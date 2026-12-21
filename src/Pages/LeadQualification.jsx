import "./LeadQualification.css";
function LeadQualification({
  leads,
  handleRunQualification,
  qualifiedCount,
  reviewCount,
  disqualifiedCount,
  pendingCount,
  qualificationMessage,
  filteredQualificationLeads,
  qualificationFilter,
  setQualificationFilter,
  selectedQualificationLead,
  setSelectedQualificationLead,
  qualificationComplete
}) {
  // Close the popup when the user clicks outside it.
  const closeDetails = () => {
    setSelectedQualificationLead(null);
  };

  return (
    <div className="page-content">

      {/* Page heading and qualification button */}
      <div className="page-heading">
        <div>
          <p className="eyebrow">LEAD EVALUATION WORKSPACE</p>
          <h1>Lead Qualification</h1>
          <p className="page-subtitle">
            Evaluate discovered leads, review their fit, and identify promising sales opportunities.
          </p>
        </div>

        <button
          className="primary-button"
          onClick={handleRunQualification}
        >
          ✦ Run Qualification
        </button>
      </div>

      {/* Qualification introduction banner */}
      <section className="discovery-banner">
        <div className="discovery-banner-icon">✓</div>

        <div className="discovery-banner-copy">
          <h3>AI-powered lead evaluation</h3>
          <p>
            Review lead scores, company fit, decision-maker roles, and
            supporting evidence before moving to outreach.
          </p>
        </div>

        <div className="discovery-banner-count">
          <strong>{leads.length}</strong>
          <span>Leads to evaluate</span>
        </div>
      </section>

      {/* Qualification statistics */}
      <div className="discovery-stats">

        <div className="discovery-stat-card">
          <span>Qualified</span>
          <strong>{qualifiedCount}</strong>
          <small>Score 80–100</small>
        </div>

        <div className="discovery-stat-card">
          <span>Needs Review</span>
          <strong>{reviewCount}</strong>
          <small>Score 65–79</small>
        </div>

        <div className="discovery-stat-card">
          <span>Disqualified</span>
          <strong>{disqualifiedCount}</strong>
          <small>Score below 65</small>
        </div>

        <div className="discovery-stat-card">
          <span>Pending</span>
          <strong>{pendingCount}</strong>
          <small>Not evaluated yet</small>
        </div>

      </div>

      {/* Qualification status message */}
      {qualificationMessage && (
        <div className="discovery-message">
          {qualificationMessage}
        </div>
      )}

      {/* Qualification results table */}
      <section className="content-card discovery-results">

        <div className="section-heading">
          <div>
            <h3>Qualification Results</h3>
            <p>
              Review each lead's evaluation and qualification status.
            </p>
          </div>

          <span className="results-count">
            {filteredQualificationLeads.length} results
          </span>
        </div>

        {/* Qualification filter */}
        <div className="lead-filters">
          <select
            value={qualificationFilter}
            onChange={(event) => setQualificationFilter(event.target.value)}
            aria-label="Filter qualification results"
          >
            <option>All Results</option>
            <option>Pending</option>
            <option>Qualified</option>
            <option>Needs Review</option>
            <option>Disqualified</option>
          </select>
        </div>

        {/* Lead qualification table */}
        <div className="table-wrapper">
          <table className="lead-table">

            <thead>
              <tr>
                <th>COMPANY & CONTACT</th>
                <th>INDUSTRY</th>
                <th>LEAD SCORE</th>
                <th>QUALIFICATION</th>
                <th>REVIEW</th>
              </tr>
            </thead>

            <tbody>
              {filteredQualificationLeads.map((lead) => (
                <tr key={lead.id}>

                  <td>
                    <strong>{lead.company}</strong>
                    <span className="contact-subtext">
                      {lead.contact} · {lead.title}
                    </span>
                  </td>

                  <td>{lead.industry}</td>

                  <td>
                    <span
                      className={`score-pill ${
                        lead.qualificationScore >= 80
                          ? "high"
                          : lead.qualificationScore >= 65
                          ? "medium"
                          : "low-score"
                      }`}
                    >
                      {lead.qualificationScore}
                    </span>
                  </td>

                  <td>
                    <span
                      className={`status-pill ${lead.qualificationStatus
                        .toLowerCase()
                        .replaceAll(" ", "-")}`}
                    >
                      {lead.qualificationStatus}
                    </span>
                  </td>

                  <td>
                    <button
                      className="text-button"
                      onClick={() => setSelectedQualificationLead(lead)}
                    >
                      View Details →
                    </button>
                  </td>

                </tr>
              ))}

              {/* Show message if no matching leads exist */}
              {filteredQualificationLeads.length === 0 && (
                <tr>
                  <td colSpan="5" className="empty-cell">
                    No leads found for this qualification filter.
                  </td>
                </tr>
              )}

            </tbody>
          </table>
        </div>

      </section>

      {/* Qualification details popup */}
      {selectedQualificationLead && (
        <div
          className="lead-modal-overlay"
          onClick={closeDetails}
        >
          <div
            className="lead-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="qualification-modal-title"
            onClick={(event) => event.stopPropagation()}
          >

            {/* Popup heading */}
            <div className="lead-modal-header">
              <div>
                <p className="eyebrow">QUALIFICATION REPORT</p>

                <h2 id="qualification-modal-title">
                  {selectedQualificationLead.company}
                </h2>

                <p>
                  {selectedQualificationLead.contact} ·{" "}
                  {selectedQualificationLead.title}
                </p>
              </div>

              <button
                className="lead-modal-close"
                onClick={closeDetails}
                aria-label="Close popup"
              >
                ×
              </button>
            </div>

            {/* Qualification score and status */}
            <div className="lead-details-grid">

              <div className="lead-detail-item">
                <span>Qualification Score</span>
                <strong>
                  {selectedQualificationLead.qualificationScore ?? 0}/100
                </strong>
              </div>

              <div className="lead-detail-item">
                <span>Evaluation Status</span>
                <strong>
                  <span
                    className={`status-pill ${
                      (selectedQualificationLead.qualificationStatus || "Pending")
                        .toLowerCase()
                        .replaceAll(" ", "-")
                    }`}
                  >
                    {selectedQualificationLead.qualificationStatus || "Pending"}
                  </span>
                </strong>
              </div>

              <div className="lead-detail-item">
                <span>Industry</span>
                <strong>{selectedQualificationLead.industry}</strong>
              </div>

              <div className="lead-detail-item">
                <span>Contact Person</span>
                <strong>{selectedQualificationLead.contact}</strong>
              </div>

            </div>

            {/* Qualification reasons */}
            <div className="qualification-popup-section">
              <h3>Why This Lead Received This Result</h3>

              {selectedQualificationLead.qualification?.reasons?.length > 0 ? (
                <ul>
                  {selectedQualificationLead.qualification.reasons.map(
                    (reason, index) => (
                      <li key={index}>{reason}</li>
                    )
                  )}
                </ul>
              ) : (
                <p className="page-subtitle">
                  Run qualification to generate evaluation reasons for this lead.
                </p>
              )}
            </div>

            {/* Supporting evidence */}
            <div className="qualification-popup-section">
              <h3>Available Evidence</h3>

              {selectedQualificationLead.qualification?.evidence?.length > 0 ? (
                <ul>
                  {selectedQualificationLead.qualification.evidence.map(
                    (item, index) => (
                      <li key={index}>{item}</li>
                    )
                  )}
                </ul>
              ) : (
                <p className="page-subtitle">
                  Company and contact information is available from the Lead Discovery sample data.
                </p>
              )}
            </div>

            {/* Popup footer */}
            <div className="lead-modal-footer">
              <button
                className="primary-button"
                onClick={closeDetails}
              >
                Close Details
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Qualification information message */}
      {!qualificationComplete && (
        <p className="info-note">
          ⓘ Qualification has not been run yet. Select Run Qualification
          to evaluate the sample leads.
        </p>
      )}

      {qualificationComplete && (
        <p className="info-note">
          ⓘ Demo mode: qualification scores and evidence are generated
          from sample lead data. Real AI evaluation will be connected
          with the backend later.
        </p>
      )}

    </div>
  );
}

// Export Lead Qualification component.
export default LeadQualification;
