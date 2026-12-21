import "./ApprovalQueue.css";
// Import useState to manage the email editing interface.
import { useState } from "react";

// Create the separate Approval Queue component.
function ApprovalQueue({
  pendingApprovalCount,
  approvals,
  approvalMessage,
  filteredApprovals,
  approvalFilter,
  setApprovalFilter,
  selectedApproval,
  setSelectedApproval,
  setApprovalMessage,
  handleApprovalAction,
  handleEditApproval,
}) {
  // Track whether the email is currently being edited.
  const [isEditing, setIsEditing] = useState(false);

  // Store the edited email subject.
  const [editedSubject, setEditedSubject] = useState("");

  // Store the edited email body.
  const [editedBody, setEditedBody] = useState("");

  // Open editing mode and load the selected email details.
  const startEditing = () => {
    setEditedSubject(selectedApproval.subject || "");
    setEditedBody(selectedApproval.body || "");
    setIsEditing(true);
    setApprovalMessage("");
  };

  // Cancel editing and restore the normal preview.
  const cancelEditing = () => {
    setIsEditing(false);
    setEditedSubject("");
    setEditedBody("");
  };

  // Close the email preview popup.
  const closeEmailPopup = () => {
    setSelectedApproval(null);
    setIsEditing(false);
    setEditedSubject("");
    setEditedBody("");
  };

  // Save the updated email subject and body.
  const saveEditedEmail = () => {
    // Prevent saving if either field is empty.
    if (!editedSubject.trim() || !editedBody.trim()) {
      setApprovalMessage("Subject and email body cannot be empty.");
      return;
    }

    // Send the updated email details to App.jsx.
    handleEditApproval(
      selectedApproval.id,
      editedSubject.trim(),
      editedBody.trim()
    );

    // Close editing mode after saving.
    setIsEditing(false);
    setApprovalMessage("Email changes saved successfully.");
  };

  return (
    <div className="page-content">

      {/* Display the Approval Queue page heading. */}
      <div className="page-heading">
        <div>
          <p className="eyebrow">HUMAN REVIEW WORKSPACE</p>
          <h1>Approval Queue</h1>
          <p className="page-subtitle">
            Review AI-generated outreach emails before they are approved for sending.
          </p>
        </div>

        <span className="mode-chip">Approval Mode: ON</span>
      </div>

      {/* Explain the human approval requirement. */}
      <section className="discovery-banner">
        <div className="discovery-banner-icon">✉</div>

        <div className="discovery-banner-copy">
          <h3>Human approval is required</h3>
          <p>
            Review the recipient, subject, and message content before approving an outreach email.
          </p>
        </div>

        <div className="discovery-banner-count">
          <strong>{pendingApprovalCount}</strong>
          <span>Pending approvals</span>
        </div>
      </section>

      {/* Display approval statistics. */}
      <div className="discovery-stats">

        <div className="discovery-stat-card">
          <span>Pending</span>
          <strong>{pendingApprovalCount}</strong>
          <small>Waiting for your review</small>
        </div>

        <div className="discovery-stat-card">
          <span>Approved</span>
          <strong>
            {approvals.filter((item) => item.status === "Approved").length}
          </strong>
          <small>Approved by administrator</small>
        </div>

        <div className="discovery-stat-card">
          <span>Rejected</span>
          <strong>
            {approvals.filter((item) => item.status === "Rejected").length}
          </strong>
          <small>Not approved for outreach</small>
        </div>

        <div className="discovery-stat-card">
          <span>Total Emails</span>
          <strong>{approvals.length}</strong>
          <small>Generated sample drafts</small>
        </div>

      </div>

      {/* Display feedback after an approval action. */}
      {approvalMessage && (
        <div className="discovery-message">
          {approvalMessage}
        </div>
      )}

      {/* Display the email approval list. */}
      <section className="content-card discovery-results">

        <div className="section-heading">
          <div>
            <h3>Email Approval Requests</h3>
            <p>Select an email to review its details and content.</p>
          </div>

          <span className="results-count">
            {filteredApprovals.length} emails
          </span>
        </div>

        {/* Filter emails by approval status. */}
        <div className="lead-filters">
          <select
            value={approvalFilter}
            onChange={(event) => setApprovalFilter(event.target.value)}
            aria-label="Filter email approvals"
          >
            <option value="All">All Emails</option>
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>

        {/* Display all filtered approval requests. */}
        <div className="table-wrapper">
          <table className="lead-table">

            <thead>
              <tr>
                <th>COMPANY & CONTACT</th>
                <th>EMAIL SUBJECT</th>
                <th>DATE GENERATED</th>
                <th>STATUS</th>
                <th>REVIEW</th>
              </tr>
            </thead>

            <tbody>
              {filteredApprovals.map((item) => (
                <tr key={item.id}>

                  <td>
                    <strong>{item.company}</strong>
                    <span className="contact-subtext">
                      {item.contact}
                    </span>
                  </td>

                  <td>{item.subject}</td>
                  <td>{item.date}</td>

                  <td>
                    <span className={`status-pill ${item.status.toLowerCase()}`}>
                      {item.status}
                    </span>
                  </td>

                  <td>
                    <button
                      className="text-button"
                      onClick={() => {
                        setSelectedApproval(item);
                        setApprovalMessage("");
                        setIsEditing(false);
                      }}
                    >
                      Preview Email →
                    </button>
                  </td>

                </tr>
              ))}

              {/* Show a message when no emails match the filter. */}
              {filteredApprovals.length === 0 && (
                <tr>
                  <td colSpan="5" className="empty-cell">
                    No emails found for this filter.
                  </td>
                </tr>
              )}

            </tbody>
          </table>
        </div>
      </section>

      {/* Display the selected email inside a popup. */}
      {selectedApproval && (
        <div
          className="lead-modal-overlay"
          onClick={closeEmailPopup}
        >
          <div
            className="lead-modal approval-email-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="approval-modal-title"
            onClick={(event) => event.stopPropagation()}
          >

            {/* Popup heading and close button. */}
            <div className="lead-modal-header">
              <div>
                <p className="eyebrow">HUMAN REVIEW WORKSPACE</p>

                <h2 id="approval-modal-title">
                  {isEditing ? "Edit Email" : "Email Preview"}
                </h2>

                <p>
                  {isEditing
                    ? "Update the subject and message before saving."
                    : "Review the complete email before making a decision."}
                </p>
              </div>

              <button
                className="lead-modal-close"
                onClick={closeEmailPopup}
                aria-label="Close popup"
              >
                ×
              </button>
            </div>

            {/* Show the current approval status. */}
            <div className="approval-popup-status">
              <span className={`status-pill ${selectedApproval.status.toLowerCase()}`}>
                {selectedApproval.status}
              </span>
            </div>

            {/* Display recipient information. */}
            <div className="approval-email-fields">

              <div className="approval-email-field">
                <p className="eyebrow">RECIPIENT</p>
                <strong>{selectedApproval.contact}</strong>
                <p className="page-subtitle">
                  {selectedApproval.title} · {selectedApproval.company}
                </p>
                <p className="page-subtitle">
                  {selectedApproval.email}
                </p>
              </div>

              {/* Display or edit the email subject. */}
              <div className="approval-email-field">
                <p className="eyebrow">EMAIL SUBJECT</p>

                {isEditing ? (
                  <input
                    type="text"
                    value={editedSubject}
                    onChange={(event) => setEditedSubject(event.target.value)}
                    placeholder="Enter email subject"
                  />
                ) : (
                  <strong>{selectedApproval.subject}</strong>
                )}
              </div>

              {/* Display or edit the email body. */}
              <div className="approval-email-field">
                <p className="eyebrow">EMAIL MESSAGE</p>

                {isEditing ? (
                  <textarea
                    value={editedBody}
                    onChange={(event) => setEditedBody(event.target.value)}
                    placeholder="Write your email message"
                    rows={10}
                  />
                ) : (
                  <div className="approval-email-body">
                    {selectedApproval.body}
                  </div>
                )}
              </div>

            </div>

            {/* Show editing controls when editing is active. */}
            {isEditing ? (
              <div className="lead-modal-footer">
                <button
                  className="secondary-button"
                  onClick={cancelEditing}
                >
                  Cancel
                </button>

                <button
                  className="primary-button"
                  onClick={saveEditedEmail}
                >
                  Save Changes
                </button>
              </div>
            ) : (
              /* Show email actions when the email is pending. */
              selectedApproval.status === "Pending" ? (
                <div className="lead-modal-footer approval-action-buttons">

                  {/* Allow the administrator to edit the email. */}
                  <button
                    className="secondary-button"
                    onClick={startEditing}
                  >
                    ✎ Edit Email
                  </button>

                  {/* Reject the selected email. */}
                  <button
                    className="secondary-button"
                    onClick={() => {
                      handleApprovalAction(selectedApproval.id, "Rejected");
                      closeEmailPopup();
                    }}
                  >
                    ✕ Reject Email
                  </button>

                  {/* Approve the selected email. */}
                  <button
                    className="primary-button"
                    onClick={() => {
                      handleApprovalAction(selectedApproval.id, "Approved");
                      closeEmailPopup();
                    }}
                  >
                    ✓ Approve Email
                  </button>

                </div>
              ) : (
                /* Explain when the email has already been reviewed. */
                <div className="lead-modal-footer">
                  <p className="info-note">
                    This email has already been reviewed. Its status is{" "}
                    {selectedApproval.status.toLowerCase()}.
                  </p>
                </div>
              )
            )}

          </div>
        </div>
      )}

      {/* Explain the frontend-only approval behavior. */}
      <p className="info-note">
        ⓘ Demo mode: approving an email only changes its status in this
        frontend session. No real email is sent. Email delivery and backend
        approval records will be connected later.
      </p>

    </div>
  );
}

// Export the component for use in App.jsx.
export default ApprovalQueue;
