import React, { useState } from "react";
import "./ActivityLog.css";

// Sample activity records for the frontend demo.
const activityData = [
  { id: 1, action: "Lead Discovery Completed", category: "Lead Discovery", user: "Discovery Agent", detail: "12 new leads discovered from LinkedIn.", time: "10:42 AM", date: "Today", status: "Success" },
  { id: 2, action: "Email Draft Created", category: "Email Outreach", user: "Outreach Agent", detail: "Personalized email draft created for Tech Solutions.", time: "10:18 AM", date: "Today", status: "Success" },
  { id: 3, action: "Lead Qualification", category: "Qualification", user: "Qualification Agent", detail: "10 leads qualified based on ICP criteria.", time: "09:55 AM", date: "Today", status: "Success" },
  { id: 4, action: "Approval Required", category: "Approval", user: "Outreach Agent", detail: "An email draft is waiting for human approval.", time: "09:30 AM", date: "Today", status: "Pending" },
  { id: 5, action: "Knowledge Base Updated", category: "Knowledge Base", user: "Workspace User", detail: "Company profile document uploaded.", time: "Yesterday", date: "Yesterday", status: "Success" },
  { id: 6, action: "ICP Profile Updated", category: "ICP", user: "Workspace User", detail: "Target industry and company size updated.", time: "Yesterday", date: "Yesterday", status: "Success" },
  { id: 7, action: "Email Sending Blocked", category: "Safety", user: "Safety Agent", detail: "Email blocked because approval was not granted.", time: "Yesterday", date: "Yesterday", status: "Blocked" },
  { id: 8, action: "Lead Discovery Started", category: "Lead Discovery", user: "Discovery Agent", detail: "New discovery task initiated.", time: "04:20 PM", date: "Dec 02", status: "Success" },
];

function ActivityLog() {
  // Store search and filter values.
  const [searchText, setSearchText] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  // Store the activity selected for the details popup.
  const [selectedActivity, setSelectedActivity] = useState(null);

  // Filter activities according to search and dropdown selections.
  const filteredActivities = activityData.filter((activity) => {
    const matchesSearch = `${activity.action} ${activity.user} ${activity.detail}`
      .toLowerCase()
      .includes(searchText.toLowerCase());

    const matchesCategory =
      categoryFilter === "All" || activity.category === categoryFilter;

    const matchesStatus =
      statusFilter === "All" || activity.status === statusFilter;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  // Calculate activity summary counts.
  const successCount = activityData.filter(
    (item) => item.status === "Success"
  ).length;

  const pendingCount = activityData.filter(
    (item) => item.status === "Pending"
  ).length;

  const blockedCount = activityData.filter(
    (item) => item.status === "Blocked"
  ).length;

  // Return the Activity Log page.
  return (
    <div className="activity-page">
      <div className="activity-heading">
        <div>
          <span className="activity-eyebrow">WORKSPACE MONITORING</span>
          <h1>Activity Log</h1>
          <p>Monitor user actions, AI agent activities and system events.</p>
        </div>
      </div>

      {/* Activity summary cards */}
      <div className="activity-stats">
        <div className="activity-stat-card">
          <div className="activity-stat-label">Total Activities</div>
          <div className="activity-stat-value">{activityData.length}</div>
        </div>

        <div className="activity-stat-card">
          <div className="activity-stat-label">Successful Activities</div>
          <div className="activity-stat-value">{successCount}</div>
        </div>

        <div className="activity-stat-card">
          <div className="activity-stat-label">Pending Activities</div>
          <div className="activity-stat-value">{pendingCount}</div>
        </div>

        <div className="activity-stat-card">
          <div className="activity-stat-label">Blocked Activities</div>
          <div className="activity-stat-value">{blockedCount}</div>
        </div>
      </div>

      {/* Search and filter controls */}
      <div className="activity-toolbar">
        <input
          className="activity-search"
          type="text"
          placeholder="Search activities, users or details..."
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />

        <select
          className="activity-select"
          value={categoryFilter}
          onChange={(event) => setCategoryFilter(event.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="Lead Discovery">Lead Discovery</option>
          <option value="Email Outreach">Email Outreach</option>
          <option value="Qualification">Qualification</option>
          <option value="Approval">Approval</option>
          <option value="Knowledge Base">Knowledge Base</option>
          <option value="ICP">ICP</option>
          <option value="Safety">Safety</option>
        </select>

        <select
          className="activity-select"
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
        >
          <option value="All">All Statuses</option>
          <option value="Success">Success</option>
          <option value="Pending">Pending</option>
          <option value="Blocked">Blocked</option>
        </select>
      </div>

      {/* Activity records table */}
      <div className="activity-table-card">
        <table className="activity-table">
          <thead>
            <tr>
              <th>ACTIVITY</th>
              <th>USER / AGENT</th>
              <th>CATEGORY</th>
              <th>DATE & TIME</th>
              <th>STATUS</th>
            </tr>
          </thead>

          <tbody>
            {filteredActivities.map((activity) => (
              <tr
                key={activity.id}
                onClick={() => setSelectedActivity(activity)}
                title="Click to view activity details"
              >
                <td>
                  <div className="activity-action">{activity.action}</div>
                  <div className="activity-description">{activity.detail}</div>
                </td>

                <td>{activity.user}</td>
                <td>{activity.category}</td>

                <td>
                  <div>{activity.date}</div>
                  <div className="activity-time">{activity.time}</div>
                </td>

                <td>
                  <span className={`activity-status ${activity.status.toLowerCase()}`}>
                    {activity.status}
                  </span>
                </td>
              </tr>
            ))}

            {filteredActivities.length === 0 && (
              <tr>
                <td colSpan="5" className="activity-empty">
                  No activities found. Try another search or filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <p className="activity-record-count">
        Showing {filteredActivities.length} of {activityData.length} activities
      </p>

      {/* Activity details popup */}
      {selectedActivity && (
        <div
          className="activity-modal-overlay"
          onClick={() => setSelectedActivity(null)}
        >
          <div
            className="activity-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="activity-modal-header">
              <h2>Activity Details</h2>

              <button
                type="button"
                className="activity-close-button"
                onClick={() => setSelectedActivity(null)}
                aria-label="Close activity details"
              >
                ×
              </button>
            </div>

            <div className="activity-detail-block">
              <div className="activity-detail-label">ACTIVITY NAME</div>
              <div className="activity-detail-value strong">
                {selectedActivity.action}
              </div>
            </div>

            <div className="activity-detail-block">
              <div className="activity-detail-label">DESCRIPTION</div>
              <div className="activity-detail-description">
                {selectedActivity.detail}
              </div>
            </div>

            <div className="activity-detail-grid">
              <div>
                <div className="activity-detail-label">USER / AGENT</div>
                <div className="activity-detail-value">{selectedActivity.user}</div>
              </div>

              <div>
                <div className="activity-detail-label">CATEGORY</div>
                <div className="activity-detail-value">{selectedActivity.category}</div>
              </div>

              <div>
                <div className="activity-detail-label">DATE</div>
                <div className="activity-detail-value">{selectedActivity.date}</div>
              </div>

              <div>
                <div className="activity-detail-label">TIME</div>
                <div className="activity-detail-value">{selectedActivity.time}</div>
              </div>
            </div>

            <div className="activity-detail-block activity-detail-status">
              <div className="activity-detail-label">STATUS</div>
              <span className={`activity-status ${selectedActivity.status.toLowerCase()}`}>
                {selectedActivity.status}
              </span>
            </div>

            <button
              type="button"
              className="activity-modal-close"
              onClick={() => setSelectedActivity(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ActivityLog;