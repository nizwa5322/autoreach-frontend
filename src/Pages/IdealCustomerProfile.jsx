import "./IdealCustomerProfile.css";
function IdealCustomerProfile({
  icp,
  savedIcp,
  handleSaveIcp,
  handleIcpChange,
  handleResetIcp
}) {
  return (
    <div className="page-content">

      {/* ICP page heading */}
      <div className="page-heading">
        <div>
          <p className="eyebrow">TARGETING CONFIGURATION</p>
          <h1>Ideal Customer Profile</h1>
          <p className="page-subtitle">
            Define the companies and decision-makers your business wants to reach.
          </p>
        </div>
        <span className="mode-chip">Profile Setup</span>
      </div>

      {/* Introduction section */}
      <div className="icp-intro">
        <div className="icp-intro-icon">◎</div>
        <div>
          <h3>Build your ideal customer profile</h3>
          <p>
            Provide details about your target companies. AutoReach will use
            these criteria in lead discovery and qualification.
          </p>
        </div>
      </div>

      <div className="icp-layout">

        {/* ICP form */}
        <form className="content-card icp-form" onSubmit={handleSaveIcp}>

          {/* Section 1: Company Information */}
          <div className="form-section-heading">
            <span className="form-step">01</span>
            <div>
              <h3>Company Information</h3>
              <p>Describe the type of organization you want to target.</p>
            </div>
          </div>

          <div className="form-field full-field">
            <label htmlFor="profileName">Profile Name</label>
            <input
              id="profileName"
              name="profileName"
              value={icp.profileName}
              onChange={handleIcpChange}
              placeholder="e.g. Technology Decision Makers"
              required
            />
          </div>

          <div className="form-two-columns">

            <div className="form-field">
              <label htmlFor="companySize">Company Size</label>
              <select
                id="companySize"
                name="companySize"
                value={icp.companySize}
                onChange={handleIcpChange}
              >
                <option>Any company size</option>
                <option>1–10 employees</option>
                <option>11–50 employees</option>
                <option>51–200 employees</option>
                <option>201–500 employees</option>
                <option>501–1,000 employees</option>
                <option>1,000+ employees</option>
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="industry">Industry</label>
              <select
                id="industry"
                name="industry"
                value={icp.industry}
                onChange={handleIcpChange}
              >
                <option value="">Select industry</option>
                <option>Information Technology</option>
                <option>Software Development</option>
                <option>Financial Services</option>
                <option>Healthcare</option>
                <option>Education</option>
                <option>Manufacturing</option>
                <option>Retail & E-commerce</option>
                <option>Marketing & Advertising</option>
                <option>Telecommunications</option>
                <option>Other</option>
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="location">Target Geography</label>
              <input
                id="location"
                name="location"
                value={icp.location}
                onChange={handleIcpChange}
                placeholder="e.g. United States"
              />
            </div>

            <div className="form-field">
              <label htmlFor="revenue">Annual Revenue</label>
              <select
                id="revenue"
                name="revenue"
                value={icp.revenue}
                onChange={handleIcpChange}
              >
                <option>Any revenue</option>
                <option>Below Rs1M</option>
                <option>Rs1M – Rs10M</option>
                <option>Rs10M – Rs50M</option>
                <option>Rs50M – Rs100M</option>
                <option>Rs100M+</option>
              </select>
            </div>

          </div>

          <div className="form-divider" />

          {/* Section 2: Decision Makers */}
          <div className="form-section-heading">
            <span className="form-step">02</span>
            <div>
              <h3>Decision-Makers</h3>
              <p>Identify the people who influence purchasing decisions.</p>
            </div>
          </div>

          <div className="form-field full-field">
            <label htmlFor="jobTitles">Target Job Titles</label>
            <textarea
              id="jobTitles"
              name="jobTitles"
              rows="3"
              value={icp.jobTitles}
              onChange={handleIcpChange}
              placeholder="e.g. CEO, CTO, IT Director"
            />
            <span className="field-hint">
              Separate multiple job titles with commas.
            </span>
          </div>

          <div className="form-divider" />

          {/* Section 3: Customer Needs and Keywords */}
          <div className="form-section-heading">
            <span className="form-step">03</span>
            <div>
              <h3>Customer Needs & Keywords</h3>
              <p>Describe customer challenges and relevant search terms.</p>
            </div>
          </div>

          <div className="form-field full-field">
            <label htmlFor="painPoints">Pain Points</label>
            <textarea
              id="painPoints"
              name="painPoints"
              rows="3"
              value={icp.painPoints}
              onChange={handleIcpChange}
              placeholder="What problems does your product solve?"
            />
          </div>

          <div className="form-field full-field">
            <label htmlFor="keywords">Industry Keywords</label>
            <textarea
              id="keywords"
              name="keywords"
              rows="2"
              value={icp.keywords}
              onChange={handleIcpChange}
              placeholder="e.g. B2B SaaS, automation, CRM"
            />
          </div>

          <div className="form-divider" />

          {/* Section 4: Exclusion Criteria */}
          <div className="form-section-heading">
            <span className="form-step">04</span>
            <div>
              <h3>Exclusion Criteria</h3>
              <p>Specify industries you do not want to target.</p>
            </div>
          </div>

          <div className="form-field full-field">
            <label htmlFor="excludedIndustries">Excluded Industries</label>
            <input
              id="excludedIndustries"
              name="excludedIndustries"
              value={icp.excludedIndustries}
              onChange={handleIcpChange}
              placeholder="e.g. Government, Non-profit"
            />
          </div>

          {/* Form action buttons */}
          <div className="form-actions">
            <button
              type="button"
              className="secondary-button"
              onClick={handleResetIcp}
            >
              Reset Form
            </button>

            <button type="submit" className="primary-button">
              Save ICP Profile →
            </button>
          </div>

        </form>

        {/* Right-side profile preview */}
        <aside className="icp-side-column">

          <section className="content-card preview-card">

            <div className="preview-heading">
              <span className="preview-icon">▤</span>
              <div>
                <h3>Profile Preview</h3>
                <p>Live profile overview</p>
              </div>
            </div>

            <h4>{icp.profileName || "Untitled Profile"}</h4>
            <span className="preview-tag">Ideal Customer Profile</span>

            {[
              ["Company Size", icp.companySize],
              ["Industry", icp.industry],
              ["Location", icp.location],
              ["Annual Revenue", icp.revenue],
              ["Job Titles", icp.jobTitles],
              ["Keywords", icp.keywords],
              ["Excluded Industries", icp.excludedIndustries]
            ].map(([label, value]) => (
              <div className="preview-detail" key={label}>
                <span>{label}</span>
                <strong>{value || "Not specified"}</strong>
              </div>
            ))}

            <div className="preview-save-status">
              <span className={`save-indicator ${savedIcp ? "saved" : ""}`} />
              {savedIcp
                ? "Profile saved in this session"
                : "Unsaved changes"}
            </div>

          </section>

          {/* Helpful targeting tip */}
          <section className="tip-card">
            <span className="tip-icon">✦</span>
            <h3>Pro Tip</h3>
            <p>
              Be specific about company size, industry, and job titles.
              Clear targeting criteria can help improve lead discovery results.
            </p>
          </section>

        </aside>
      </div>
    </div>
  );
}

// Export the Ideal Customer Profile component.
export default IdealCustomerProfile;
