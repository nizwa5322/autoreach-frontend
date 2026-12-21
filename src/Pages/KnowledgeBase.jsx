
import { useState } from "react"; // Import useState to manage the Add Text form.
import "./KnowledgeBase.css";
function KnowledgeBase({
  documents,
  searchTerm,
  setSearchTerm,
  filteredDocuments,
  openFilePicker,
  fileInputRef,
  handleFileUpload,
  handleDeleteDocument,
  onAddText, // Receive the function that saves text in App.jsx.
}) {
  // Control whether the Add Text form is visible.
  const [showTextForm, setShowTextForm] = useState(false);

  // Store the title entered by the user.
  const [textTitle, setTextTitle] = useState("");

  // Store the selected category.
  const [textCategory, setTextCategory] = useState("Company Profile");

  // Store the text entered or pasted by the user.
  const [textContent, setTextContent] = useState("");

  // Save the entered text in the Knowledge Base.
  const handleSaveText = (event) => {
    event.preventDefault();

    // Prevent saving if the title or content is empty.
    if (!textTitle.trim() || !textContent.trim()) {
      window.alert("Please enter a title and text content.");
      return;
    }

    // Send the text details to the parent App component.
    onAddText({
      title: textTitle.trim(),
      category: textCategory,
      content: textContent.trim(),
    });

    // Clear the form after saving.
    setTextTitle("");
    setTextCategory("Company Profile");
    setTextContent("");

    // Close the form.
    setShowTextForm(false);
  };

  return (
    <div className="page-content">

      {/* Knowledge Base page heading */}
      <div className="page-heading">
        <div>
          <p className="eyebrow">DATA MANAGEMENT</p>
          <h1>Knowledge Base</h1>
          <p className="page-subtitle">
            Manage the documents your AI agents use as their knowledge source.
          </p>
        </div>
      </div>

      {/* Document upload section */}
      <section className="upload-card">
        <div className="upload-symbol">↑</div>
        <h3>Upload Knowledge Documents</h3>
        <p>
          Add company information, product details, sales guidelines,
          and other useful documents.
        </p>

        {/* Keep the existing document upload button. */}
        <button className="primary-button" onClick={openFilePicker}>
          ＋ Upload Documents
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.doc,.docx,.txt"
          multiple
          hidden
          onChange={handleFileUpload}
        />

        <span className="upload-hint">
          Supported formats: PDF, DOC, DOCX, TXT
        </span>

        {/* Add a separate option for entering text directly. */}
        <button
          className="secondary-button"
          onClick={() => setShowTextForm(!showTextForm)}
        >
          ＋ Add Text
        </button>
      </section>

      {/* Show the text entry form when Add Text is clicked. */}
      {showTextForm && (
        <section className="content-card add-text-card">
          <div className="section-heading">
            <div>
              <h3>Add Text to Knowledge Base</h3>
              <p>Enter or paste useful company information below.</p>
            </div>
          </div>

          <form onSubmit={handleSaveText} className="add-text-form">

            {/* Text document title field. */}
            <label>Document Title</label>
            <input
              type="text"
              placeholder="e.g. Company Overview"
              value={textTitle}
              onChange={(event) => setTextTitle(event.target.value)}
              required
            />

            {/* Select the category of the text. */}
            <label>Category</label>
            <select
              value={textCategory}
              onChange={(event) => setTextCategory(event.target.value)}
            >
              <option>Company Profile</option>
              <option>Products</option>
              <option>Services</option>
              <option>Sales Guidelines</option>
              <option>Target Market</option>
              <option>Other</option>
            </select>

            {/* Text area for typing or pasting information. */}
            <label>Text Content</label>
            <textarea
              rows="6"
              placeholder="Type or paste your company information here..."
              value={textContent}
              onChange={(event) => setTextContent(event.target.value)}
              required
            />

            {/* Save or cancel the text entry. */}
            <div className="add-text-actions">
              <button type="submit" className="primary-button">
                Save Text
              </button>

              <button
                type="button"
                className="secondary-button"
                onClick={() => setShowTextForm(false)}
              >
                Cancel
              </button>
            </div>
          </form>
        </section>
      )}

      {/* Uploaded documents and saved text table */}
      <section className="content-card document-card">

        <div className="section-heading document-heading">
          <div>
            <h3>Knowledge Documents</h3>
            <p>{documents.length} items in your knowledge base</p>
          </div>

          {/* Search uploaded documents and saved text. */}
          <input
            className="search-input"
            type="search"
            placeholder="Search documents..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>DOCUMENT NAME</th>
                <th>TYPE</th>
                <th>FILE SIZE</th>
                <th>UPLOAD DATE</th>
                <th>STATUS</th>
                <th>ACTION</th>
              </tr>
            </thead>

            <tbody>
              {filteredDocuments.map((document) => (
                <tr key={document.id}>
                  <td>
                    <strong>{document.name}</strong>
                  </td>
                  <td>{document.type}</td>
                  <td>{document.size}</td>
                  <td>{document.date}</td>
                  <td>
                    <span className={`status-pill ${document.status.toLowerCase()}`}>
                      {document.status}
                    </span>
                  </td>
                  <td>
                    <button
                      className="delete-button"
                      onClick={() => handleDeleteDocument(document.id)}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}

              {filteredDocuments.length === 0 && (
                <tr>
                  <td colSpan="6" className="empty-cell">
                    No matching documents found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Explain the current frontend demo limitation. */}
      <p className="info-note">
        ⓘ Demo mode: uploaded files and saved text are stored in frontend
        state during this browser session. Permanent storage and AI indexing
        will be connected with the backend later.
      </p>

    </div>
  );
}

// Export the Knowledge Base component.
export default KnowledgeBase;
