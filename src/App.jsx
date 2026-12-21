// Import React hooks for state management and file input handling.
import { useEffect, useRef, useState } from "react";

// Import the application stylesheet.
import "./App.css";

// Import all separate AutoReach modules.
import Dashboard from "./Pages/Dashboard";
import KnowledgeBase from "./Pages/KnowledgeBase";
import IdealCustomerProfile from "./Pages/IdealCustomerProfile";
import LeadDiscovery from "./Pages/LeadDiscovery";
import LeadQualification from "./Pages/LeadQualification";
import ApprovalQueue from "./Pages/ApprovalQueue";
import Conversations from "./Pages/Conversations";
import Analytics from "./Pages/Analytics";
import Settings from "./Pages/Settings";
import ActivityLog from "./Pages/ActivityLog";
import AIAgents from "./Pages/AIAgents";
import Finance from "./Pages/Finance";
import Admin from "./Pages/Admin";
import Login from "./Pages/Login";
// Organize modules into four horizontal navigation categories.
const menuGroups = {
  "Lead Management": [
    "Ideal Customer Profile",
    "Lead Discovery",
    "Lead Qualification",
  ],
  "AI & Outreach": [
    "Knowledge Base",
    "AI Agents",
    "Approval Queue",
    "Conversations",
  ],
  "Business Insights": [
    "Analytics",
    "Finance Management",
  ],
  Administration: [
    "Settings",
    "Activity Log",
    "Admin Management",
  ],
};

// Define an icon for each category.
const groupIcons = {
  "Lead Management": "◎",
  "AI & Outreach": "✦",
  "Business Insights": "▥",
  Administration: "⚙",
};

// Initial Knowledge Base documents.
const initialDocuments = [
  { id: 1, name: "Company_Profile.pdf", type: "PDF", size: "2.4 MB", date: "Dec 02, 2026", status: "Indexed" },
  { id: 2, name: "Product_Overview.docx", type: "DOCX", size: "1.8 MB", date: "Dec 01, 2026", status: "Indexed" },
  { id: 3, name: "Sales_Guidelines.pdf", type: "PDF", size: "3.1 MB", date: "Nov 29, 2026", status: "Processing" },
  { id: 4, name: "Target_Market.txt", type: "TXT", size: "24 KB", date: "Nov 27, 2026", status: "Indexed" },
];

// Initial sample leads.
const initialLeads = [
  { id: 1, company: "CloudSync Inc.", contact: "Sarah Mitchell", title: "Chief Technology Officer", industry: "Technology", location: "New York, USA", employees: "51–200", score: 92, status: "Qualified", source: "LinkedIn" },
  { id: 2, company: "BrightPath Solutions", contact: "James Wilson", title: "CEO", industry: "Software", location: "London, UK", employees: "201–500", score: 88, status: "Qualified", source: "Company Website" },
  { id: 3, company: "NovaTech Group", contact: "Emily Carter", title: "IT Director", industry: "IT Services", location: "Toronto, Canada", employees: "51–200", score: 74, status: "Researching", source: "Business Directory" },
  { id: 4, company: "Vertex Digital", contact: "Daniel Brown", title: "Operations Manager", industry: "Marketing", location: "Chicago, USA", employees: "11–50", score: 68, status: "New", source: "LinkedIn" },
  { id: 5, company: "Nexora Systems", contact: "Olivia Martin", title: "Head of Sales", industry: "Technology", location: "Manchester, UK", employees: "51–200", score: 85, status: "Qualified", source: "Company Website" },
  { id: 6, company: "Pioneer Analytics", contact: "William Taylor", title: "Managing Director", industry: "Software", location: "Sydney, Australia", employees: "201–500", score: 61, status: "New", source: "Business Directory" },
];

// Additional demo leads for Lead Discovery.
const moreSampleLeads = [
  { id: 7, company: "ApexCloud Technologies", contact: "Sophia Anderson", title: "Chief Executive Officer", industry: "Technology", location: "Boston, USA", employees: "51–200", score: 90, status: "Qualified", source: "LinkedIn" },
  { id: 8, company: "BluePeak Software", contact: "Liam Johnson", title: "Technology Director", industry: "Software", location: "Birmingham, UK", employees: "201–500", score: 82, status: "Researching", source: "Company Website" },
  { id: 9, company: "CoreBridge Digital", contact: "Isabella Davis", title: "Operations Manager", industry: "IT Services", location: "Dubai, UAE", employees: "51–200", score: 77, status: "New", source: "Business Directory" },
  { id: 10, company: "TechNova Solutions", contact: "Emma Wilson", title: "Chief Technology Officer", industry: "Technology", location: "Toronto, Canada", employees: "51–200", score: 91, status: "Qualified", source: "LinkedIn" },
  { id: 11, company: "CloudBridge Systems", contact: "Noah Martin", title: "IT Director", industry: "Software", location: "London, UK", employees: "201–500", score: 76, status: "Researching", source: "Company Website" },
  { id: 12, company: "DigitalCore Ltd.", contact: "Ava Thompson", title: "CEO", industry: "IT Services", location: "New York, USA", employees: "51–200", score: 86, status: "Qualified", source: "Business Directory" },
];

// Initial emails waiting for administrator approval.
const initialApprovals = [
  {
    id: 1,
    leadId: 1,
    company: "CloudSync Inc.",
    contact: "Sarah Mitchell",
    email: "sarah.mitchell@cloudsync.example",
    title: "Chief Technology Officer",
    subject: "Improving operational efficiency at CloudSync",
    body: "Hi Sarah,\n\nI came across CloudSync and noticed your work in the technology sector. I wanted to introduce our approach to helping teams reduce manual processes and improve sales efficiency.\n\nWould you be available for a brief conversation next week to explore whether this could be useful for your team?\n\nBest regards,\nAutoReach Sales Team",
    date: "Dec 04, 2026",
    status: "Pending",
  },
  {
    id: 2,
    leadId: 2,
    company: "BrightPath Solutions",
    contact: "James Wilson",
    email: "james.wilson@brightpath.example",
    title: "CEO",
    subject: "A smarter approach to business automation",
    body: "Hi James,\n\nI noticed BrightPath Solutions operates in the software industry. Many growing companies are exploring ways to simplify their sales workflows and improve team productivity.\n\nI would love to share a few ideas that may be relevant to your business.\n\nWould a short introductory meeting work for you?\n\nKind regards,\nAutoReach Sales Team",
    date: "Dec 04, 2026",
    status: "Pending",
  },
  {
    id: 3,
    leadId: 5,
    company: "Nexora Systems",
    contact: "Olivia Martin",
    email: "olivia.martin@nexora.example",
    title: "Head of Sales",
    subject: "Helping Nexora streamline its sales workflow",
    body: "Hi Olivia,\n\nI wanted to reach out because your role at Nexora Systems appears closely connected to sales operations and business growth.\n\nOur solution focuses on reducing repetitive sales tasks and helping teams organize their outreach more efficiently.\n\nWould you be interested in a quick discussion?\n\nBest,\nAutoReach Sales Team",
    date: "Dec 03, 2026",
    status: "Pending",
  },
  {
    id: 4,
    leadId: 3,
    company: "NovaTech Group",
    contact: "Emily Carter",
    email: "emily.carter@novatech.example",
    title: "IT Director",
    subject: "Exploring automation opportunities at NovaTech",
    body: "Hi Emily,\n\nI am reaching out to introduce an approach that may help technology teams reduce manual work and improve their operational processes.\n\nGiven your role at NovaTech Group, I thought this topic might be relevant to your work.\n\nWould you be open to a brief introductory conversation?\n\nRegards,\nAutoReach Sales Team",
    date: "Dec 03, 2026",
    status: "Pending",
  },
];

// AI Brain logo used in the AutoReach website header.
function AIBrainLogo() {
  return (
    <svg
      viewBox="0 0 100 100"
      className="ai-brain-logo"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M49 19 C39 8 22 17 24 31 C10 34 12 53 22 59 C15 72 27 85 40 80 C44 91 56 91 60 80 C74 86 86 73 78 60 C90 49 84 34 74 31 C77 17 59 9 49 19Z"
        stroke="#69A9E8"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <path
        d="M49 20 V79 M25 39 L43 48 L29 62 M74 39 L56 48 L70 62 M43 48 V66 M56 48 V66"
        stroke="#69A9E8"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <circle cx="25" cy="39" r="4" fill="#FFFFFF" />
      <circle cx="74" cy="39" r="4" fill="#FFFFFF" />
      <circle cx="29" cy="62" r="4" fill="#FFFFFF" />
      <circle cx="70" cy="62" r="4" fill="#FFFFFF" />
      <circle cx="49" cy="20" r="4" fill="#FFFFFF" />
      <circle cx="49" cy="79" r="4" fill="#FFFFFF" />
    </svg>
  );
}

function App() {
  // Track the currently active page.
  const [activePage, setActivePage] = useState("Dashboard");

  // Controls Approval Mode ON/OFF.
  const [isApprovalModeOn, setIsApprovalModeOn] = useState(true);

  // Track the currently open navigation dropdown.
  const [openCategory, setOpenCategory] = useState(null);
// Reference for the complete header and navigation area.
const navigationRef = useRef(null);

// Close dropdown when clicking or touching outside the header.
useEffect(() => {
  const handleOutsideClick = (event) => {
    if (
      navigationRef.current &&
      !navigationRef.current.contains(event.target)
    ) {
      setOpenCategory(null);
      setIsProfileMenuOpen(false);
    }
  };

  document.addEventListener("pointerdown", handleOutsideClick);

  return () => {
    document.removeEventListener("pointerdown", handleOutsideClick);
  };
}, []);
  // Track login and profile menu states.
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);

  // Track the global automation pause state.
  const [isPaused, setIsPaused] = useState(false);

  // Knowledge Base states.
  const [documents, setDocuments] = useState(initialDocuments);
  const [searchTerm, setSearchTerm] = useState("");

  // Ideal Customer Profile states.
  const [icp, setIcp] = useState({
    profileName: "Technology Decision Makers",
    companySize: "51–200 employees",
    industry: "Information Technology",
    location: "United States",
    revenue: "Rs 1M – Rs 10M",
    jobTitles: "CEO, CTO, IT Director, Operations Manager",
    painPoints: "Manual processes, lead generation, poor sales efficiency",
    keywords: "B2B SaaS, automation, CRM, sales technology",
    excludedIndustries: "Government, Non-profit",
  });
  const [savedIcp, setSavedIcp] = useState(null);

  // Lead Discovery states.
  const [leads, setLeads] = useState(initialLeads);
  const [leadSearch, setLeadSearch] = useState("");
  const [industryFilter, setIndustryFilter] = useState("All Industries");
  const [locationFilter, setLocationFilter] = useState("All Locations");
  const [statusFilter, setStatusFilter] = useState("All Statuses");
  const [discoveryComplete, setDiscoveryComplete] = useState(false);
  const [discoveryMessage, setDiscoveryMessage] = useState("");

  // Lead Qualification states.
  const [qualificationResults, setQualificationResults] = useState({});
  const [qualificationComplete, setQualificationComplete] = useState(false);
  const [qualificationFilter, setQualificationFilter] = useState("All Results");
  const [selectedQualificationLead, setSelectedQualificationLead] = useState(null);
  const [qualificationMessage, setQualificationMessage] = useState("");

  // Approval Queue states.
  const [approvals, setApprovals] = useState(initialApprovals);
  const [approvalFilter, setApprovalFilter] = useState("All");
  const [selectedApproval, setSelectedApproval] = useState(initialApprovals[0]);
  const [approvalMessage, setApprovalMessage] = useState("");

  // Reference for the hidden file input.
  const fileInputRef = useRef(null);

  // Navigate to a page and close all navigation dropdowns.
  const handleNavigation = (page) => {
    setActivePage(page);
    setOpenCategory(null);
    setIsProfileMenuOpen(false);
  };

  // Open or close a category dropdown.
  const handleCategoryToggle = (category) => {
    setOpenCategory((previous) =>
      previous === category ? null : category
    );
    setIsProfileMenuOpen(false);
  };

  // Toggle Pause All / Resume All.
  const handlePause = () => setIsPaused((previous) => !previous);

  // Log out and return to the login page.
  const handleLogout = () => {
    setIsLoggedIn(false);
    setActivePage("Dashboard");
    setOpenCategory(null);
    setIsProfileMenuOpen(false);
    setIsPaused(false);
  };

  // Remove a lead from the workspace.
  const handleDeleteLead = (leadId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to remove this lead from AutoReach?"
    );

    if (!confirmDelete) return;

    setLeads((previous) =>
      previous.filter((lead) => lead.id !== leadId)
    );

    setQualificationResults((previous) => {
      const updatedResults = { ...previous };
      delete updatedResults[leadId];
      return updatedResults;
    });

    setSelectedQualificationLead((previous) =>
      previous?.id === leadId ? null : previous
    );
  };

  // Open the file selection window.
  const openFilePicker = () => fileInputRef.current?.click();

  // Convert file sizes into readable text.
  const formatFileSize = (bytes) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  // Add selected files to the Knowledge Base.
  const handleFileUpload = (event) => {
    const selectedFiles = Array.from(event.target.files || []);
    const allowedExtensions = ["pdf", "doc", "docx", "txt"];

    const validFiles = selectedFiles.filter((file) =>
      allowedExtensions.includes(file.name.split(".").pop().toLowerCase())
    );

    const newDocuments = validFiles.map((file, index) => ({
      id: Date.now() + index,
      name: file.name,
      type: file.name.split(".").pop().toUpperCase(),
      size: formatFileSize(file.size),
      date: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
      }),
      status: "Uploaded",
    }));

    setDocuments((previous) => [...newDocuments, ...previous]);
    event.target.value = "";
  };

  // Add manually entered text to the Knowledge Base.
  const handleAddText = (textData) => {
    const newDocument = {
      id: Date.now(),
      name: textData.title,
      type: "TEXT",
      size: `${(new Blob([textData.content]).size / 1024).toFixed(1)} KB`,
      date: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
      }),
      status: "Indexed",
      category: textData.category,
      content: textData.content,
    };

    setDocuments((previous) => [newDocument, ...previous]);
  };

  // Delete a Knowledge Base document.
  const handleDeleteDocument = (documentId) => {
    if (window.confirm("Are you sure you want to remove this document?")) {
      setDocuments((previous) =>
        previous.filter((document) => document.id !== documentId)
      );
    }
  };

  // Filter documents by filename.
  const filteredDocuments = documents.filter((document) =>
    document.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Update an ICP form field.
  const handleIcpChange = (event) => {
    const { name, value } = event.target;
    setIcp((previous) => ({ ...previous, [name]: value }));
  };

  // Save the ICP profile.
  const handleSaveIcp = (event) => {
    event.preventDefault();
    setSavedIcp({ ...icp });
    window.alert("Ideal Customer Profile saved successfully!");
  };

  // Reset the ICP form.
  const handleResetIcp = () => {
    setIcp({
      profileName: "",
      companySize: "Any company size",
      industry: "",
      location: "",
      revenue: "Any revenue",
      jobTitles: "",
      painPoints: "",
      keywords: "",
      excludedIndustries: "",
    });
    setSavedIcp(null);
  };

  // Simulate discovery of additional leads.
  const handleDiscoverLeads = () => {
    if (isPaused) {
      setDiscoveryMessage(
        "Automation is paused. Resume All before discovering leads."
      );
      return;
    }

    if (discoveryComplete) {
      setDiscoveryMessage(
        "Demo discovery has already been completed. You can explore the discovered leads below."
      );
      return;
    }

    setLeads((previous) => [...previous, ...moreSampleLeads]);
    setDiscoveryComplete(true);
    setDiscoveryMessage(
      "Discovery complete! 6 sample leads have been added to your results."
    );
  };

  // Filter leads using search and dropdown filters.
  const filteredLeads = leads.filter((lead) => {
    const searchMatch = `${lead.company} ${lead.contact} ${lead.title} ${lead.industry} ${lead.location}`
      .toLowerCase()
      .includes(leadSearch.toLowerCase());

    const industryMatch =
      industryFilter === "All Industries" || lead.industry === industryFilter;

    const locationMatch =
      locationFilter === "All Locations" || lead.location.includes(locationFilter);

    const statusMatch =
      statusFilter === "All Statuses" || lead.status === statusFilter;

    return searchMatch && industryMatch && locationMatch && statusMatch;
  });

  // Generate qualification reasons for a lead.
  const getQualificationReasons = (lead) => {
    const reasons = [];

    if (lead.score >= 80) {
      reasons.push("Strong match with the target customer profile.");
    } else if (lead.score >= 65) {
      reasons.push("Moderate match; additional research is recommended.");
    } else {
      reasons.push("Low overall match score; review before outreach.");
    }

    if (
      [
        "CEO",
        "Chief Executive Officer",
        "Chief Technology Officer",
        "IT Director",
        "Managing Director",
      ].some((role) => lead.title.includes(role))
    ) {
      reasons.push(
        "Contact appears to hold a senior decision-making position."
      );
    } else {
      reasons.push("Decision-making authority should be verified.");
    }

    if (["Technology", "Software", "IT Services"].includes(lead.industry)) {
      reasons.push(
        "Industry is relevant to the selected technology-focused profile."
      );
    } else {
      reasons.push("Industry relevance needs further review.");
    }

    return reasons;
  };

  // Calculate qualification status from the lead score.
  const getQualificationStatus = (score) => {
    if (score >= 80) return "Qualified";
    if (score >= 65) return "Needs Review";
    return "Disqualified";
  };

  // Run the frontend qualification demo.
  const handleRunQualification = () => {
    if (isPaused) {
      setQualificationMessage(
        "Automation is paused. Select Resume All before running qualification."
      );
      return;
    }

    const results = {};

    leads.forEach((lead) => {
      const status = getQualificationStatus(lead.score);

      results[lead.id] = {
        status,
        score: lead.score,
        reasons: getQualificationReasons(lead),
        evidence: [
          `Industry identified as ${lead.industry}.`,
          `Company size listed as ${lead.employees} employees.`,
          `Contact role identified as ${lead.title}.`,
          `Lead source: ${lead.source}.`,
        ],
      };
    });

    setQualificationResults(results);
    setQualificationComplete(true);
    setQualificationMessage(
      `Qualification complete! ${leads.length} sample leads have been evaluated.`
    );
    setSelectedQualificationLead(null);
  };

  // Build qualification rows for all leads.
  const qualificationLeads = leads.map((lead) => ({
    ...lead,
    qualification: qualificationResults[lead.id] || null,
    qualificationStatus: qualificationResults[lead.id]?.status || "Pending",
    qualificationScore: qualificationResults[lead.id]?.score ?? lead.score,
  }));

  // Filter qualification results.
  const filteredQualificationLeads = qualificationLeads.filter((lead) => (
    qualificationFilter === "All Results" ||
    lead.qualificationStatus === qualificationFilter
  ));

  // Count leads by qualification status.
  const qualifiedCount = qualificationLeads.filter(
    (lead) => lead.qualificationStatus === "Qualified"
  ).length;

  const reviewCount = qualificationLeads.filter(
    (lead) => lead.qualificationStatus === "Needs Review"
  ).length;

  const disqualifiedCount = qualificationLeads.filter(
    (lead) => lead.qualificationStatus === "Disqualified"
  ).length;

  const pendingCount = qualificationLeads.filter(
    (lead) => lead.qualificationStatus === "Pending"
  ).length;

  // Count emails awaiting approval.
  const pendingApprovalCount = approvals.filter(
    (item) => item.status === "Pending"
  ).length;

  // Filter approval records.
  const filteredApprovals = approvals.filter(
    (item) => approvalFilter === "All" || item.status === approvalFilter
  );

  // Approve or reject an email.
  const handleApprovalAction = (approvalId, newStatus) => {
    const selectedItem = approvals.find((item) => item.id === approvalId);

    if (!selectedItem || selectedItem.status !== "Pending") {
      setApprovalMessage("This email has already been reviewed.");
      return;
    }

    setApprovals((previous) =>
      previous.map((item) =>
        item.id === approvalId ? { ...item, status: newStatus } : item
      )
    );

    setApprovalMessage(
      newStatus === "Approved"
        ? `Email for ${selectedItem.company} has been approved.`
        : `Email for ${selectedItem.company} has been rejected.`
    );

    setSelectedApproval({ ...selectedItem, status: newStatus });
  };

  // Edit the subject and body of a pending email.
  const handleEditApproval = (approvalId, updatedSubject, updatedBody) => {
    const selectedItem = approvals.find(
      (item) => item.id === approvalId
    );

    if (!selectedItem || selectedItem.status !== "Pending") {
      setApprovalMessage("Only pending emails can be edited.");
      return;
    }

    setApprovals((previous) =>
      previous.map((item) =>
        item.id === approvalId
          ? {
              ...item,
              subject: updatedSubject,
              body: updatedBody,
            }
          : item
      )
    );

    setSelectedApproval({
      ...selectedItem,
      subject: updatedSubject,
      body: updatedBody,
    });

    setApprovalMessage(
      "Email updated successfully. It is still pending approval."
    );
  };

  // Display a placeholder for an unknown page.
  const renderPlaceholder = () => (
    <div className="page-content">
      <div className="page-heading">
        <div>
          <p className="eyebrow">AUTOREACH WORKSPACE</p>
          <h1>{activePage}</h1>
          <p className="page-subtitle">
            This module is part of the AutoReach system.
          </p>
        </div>
      </div>

      <section className="content-card placeholder-card">
        <div className="placeholder-icon">✦</div>
        <h2>{activePage} Module</h2>
        <p>
          We will build this module step by step in the upcoming development
          stages.
        </p>
        <span className="preview-tag">Coming in next steps</span>
      </section>
    </div>
  );

  // Display the selected module.
  const renderPage = () => {
    if (activePage === "Dashboard") {
      return (
        <Dashboard
          leads={leads}
          pendingApprovalCount={pendingApprovalCount}
          approvals={approvals}
          onNavigate={handleNavigation}
          onDeleteLead={handleDeleteLead}
        />
      );
    }

    if (activePage === "Knowledge Base") {
      return (
        <KnowledgeBase
          documents={documents}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          filteredDocuments={filteredDocuments}
          openFilePicker={openFilePicker}
          fileInputRef={fileInputRef}
          handleFileUpload={handleFileUpload}
          handleDeleteDocument={handleDeleteDocument}
          onAddText={handleAddText}
        />
      );
    }

    if (activePage === "Ideal Customer Profile") {
      return (
        <IdealCustomerProfile
          icp={icp}
          savedIcp={savedIcp}
          handleSaveIcp={handleSaveIcp}
          handleIcpChange={handleIcpChange}
          handleResetIcp={handleResetIcp}
        />
      );
    }

    if (activePage === "Lead Discovery") {
      return (
        <LeadDiscovery
          leads={leads}
          handleDiscoverLeads={handleDiscoverLeads}
          icp={icp}
          setActivePage={setActivePage}
          discoveryMessage={discoveryMessage}
          filteredLeads={filteredLeads}
          leadSearch={leadSearch}
          setLeadSearch={setLeadSearch}
          industryFilter={industryFilter}
          setIndustryFilter={setIndustryFilter}
          locationFilter={locationFilter}
          setLocationFilter={setLocationFilter}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
        />
      );
    }

    if (activePage === "Lead Qualification") {
      return (
        <LeadQualification
          leads={leads}
          handleRunQualification={handleRunQualification}
          qualifiedCount={qualifiedCount}
          reviewCount={reviewCount}
          disqualifiedCount={disqualifiedCount}
          pendingCount={pendingCount}
          qualificationMessage={qualificationMessage}
          filteredQualificationLeads={filteredQualificationLeads}
          qualificationFilter={qualificationFilter}
          setQualificationFilter={setQualificationFilter}
          selectedQualificationLead={selectedQualificationLead}
          setSelectedQualificationLead={setSelectedQualificationLead}
          qualificationComplete={qualificationComplete}
        />
      );
    }

   
if (activePage === "AI Agents") {
  return (
    <div className="page-content">
      <AIAgents />
    </div>
  );
}


    if (activePage === "Approval Queue") {
      return (
        <ApprovalQueue
          pendingApprovalCount={pendingApprovalCount}
          approvals={approvals}
          approvalMessage={approvalMessage}
          filteredApprovals={filteredApprovals}
          approvalFilter={approvalFilter}
          setApprovalFilter={setApprovalFilter}
          selectedApproval={selectedApproval}
          setSelectedApproval={setSelectedApproval}
          setApprovalMessage={setApprovalMessage}
          handleApprovalAction={handleApprovalAction}
          handleEditApproval={handleEditApproval}
        />
      );
    }

    if (activePage === "Conversations") {
      return <Conversations />;
    }

    if (activePage === "Analytics") {
      return (
        <div className="settings-activity-scroll">
          <Analytics />
        </div>
      );
    }

    if (activePage === "Settings") {
      return (
        <div className="settings-activity-scroll">
          <Settings />
        </div>
      );
    }

    if (activePage === "Activity Log") {
      return (
        <div className="settings-activity-scroll">
          <ActivityLog />
        </div>
      );
    }

    if (activePage === "Admin Management") {
      return (
        <div className="settings-activity-scroll">
          <Admin />
        </div>
      );
    }

    if (activePage === "Finance Management") {
      return (
        <div className="settings-activity-scroll">
          <Finance />
        </div>
      );
    }

    return renderPlaceholder();
  };

  // Display Login before opening the workspace.
  if (!isLoggedIn) {
    return <Login onLogin={() => setIsLoggedIn(true)} />;
  }

  // Determine which category contains the active module.
  const activeCategory = Object.keys(menuGroups).find((category) =>
    menuGroups[category].includes(activePage)
  );

 
  // Main AutoReach interface.
  return (
    <div className="app-shell horizontal-app-shell">
      <header
  className="horizontal-header"
  ref={navigationRef}
>

        {/* Top row: Brand on left and controls on right. */}
        <div className="horizontal-header-main">

        

{/* AutoReach brand with AI Brain logo. */}
<button
  type="button"
  className="horizontal-brand"
  onClick={() => handleNavigation("Dashboard")}
>
  <span className="brand-mark">
    <AIBrainLogo />
  </span>

  <span className="brand-name">AutoReach</span>
</button>



          {/* Right-side controls. */}
          <div className="horizontal-header-actions">

<button
  type="button"
  className={`approval-mode-toggle ${isApprovalModeOn ? "is-on" : "is-off"}`}
  onClick={() => setIsApprovalModeOn((previous) => !previous)}
>
  <i />
  Approval Mode
  <strong>{isApprovalModeOn ? "ON" : "OFF"}</strong>
</button>


            <button
              type="button"
              className={`pause-button ${isPaused ? "paused" : ""}`}
              onClick={handlePause}
            >
              {isPaused ? "▶ Resume All" : "Ⅱ Pause All"}
            </button>

            {/* Administration dropdown. */}
            <div className="horizontal-nav-group administration-group">

              <button
                type="button"
                className={`horizontal-nav-link horizontal-dropdown-trigger ${
                  menuGroups.Administration.includes(activePage) ? "active" : ""
                } ${
                  openCategory === "Administration" ? "dropdown-open" : ""
                }`}
                onClick={() => handleCategoryToggle("Administration")}
                aria-expanded={openCategory === "Administration"}
              >
                <span className="horizontal-nav-icon">⚙</span>
                <span>Administration</span>
                <span className={`nav-chevron ${
                  openCategory === "Administration" ? "rotated" : ""
                }`}>
                  ▾
                </span>
              </button>

              {openCategory === "Administration" && (
                <div className="horizontal-dropdown-menu">
                  <div className="horizontal-dropdown-heading">
                    <span>⚙</span>
                    <strong>Administration</strong>
                  </div>

                  {menuGroups.Administration.map((item) => (
                    <button
                      type="button"
                      key={item}
                      className={`horizontal-dropdown-item ${
                        activePage === item ? "active" : ""
                      }`}
                      onClick={() => handleNavigation(item)}
                    >
                      <span className="dropdown-item-dot" />
                      <span>{item}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Workspace Admin profile menu. */}
            <div className="user-profile-wrapper horizontal-profile-wrapper">

              <button
                type="button"
                className="user-profile horizontal-user-profile"
                onClick={() => {
                  setIsProfileMenuOpen((previous) => !previous);
                  setOpenCategory(null);
                }}
                aria-expanded={isProfileMenuOpen}
              >
                <div className="user-avatar">ZR</div>

                <div className="user-profile-info">
                  <strong>Workspace Admin</strong>
                  <small>Administrator</small>
                </div>

                <span className="user-menu">
                  {isProfileMenuOpen ? "×" : "•••"}
                </span>
              </button>

              {isProfileMenuOpen && (
                <div className="profile-dropdown horizontal-profile-dropdown">

                  <button
                    type="button"
                    className="profile-dropdown-item"
                    onClick={() => handleNavigation("Settings")}
                  >
                    <span>⚙</span>
                    Profile Settings
                  </button>

                  <div className="profile-dropdown-divider" />

                  <button
                    type="button"
                    className="profile-dropdown-item logout-item"
                    onClick={handleLogout}
                  >
                    <span>↪</span>
                    Logout
                  </button>

                </div>
              )}
            </div>
          </div>
        </div>


{/* Centered main navigation bar. */}
<nav
  className="horizontal-nav"
>

  {/* Dashboard direct link. */}
  <button
    type="button"
    className={`horizontal-nav-link ${
      activePage === "Dashboard" ? "active" : ""
    }`}
    onClick={() => handleNavigation("Dashboard")}
  >
    <span className="horizontal-nav-icon">⌂</span>
    Dashboard
  </button>

  {/* Navigation categories. */}
  {Object.entries(menuGroups)
    .filter(([category]) => category !== "Administration")
    .map(([category, modules]) => {
      const isOpen = openCategory === category;
      const hasActiveModule = modules.includes(activePage);

      return (
        <div className="horizontal-nav-group" key={category}>

          <button
            type="button"
            className={`horizontal-nav-link horizontal-dropdown-trigger ${
              hasActiveModule ? "active" : ""
            } ${isOpen ? "dropdown-open" : ""}`}
            onClick={() => handleCategoryToggle(category)}
            aria-expanded={isOpen}
          >
            <span className="horizontal-nav-icon">
              {groupIcons[category]}
            </span>

            <span>{category}</span>

            {category === "AI & Outreach" &&
              pendingApprovalCount > 0 && (
                <span className="nav-count">
                  {pendingApprovalCount}
                </span>
              )}

            <span className={`nav-chevron ${
              isOpen ? "rotated" : ""
            }`}>
              ▾
            </span>
          </button>

          {/* Dropdown contains module names only. */}
          {isOpen && (
            <div className="horizontal-dropdown-menu">

              {modules.map((item) => (
                <button
                  type="button"
                  key={item}
                  className={`horizontal-dropdown-item ${
                    activePage === item ? "active" : ""
                  }`}
                  onClick={() => handleNavigation(item)}
                >
                  <span className="dropdown-item-dot" />
                  <span>{item}</span>

                  {item === "Approval Queue" &&
                    pendingApprovalCount > 0 && (
                      <span className="dropdown-item-count">
                        {pendingApprovalCount}
                      </span>
                    )}
                </button>
              ))}

            </div>
          )}
        </div>
      );
    })}
</nav>


        {/* Breadcrumb row. */}
        <div className="horizontal-breadcrumb">
          <span>Workspace</span>
          <span className="breadcrumb-separator">/</span>

          {activeCategory && (
            <>
              <span>{activeCategory}</span>
              <span className="breadcrumb-separator">/</span>
            </>
          )}

          <strong>{activePage}</strong>
        </div>
      </header>

      {/* Main workspace content. */}
      <main className="main-area horizontal-main-area">

        {isPaused && (
          <div className="pause-banner">
            All automation is paused. Select Resume All to continue.
          </div>
        )}

        {renderPage()}

      </main>
    </div>
  );
}

// Export the application component for Vite.
export default App;
