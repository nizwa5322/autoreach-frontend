import "./LeadDiscovery.css";
// Import useState to manage the selected lead and popup visibility.
import { useState } from "react";

function LeadDiscovery({
  leads,
  handleDiscoverLeads,
  icp,
  setActivePage,
  discoveryMessage,
  filteredLeads,
  leadSearch,
  setLeadSearch,
  industryFilter,
  setIndustryFilter,
  locationFilter,
  setLocationFilter,
  statusFilter,
  setStatusFilter
}) {
  // Store the lead selected by the user for the details popup.
  const [selectedLead, setSelectedLead] = useState(null);

  // Open the popup and display the selected lead's information.
  const handleLeadClick = (lead) => {
    setSelectedLead(lead);
  };

  // Close the lead details popup.
  const closeLeadPopup = () => {
    setSelectedLead(null);
  };

  return (
    <div className="page-content">

      {/* Page heading and Find Leads button */}
      <div className="page-heading">
        <div>
          <p className="eyebrow">PROSPECTING WORKSPACE</p>
          <h1>Lead Discovery</h1>
          <p className="page-subtitle">
            Find potential companies and decision-makers that match your ideal customer profile.
          </p>
        </div>

        <button
          className="primary-button discover-main-button"
          onClick={handleDiscoverLeads}
        >
          ✦ Find Leads
        </button>
      </div>

      {/* Discovery introduction banner */}
      <section className="discovery-banner">
        <div className="discovery-banner-icon">⌕</div>

        <div className="discovery-banner-copy">
          <h3>Discover your next potential customers</h3>
          <p>
            Use your customer profile to guide prospect discovery and explore potential business leads.
          </p>
        </div>

        <div className="discovery-banner-count">
          <strong>{leads.length}</strong>
          <span>Sample leads</span>
        </div>
      </section>

      {/* ICP targeting criteria */}
      <section className="content-card icp-criteria-card">
        <div className="section-heading">
          <div>
            <h3>Targeting Criteria</h3>
            <p>Based on your Ideal Customer Profile</p>
          </div>

          <button
            className="text-button"
            onClick={() => setActivePage("Ideal Customer Profile")}
          >
            Edit ICP →
          </button>
        </div>

        <div className="criteria-chips">
          <span>
            <small>INDUSTRY</small>
            {icp.industry || "Not specified"}
          </span>

          <span>
            <small>COMPANY SIZE</small>
            {icp.companySize}
          </span>

          <span>
            <small>LOCATION</small>
            {icp.location || "Not specified"}
          </span>

          <span>
            <small>REVENUE</small>
            {icp.revenue}
          </span>
        </div>
      </section>

      {/* Lead discovery statistics */}
      <div className="discovery-stats">

        <div className="discovery-stat-card">
          <span>Total Discovered</span>
          <strong>{leads.length}</strong>
          <small>Potential companies</small>
        </div>

        <div className="discovery-stat-card">
          <span>High Match</span>
          <strong>
            {leads.filter((lead) => lead.score >= 80).length}
          </strong>
          <small>Score 80 and above</small>
        </div>

        <div className="discovery-stat-card">
          <span>Researching</span>
          <strong>
            {leads.filter((lead) => lead.status === "Researching").length}
          </strong>
          <small>Under evaluation</small>
        </div>

        <div className="discovery-stat-card">
          <span>New Leads</span>
          <strong>
            {leads.filter((lead) => lead.status === "New").length}
          </strong>
          <small>Recently discovered</small>
        </div>

      </div>

      {/* Discovery result message */}
      {discoveryMessage && (
        <div className="discovery-message">
          {discoveryMessage}
        </div>
      )}

      {/* Discovered leads table */}
      <section className="content-card discovery-results">

        <div className="section-heading">
          <div>
            <h3>Discovered Leads</h3>
            <p>Review companies and their potential decision-makers.</p>
          </div>

          <span className="results-count">
            {filteredLeads.length} results
          </span>
        </div>

        {/* Search and filter controls */}
        <div className="lead-filters">

          <input
            className="search-input lead-search"
            type="search"
            placeholder="Search company, contact or keyword..."
            value={leadSearch}
            onChange={(event) => setLeadSearch(event.target.value)}
          />

          <select
            value={industryFilter}
            onChange={(event) => setIndustryFilter(event.target.value)}
            aria-label="Filter by industry"
          >
            <option>All Industries</option>
            <option>Technology</option>
            <option>Software</option>
            <option>IT Services</option>
            <option>Marketing</option>
          </select>

          <select
            value={locationFilter}
            onChange={(event) => setLocationFilter(event.target.value)}
            aria-label="Filter by location"
          >
            <option>All Locations</option>
            <option>USA</option>
            <option>UK</option>
            <option>Canada</option>
            <option>Australia</option>
            <option>UAE</option>
          </select>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            aria-label="Filter by status"
          >
            <option>All Statuses</option>
            <option>Qualified</option>
            <option>Researching</option>
            <option>New</option>
          </select>

        </div>

        {/* Lead information table */}
        <div className="table-wrapper">
          <table className="lead-table">

            <thead>
              <tr>
                <th>COMPANY & CONTACT</th>
                <th>INDUSTRY</th>
                <th>LOCATION</th>
                <th>COMPANY SIZE</th>
                <th>LEAD SCORE</th>
                <th>STATUS</th>
                <th>SOURCE</th>
              </tr>
            </thead>

            <tbody>
              {filteredLeads.map((lead) => (
                <tr
                  key={lead.id}
                  className="clickable-lead-row"
                  onClick={() => handleLeadClick(lead)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      handleLeadClick(lead);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`View details for ${lead.company}`}
                >

                  <td>
                    <strong>{lead.company}</strong>
                    <span className="contact-subtext">
                      {lead.contact} · {lead.title}
                    </span>
                  </td>

                  <td>{lead.industry}</td>
                  <td>{lead.location}</td>
                  <td>{lead.employees}</td>

                  <td>
                    <span
                      className={`score-pill ${
                        lead.score >= 80
                          ? "high"
                          : lead.score >= 65
                          ? "medium"
                          : "low-score"
                      }`}
                    >
                      {lead.score}
                    </span>
                  </td>

                  <td>
                    <span className={`status-pill ${lead.status.toLowerCase()}`}>
                      {lead.status}
                    </span>
                  </td>

                  <td>{lead.source}</td>

                </tr>
              ))}

              {/* Message when no leads match the filters */}
              {filteredLeads.length === 0 && (
                <tr>
                  <td colSpan="7" className="empty-cell">
                    No leads match these filters. Try changing your search or filters.
                  </td>
                </tr>
              )}

            </tbody>
          </table>
        </div>

      </section>

      {/* Lead details popup */}
      {selectedLead && (
        <div
          className="lead-modal-overlay"
          onClick={closeLeadPopup}
        >
          <div
            className="lead-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="lead-modal-title"
            onClick={(event) => event.stopPropagation()}
          >

            {/* Popup heading and close button */}
            <div className="lead-modal-header">
              <div>
                <p className="eyebrow">LEAD INFORMATION</p>
                <h2 id="lead-modal-title">
                  {selectedLead.company}
                </h2>
                <p>Complete details of this discovered lead.</p>
              </div>

              <button
                className="lead-modal-close"
                onClick={closeLeadPopup}
                aria-label="Close popup"
              >
                ×
              </button>
            </div>

            {/* Display selected lead information */}
            <div className="lead-details-grid">

              <div className="lead-detail-item">
                <span>Company Name</span>
                <strong>{selectedLead.company}</strong>
              </div>

              <div className="lead-detail-item">
                <span>Contact Person</span>
                <strong>{selectedLead.contact}</strong>
              </div>

              <div className="lead-detail-item">
                <span>Job Title</span>
                <strong>{selectedLead.title}</strong>
              </div>

              <div className="lead-detail-item">
                <span>Industry</span>
                <strong>{selectedLead.industry}</strong>
              </div>

              <div className="lead-detail-item">
                <span>Location</span>
                <strong>{selectedLead.location}</strong>
              </div>

              <div className="lead-detail-item">
                <span>Company Size</span>
                <strong>{selectedLead.employees}</strong>
              </div>

              <div className="lead-detail-item">
                <span>Lead Match Score</span>
                <strong>{selectedLead.score} / 100</strong>
              </div>

              <div className="lead-detail-item">
                <span>Lead Status</span>
                <strong>
                  <span className={`status-pill ${selectedLead.status.toLowerCase()}`}>
                    {selectedLead.status}
                  </span>
                </strong>
              </div>

              <div className="lead-detail-item">
                <span>Lead Source</span>
                <strong>{selectedLead.source}</strong>
              </div>

            </div>

            {/* Popup footer */}
            <div className="lead-modal-footer">
              <button
                className="primary-button"
                onClick={closeLeadPopup}
              >
                Close Details
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Demo mode information */}
      <p className="info-note">
        ⓘ Demo mode: these are sample leads. Real lead discovery and data
        verification will be connected with the backend and external data sources later.
      </p>

    </div>
  );
}

// Export Lead Discovery component.
export default LeadDiscovery;
