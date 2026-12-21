
import React, { useState } from "react";
import "./Analytics.css";

// Sample analytics data for frontend demonstration.
const analyticsData = {
  totalLeads: 15,
  qualifiedLeads: 12,
  emailsSent: 10,
  responseRate: 18.4,
  meetingsBooked: 10,
  conversionRate: 8.9,
};

// Monthly lead data.
const monthlyLeads = [
  { month: "Jul", leads: 10 },
  { month: "Aug", leads: 12 },
  { month: "Sep", leads: 11 },
  { month: "Oct", leads: 14 },
  { month: "Nov", leads: 13 },
  { month: "Dec", leads: 15 },
];

// Lead-source percentages.
const leadSources = [
  { name: "LinkedIn", percentage: 45, color: "#3478B8" },
  { name: "Company Websites", percentage: 30, color: "#69A9E8" },
  { name: "Other Sources", percentage: 25, color: "#8291A2" },
];

// Pipeline stages.
const funnelStages = [
  { name: "Total Leads", count: 15, width: "100%" },
  { name: "Qualified Leads", count: 12, width: "80%" },
  { name: "Emails Sent", count: 10, width: "67%" },
  { name: "Meetings Booked", count: 10, width: "67%" },
];

// Recent workspace activities.
const recentActivities = [
  {
    title: "New leads discovered",
    detail: "12 new leads added to the pipeline",
    time: "10 minutes ago",
    icon: "✦",
  },
  {
    title: "Email campaign completed",
    detail: "10 personalized emails sent",
    time: "1 hour ago",
    icon: "✉",
  },
  {
    title: "Lead qualification completed",
    detail: "11 leads marked as qualified",
    time: "3 hours ago",
    icon: "✓",
  },
  {
    title: "New meeting booked",
    detail: "A meeting was scheduled with a potential client",
    time: "Yesterday",
    icon: "▣",
  },
];

// Analytics page component.
function Analytics() {
  const [selectedPeriod, setSelectedPeriod] = useState("6");
  const [selectedActivity, setSelectedActivity] = useState(null);

  // Filter chart data according to selected reporting period.
  const visibleMonthlyLeads =
    selectedPeriod === "3"
      ? monthlyLeads.slice(-3)
      : selectedPeriod === "1"
      ? monthlyLeads.slice(-1)
      : monthlyLeads;

  // Find the maximum value for chart scaling.
  const maximumLeads = Math.max(
    ...visibleMonthlyLeads.map((item) => item.leads)
  );

  // Performance metrics displayed on the page.
  const metrics = [
    {
      label: "Total Leads",
      value: analyticsData.totalLeads,
      note: "↑ 12.5% from last period",
      icon: "◎",
    },
    {
      label: "Qualified Leads",
      value: analyticsData.qualifiedLeads,
      note: "↑ 8.2% from last period",
      icon: "✓",
    },
    {
      label: "Emails Sent",
      value: analyticsData.emailsSent,
      note: "↑ 16.4% from last period",
      icon: "✉",
    },
    {
      label: "Response Rate",
      value: `${analyticsData.responseRate}%`,
      note: "↑ 3.1% from last period",
      icon: "↗",
    },
    {
      label: "Meetings Booked",
      value: analyticsData.meetingsBooked,
      note: "↑ 5 new meetings",
      icon: "▣",
    },
    {
      label: "Conversion Rate",
      value: `${analyticsData.conversionRate}%`,
      note: "↑ 2.4% from last period",
      icon: "◈",
    },
  ];

  return (
    <div className="analytics-page">

      {/* Page heading and reporting-period dropdown. */}
      <div className="analytics-header">
        <div>
          <h1 className="analytics-heading">
            Analytics Overview
          </h1>

          <p className="analytics-subtitle">
            Track your sales pipeline performance and AI agent activity.
          </p>
        </div>

        <select
          className="analytics-dropdown"
          value={selectedPeriod}
          onChange={(event) => setSelectedPeriod(event.target.value)}
          aria-label="Select reporting period"
        >
          <option value="6">Last 6 Months</option>
          <option value="3">Last 3 Months</option>
          <option value="1">Last 30 Days</option>
        </select>
      </div>

      {/* Performance metric cards. */}
      <div className="analytics-metrics-grid">
        {metrics.map((metric) => (
          <div className="analytics-card analytics-metric-card" key={metric.label}>
            <div className="analytics-metric-top">
              <div className="analytics-card-label">
                {metric.label}
              </div>

              <span className="analytics-metric-icon">
                {metric.icon}
              </span>
            </div>

            <div className="analytics-card-value">
              {metric.value}
            </div>

            <div className="analytics-card-note">
              {metric.note}
            </div>
          </div>
        ))}
      </div>

      {/* Monthly lead chart and lead-source breakdown. */}
      <div className="analytics-section-grid">

        {/* Monthly lead generation chart. */}
        <div className="analytics-card">
          <h2 className="analytics-section-title">
            Lead Generation Trend
          </h2>

          <p className="analytics-section-subtitle">
            Monthly leads discovered during the selected period
          </p>

          <div className="analytics-bar-area">
            {visibleMonthlyLeads.map((item) => (
              <div className="analytics-bar-column" key={item.month}>
                <span className="analytics-bar-value">
                  {item.leads}
                </span>

                <div
                  className="analytics-bar"
                  style={{
                    height: `${(item.leads / maximumLeads) * 135}px`,
                  }}
                />

                <span className="analytics-month">
                  {item.month}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Lead-source breakdown. */}
        <div className="analytics-card">
          <h2 className="analytics-section-title">
            Lead Sources
          </h2>

          <p className="analytics-section-subtitle">
            Where your discovered leads come from
          </p>

          <div className="analytics-donut-wrapper">
            <div className="analytics-donut">
              <div className="analytics-donut-center">
                <strong>100%</strong>
                <span>Sources</span>
              </div>
            </div>
          </div>

          {leadSources.map((source) => (
            <div className="analytics-source-row" key={source.name}>
              <div className="analytics-source-left">
                <span
                  className="analytics-source-dot"
                  style={{ background: source.color }}
                />

                {source.name}
              </div>

              <span className="analytics-source-value">
                {source.percentage}%
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Conversion funnel and recent activity. */}
      <div className="analytics-lower-grid">

        {/* Pipeline conversion funnel. */}
        <div className="analytics-card">
          <h2 className="analytics-section-title">
            Pipeline Conversion Funnel
          </h2>

          <p className="analytics-section-subtitle">
            Lead progression across the sales pipeline
          </p>

          {funnelStages.map((stage, index) => (
            <div className="analytics-funnel-stage" key={stage.name}>
              <div className="analytics-funnel-labels">
                <span>{stage.name}</span>
                <strong>{stage.count}</strong>
              </div>

              <div className="analytics-funnel-track">
                <div
                  className={`analytics-funnel-fill funnel-color-${index}`}
                  style={{ width: stage.width }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Clickable recent activity list. */}
        <div className="analytics-card">
          <h2 className="analytics-section-title">
            Recent Activity
          </h2>

          <p className="analytics-section-subtitle">
            Latest updates from your AutoReach workspace
          </p>

          {recentActivities.map((activity) => (
            <div
              className="analytics-activity-row"
              key={activity.title}
              onClick={() => setSelectedActivity(activity)}
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  setSelectedActivity(activity);
                }
              }}
            >
              <div className="analytics-activity-icon">
                {activity.icon}
              </div>

              <div className="analytics-activity-content">
                <div className="analytics-activity-title">
                  {activity.title}
                </div>

                <div className="analytics-activity-detail">
                  {activity.detail}
                </div>

                <div className="analytics-activity-time">
                  {activity.time}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Activity details popup. */}
      {selectedActivity && (
        <div
          className="analytics-modal-overlay"
          onClick={() => setSelectedActivity(null)}
        >
          <div
            className="analytics-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="analytics-modal-header">
              <h2 className="analytics-section-title">
                Activity Details
              </h2>

              <button
                className="analytics-close-button"
                onClick={() => setSelectedActivity(null)}
                aria-label="Close popup"
              >
                ×
              </button>
            </div>

            <div className="analytics-modal-icon">
              {selectedActivity.icon}
            </div>

            <h3 className="analytics-modal-title">
              {selectedActivity.title}
            </h3>

            <p className="analytics-modal-detail">
              {selectedActivity.detail}
            </p>

            <p className="analytics-modal-time">
              {selectedActivity.time}
            </p>

            <button
              className="analytics-button analytics-close-action"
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

export default Analytics;
