import "./Conversations.css";
import { useMemo, useState } from "react";

// Sample conversations for the frontend demonstration.
const initialConversations = [
  {
    id: 1,
    contact: "Sarah Mitchell",
    company: "CloudSync Inc.",
    email: "sarah.mitchell@cloudsync.example",
    title: "Chief Technology Officer",
    subject: "Improving operational efficiency at CloudSync",
    status: "Replied",
    date: "Dec 04, 2026",
    messages: [
      {
        sender: "AutoReach Sales Team",
        type: "outgoing",
        date: "Dec 03, 2026 · 10:30 AM",
        body: "Hi Sarah,\n\nI wanted to introduce our approach to helping technology teams reduce manual processes and improve sales efficiency.\n\nWould you be available for a brief conversation next week?\n\nBest regards,\nAutoReach Sales Team",
      },
      {
        sender: "Sarah Mitchell",
        type: "incoming",
        date: "Dec 04, 2026 · 09:15 AM",
        body: "Hello,\n\nThank you for reaching out. This sounds interesting. Could you share more information about how your solution works?\n\nRegards,\nSarah",
      },
    ],
  },
  {
    id: 2,
    contact: "James Wilson",
    company: "BrightPath Solutions",
    email: "james.wilson@brightpath.example",
    title: "CEO",
    subject: "A smarter approach to business automation",
    status: "Sent",
    date: "Dec 04, 2026",
    messages: [
      {
        sender: "AutoReach Sales Team",
        type: "outgoing",
        date: "Dec 04, 2026 · 11:00 AM",
        body: "Hi James,\n\nMany growing companies are exploring ways to simplify sales workflows and improve productivity.\n\nWould a short introductory meeting work for you?\n\nKind regards,\nAutoReach Sales Team",
      },
    ],
  },
  {
    id: 3,
    contact: "Olivia Martin",
    company: "Nexora Systems",
    email: "olivia.martin@nexora.example",
    title: "Head of Sales",
    subject: "Helping Nexora streamline its sales workflow",
    status: "Draft",
    date: "Dec 03, 2026",
    messages: [
      {
        sender: "AutoReach Sales Team",
        type: "outgoing",
        date: "Dec 03, 2026 · 02:20 PM",
        body: "Hi Olivia,\n\nOur solution focuses on reducing repetitive sales tasks and helping teams organize their outreach more efficiently.\n\nWould you be interested in a quick discussion?\n\nBest,\nAutoReach Sales Team",
      },
    ],
  },
  {
    id: 4,
    contact: "Emily Carter",
    company: "NovaTech Group",
    email: "emily.carter@novatech.example",
    title: "IT Director",
    subject: "Exploring automation opportunities at NovaTech",
    status: "Sent",
    date: "Dec 03, 2026",
    messages: [
      {
        sender: "AutoReach Sales Team",
        type: "outgoing",
        date: "Dec 03, 2026 · 09:45 AM",
        body: "Hi Emily,\n\nI am reaching out to introduce an approach that may help technology teams reduce manual work.\n\nWould you be open to a brief introductory conversation?\n\nRegards,\nAutoReach Sales Team",
      },
    ],
  },
];

// Conversations component.
function Conversations() {
  // Store all conversation records.
  const [conversations, setConversations] = useState(initialConversations);

  // Store the currently selected conversation ID.
  // Null means that no conversation popup is open.
  const [selectedId, setSelectedId] = useState(null);

  // Store search text and status filter.
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // Control the compose email form.
  const [showCompose, setShowCompose] = useState(false);

  // Store new email form values.
  const [newEmail, setNewEmail] = useState({
    contact: "",
    company: "",
    email: "",
    subject: "",
    body: "",
  });

  // Store feedback messages.
  const [message, setMessage] = useState("");

  // Find the selected conversation.
  const selectedConversation = conversations.find(
    (item) => item.id === selectedId
  );

  // Filter conversations using search text and status.
  const filteredConversations = useMemo(() => {
    return conversations.filter((item) => {
      const searchText =
        `${item.contact} ${item.company} ${item.email} ${item.subject}`.toLowerCase();

      const matchesSearch = searchText.includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [conversations, search, statusFilter]);

  // Calculate conversation statistics.
  const draftCount = conversations.filter(
    (item) => item.status === "Draft"
  ).length;

  const sentCount = conversations.filter(
    (item) => item.status === "Sent"
  ).length;

  const repliedCount = conversations.filter(
    (item) => item.status === "Replied"
  ).length;

  // Update the compose email form.
  const handleComposeChange = (event) => {
    const { name, value } = event.target;

    setNewEmail((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Create a new email draft.
  const handleCreateDraft = (event) => {
    event.preventDefault();

    const newConversation = {
      id: Date.now(),
      contact: newEmail.contact,
      company: newEmail.company,
      email: newEmail.email,
      title: "New Contact",
      subject: newEmail.subject,
      status: "Draft",
      date: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
      }),
      messages: [
        {
          sender: "AutoReach Sales Team",
          type: "outgoing",
          date: "Just now",
          body: newEmail.body,
        },
      ],
    };

    // Add the new draft to the conversation list.
    setConversations((previous) => [
      newConversation,
      ...previous,
    ]);

    // Open the newly created conversation.
    setSelectedId(newConversation.id);

    // Close the compose form and reset its fields.
    setShowCompose(false);

    setNewEmail({
      contact: "",
      company: "",
      email: "",
      subject: "",
      body: "",
    });

    setMessage("New email draft created successfully.");
  };

  // Mark a draft as sent in the frontend demonstration.
  const handleMarkAsSent = () => {
    if (
      !selectedConversation ||
      selectedConversation.status !== "Draft"
    ) {
      return;
    }

    setConversations((previous) =>
      previous.map((item) =>
        item.id === selectedId
          ? { ...item, status: "Sent" }
          : item
      )
    );

    setMessage(
      "Demo status updated to Sent. No actual email was sent."
    );

    // Close the popup after updating the status.
    setSelectedId(null);
  };

  // Close the selected conversation popup.
  const closeConversation = () => {
    setSelectedId(null);
  };

  // Return styling for conversation status labels.
  const getStatusStyle = (status) => {
    const colors = {
      Draft: {
        background: "#FFF4DF",
        color: "#9A6A16",
      },
      Sent: {
        background: "#E8F0FF",
        color: "#4169A8",
      },
      Replied: {
        background: "#E3F6EF",
        color: "#16845D",
      },
    };

    return {
      ...colors[status],
      display: "inline-block",
      padding: "6px 11px",
      borderRadius: "20px",
      fontSize: "12px",
      lineHeight: 1.4,
      fontWeight: 700,
      whiteSpace: "nowrap",
    };
  };

  return (
    <div className="page-content">

      {/* Page heading and compose button. */}
      <div className="page-heading">
        <div>
          <p className="eyebrow">
            SALES COMMUNICATION WORKSPACE
          </p>

          <h1>Conversations</h1>

          <p className="page-subtitle">
            Manage outreach emails and review communication with potential customers.
          </p>
        </div>

        <button
          className="primary-button"
          onClick={() => {
            setShowCompose(true);
            setMessage("");
          }}
        >
          ＋ Compose Email
        </button>
      </div>

      {/* Conversation statistics. */}
      <div className="discovery-stats">

        <div className="discovery-stat-card">
          <span>Total Conversations</span>
          <strong>{conversations.length}</strong>
          <small>All email records</small>
        </div>

        <div className="discovery-stat-card">
          <span>Drafts</span>
          <strong>{draftCount}</strong>
          <small>Not sent yet</small>
        </div>

        <div className="discovery-stat-card">
          <span>Sent</span>
          <strong>{sentCount}</strong>
          <small>Awaiting response</small>
        </div>

        <div className="discovery-stat-card">
          <span>Replied</span>
          <strong>{repliedCount}</strong>
          <small>Responses received</small>
        </div>

      </div>

      {/* Display feedback messages. */}
      {message && (
        <div className="discovery-message">
          {message}
        </div>
      )}

      {/* Compose new email form. */}
      {showCompose && (
        <section
          className="content-card"
          style={{ padding: "22px", marginBottom: "22px" }}
        >
          <div className="section-heading">
            <div>
              <h3>Compose New Email</h3>
              <p>Create a new outreach email draft.</p>
            </div>

            <button
              className="secondary-button"
              type="button"
              onClick={() => setShowCompose(false)}
            >
              Close
            </button>
          </div>

          <form
            onSubmit={handleCreateDraft}
            style={{
              display: "grid",
              gap: "12px",
              marginTop: "18px",
            }}
          >
            <div className="form-two-columns">

              <div className="form-field">
                <label htmlFor="conversationContact">
                  Contact Name
                </label>

                <input
                  id="conversationContact"
                  name="contact"
                  value={newEmail.contact}
                  onChange={handleComposeChange}
                  placeholder="e.g. John Smith"
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="conversationCompany">
                  Company Name
                </label>

                <input
                  id="conversationCompany"
                  name="company"
                  value={newEmail.company}
                  onChange={handleComposeChange}
                  placeholder="e.g. Acme Technologies"
                  required
                />
              </div>

              <div className="form-field full-field">
                <label htmlFor="conversationEmail">
                  Recipient Email
                </label>

                <input
                  id="conversationEmail"
                  name="email"
                  type="email"
                  value={newEmail.email}
                  onChange={handleComposeChange}
                  placeholder="name@company.com"
                  required
                />
              </div>

              <div className="form-field full-field">
                <label htmlFor="conversationSubject">
                  Email Subject
                </label>

                <input
                  id="conversationSubject"
                  name="subject"
                  value={newEmail.subject}
                  onChange={handleComposeChange}
                  placeholder="Enter email subject"
                  required
                />
              </div>

              <div className="form-field full-field">
                <label htmlFor="conversationBody">
                  Email Message
                </label>

                <textarea
                  id="conversationBody"
                  name="body"
                  rows="7"
                  value={newEmail.body}
                  onChange={handleComposeChange}
                  placeholder="Write your outreach email..."
                  required
                />
              </div>

            </div>

            <div className="form-actions">
              <button
                type="button"
                className="secondary-button"
                onClick={() => setShowCompose(false)}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="primary-button"
              >
                Save as Draft →
              </button>
            </div>
          </form>
        </section>
      )}

      {/* Main conversation inbox. */}
      <section className="content-card conversation-inbox">

        <div className="section-heading">
          <div>
            <h3>Email Inbox</h3>
            <p>Click a conversation to view its complete message history.</p>
          </div>

          <span className="results-count">
            {filteredConversations.length} conversations
          </span>
        </div>

        {/* Search and status filter controls. */}
        <div className="lead-filters">

          <input
            className="search-input lead-search"
            type="search"
            placeholder="Search conversations..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            aria-label="Filter conversations by status"
          >
            <option value="All">All Conversations</option>
            <option value="Draft">Draft</option>
            <option value="Sent">Sent</option>
            <option value="Replied">Replied</option>
          </select>

        </div>

        {/* Display conversation cards. */}
        <div className="conversation-list">

          {filteredConversations.map((item) => (
            <button
              key={item.id}
              type="button"
              className="conversation-card"
              onClick={() => {
                setSelectedId(item.id);
                setMessage("");
              }}
            >
              <div className="conversation-card-top">
                <strong>{item.contact}</strong>

                <span style={getStatusStyle(item.status)}>
                  {item.status}
                </span>
              </div>

              <p className="conversation-company">
                {item.company}
              </p>

              <p className="conversation-subject">
                {item.subject}
              </p>

              <span className="conversation-date">
                {item.date}
              </span>
            </button>
          ))}

          {/* Empty search result message. */}
          {filteredConversations.length === 0 && (
            <p className="empty-cell">
              No conversations match your search or filter.
            </p>
          )}

        </div>
      </section>

      {/* Selected conversation popup. */}
      {selectedConversation && (
        <div
          className="lead-modal-overlay"
          onClick={closeConversation}
        >
          <div
            className="lead-modal conversation-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="conversation-modal-title"
            onClick={(event) => event.stopPropagation()}
          >

            {/* Popup heading and close button. */}
            <div className="lead-modal-header">
              <div>
                <p className="eyebrow">
                  CONVERSATION DETAILS
                </p>

                <h2 id="conversation-modal-title">
                  {selectedConversation.contact}
                </h2>

                <p>
                  {selectedConversation.title} ·{" "}
                  {selectedConversation.company}
                </p>
              </div>

              <button
                className="lead-modal-close"
                onClick={closeConversation}
                aria-label="Close conversation"
              >
                ×
              </button>
            </div>

            {/* Contact information. */}
            <div className="conversation-contact-details">
              <div>
                <span>Company</span>
                <strong>{selectedConversation.company}</strong>
              </div>

              <div>
                <span>Email Address</span>
                <strong>{selectedConversation.email}</strong>
              </div>

              <div>
                <span>Conversation Date</span>
                <strong>{selectedConversation.date}</strong>
              </div>

              <div>
                <span>Status</span>
                <strong>
                  <span style={getStatusStyle(selectedConversation.status)}>
                    {selectedConversation.status}
                  </span>
                </strong>
              </div>
            </div>

            {/* Email subject. */}
            <div className="conversation-subject-box">
              <p className="eyebrow">EMAIL SUBJECT</p>
              <strong>{selectedConversation.subject}</strong>
            </div>

            {/* Complete message history. */}
            <div className="conversation-history">

              <h3>Message History</h3>

              {selectedConversation.messages.map((item, index) => (
                <div
                  key={index}
                  className={`conversation-message ${
                    item.type === "incoming"
                      ? "incoming-message"
                      : "outgoing-message"
                  }`}
                >
                  <div className="conversation-message-header">
                    <strong>{item.sender}</strong>
                    <span>{item.date}</span>
                  </div>

                  <p>{item.body}</p>
                </div>
              ))}

            </div>

            {/* Footer actions for draft conversations. */}
            <div className="lead-modal-footer">

              {selectedConversation.status === "Draft" && (
                <button
                  className="primary-button"
                  onClick={handleMarkAsSent}
                >
                  Mark as Sent →
                </button>
              )}

              <button
                className="secondary-button"
                onClick={closeConversation}
              >
                Close Conversation
              </button>

            </div>

          </div>
        </div>
      )}

      {/* Explain frontend demonstration limitations. */}
      <p className="info-note">
        ⓘ Demo mode: conversations and email drafts are stored only in frontend state.
        Mark as Sent only changes the demo status; no real email is delivered.
        Email integration and persistent conversation history will be added with the backend later.
      </p>

    </div>
  );
}

// Export the Conversations component.
export default Conversations;
