
import React, { useMemo, useState } from "react";
import "./Admin.css";

// Store sample workspace users for the frontend demonstration.
const initialUsers = [
  { id: 1, name: "Sarah Mitchell", email: "sarah@autoreach.com", department: "Sales", role: "Manager", status: "Active" },
  { id: 2, name: "James Wilson", email: "james@autoreach.com", department: "Marketing", role: "Executive", status: "Active" },
  { id: 3, name: "Emily Carter", email: "emily@autoreach.com", department: "IT", role: "Manager", status: "Active" },
  { id: 4, name: "Daniel Brown", email: "daniel@autoreach.com", department: "Finance", role: "Executive", status: "Inactive" },
  { id: 5, name: "Olivia Martin", email: "olivia@autoreach.com", department: "Sales", role: "Executive", status: "Active" },
  { id: 6, name: "William Taylor", email: "william@autoreach.com", department: "IT", role: "Administrator", status: "Active" },
  { id: 7, name: "Sophia Anderson", email: "sophia@autoreach.com", department: "Finance", role: "Manager", status: "Inactive" },
  { id: 8, name: "Liam Johnson", email: "liam@autoreach.com", department: "Marketing", role: "Executive", status: "Active" },
];

// Define the departments available in the workspace.
const departments = [
  { name: "Sales", description: "Lead management and customer outreach", icon: "↗", color: "teal" },
  { name: "Marketing", description: "Campaign planning and brand growth", icon: "◎", color: "blue" },
  { name: "IT", description: "Technology and system operations", icon: "⌘", color: "purple" },
  { name: "Finance", description: "Revenue, expenses and budgets", icon: "Rs", color: "gold" },
];

// Define the access permissions for each workspace role.
const rolePermissions = [
  { role: "Administrator", access: "Full system access", permissions: "Manage users, roles, settings and all modules" },
  { role: "Manager", access: "Department access", permissions: "View team records and manage department activities" },
  { role: "Executive", access: "Limited access", permissions: "Use assigned workspace modules and manage own tasks" },
];

// Define an empty form for adding a new user.
const emptyUserForm = {
  name: "",
  email: "",
  department: "Sales",
  role: "Executive",
  status: "Active",
};

// Create the Admin Management component.
function Admin() {
  // Store all workspace user records.
  const [users, setUsers] = useState(initialUsers);

  // Store the search text entered by the administrator.
  const [searchTerm, setSearchTerm] = useState("");

  // Store the selected department filter.
  const [departmentFilter, setDepartmentFilter] = useState("All Departments");

  // Store the selected account status filter.
  const [statusFilter, setStatusFilter] = useState("All Statuses");

  // Control whether the Add/Edit popup is visible.
  const [showUserModal, setShowUserModal] = useState(false);

  // Store the current form information.
  const [userForm, setUserForm] = useState(emptyUserForm);

  // Store the ID of the user currently being edited.
  const [editingUserId, setEditingUserId] = useState(null);

  // Store the user selected for deletion confirmation.
  const [userToDelete, setUserToDelete] = useState(null);

  // Store a message after an administrator action.
  const [adminMessage, setAdminMessage] = useState("");

  // Calculate the total number of workspace users.
  const totalUsers = users.length;

  // Calculate the number of active accounts.
  const activeUsers = users.filter((user) => user.status === "Active").length;

  // Calculate the number of inactive accounts.
  const inactiveUsers = users.filter((user) => user.status === "Inactive").length;

  // Calculate the number of departments.
  const totalDepartments = departments.length;

  // Count how many users belong to a particular department.
  const getDepartmentCount = (departmentName) =>
    users.filter((user) => user.department === departmentName).length;

  // Search and filter the user list.
  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const searchMatch =
        `${user.name} ${user.email} ${user.role} ${user.department}`
          .toLowerCase()
          .includes(searchTerm.toLowerCase());

      const departmentMatch =
        departmentFilter === "All Departments" ||
        user.department === departmentFilter;

      const statusMatch =
        statusFilter === "All Statuses" ||
        user.status === statusFilter;

      return searchMatch && departmentMatch && statusMatch;
    });
  }, [users, searchTerm, departmentFilter, statusFilter]);

  // Open a blank form when the administrator wants to add a user.
  const handleOpenAddModal = () => {
    setUserForm(emptyUserForm);
    setEditingUserId(null);
    setAdminMessage("");
    setShowUserModal(true);
  };

  // Load the selected user's information into the edit form.
  const handleOpenEditModal = (user) => {
    setUserForm({
      name: user.name,
      email: user.email,
      department: user.department,
      role: user.role,
      status: user.status,
    });

    setEditingUserId(user.id);
    setAdminMessage("");
    setShowUserModal(true);
  };

  // Update form state whenever an input value changes.
  const handleFormChange = (event) => {
    const { name, value } = event.target;

    setUserForm((previousForm) => ({
      ...previousForm,
      [name]: value,
    }));
  };

  // Add a new user or save changes to an existing user.
  const handleUserSubmit = (event) => {
    event.preventDefault();

    // Check whether another user already has the entered email.
    const emailAlreadyExists = users.some(
      (user) =>
        user.email.toLowerCase() === userForm.email.trim().toLowerCase() &&
        user.id !== editingUserId
    );

    if (emailAlreadyExists) {
      setAdminMessage("This email address is already registered.");
      return;
    }

    if (editingUserId !== null) {
      // Update the selected user's information.
      setUsers((previousUsers) =>
        previousUsers.map((user) =>
          user.id === editingUserId
            ? {
                ...user,
                ...userForm,
                name: userForm.name.trim(),
                email: userForm.email.trim(),
              }
            : user
        )
      );

      setAdminMessage("User information updated successfully.");
    } else {
      // Create a new user with a unique ID.
      const newUser = {
        id: Date.now(),
        ...userForm,
        name: userForm.name.trim(),
        email: userForm.email.trim(),
      };

      setUsers((previousUsers) => [...previousUsers, newUser]);
      setAdminMessage("New user added successfully.");
    }

    // Close the form after saving the changes.
    setShowUserModal(false);
    setUserForm(emptyUserForm);
    setEditingUserId(null);
  };

  // Change a user's account status between Active and Inactive.
  const handleToggleStatus = (userId) => {
    setUsers((previousUsers) =>
      previousUsers.map((user) =>
        user.id === userId
          ? {
              ...user,
              status: user.status === "Active" ? "Inactive" : "Active",
            }
          : user
      )
    );
  };

  // Delete the selected user from the workspace list.
  const handleDeleteUser = () => {
    if (!userToDelete) return;

    setUsers((previousUsers) =>
      previousUsers.filter((user) => user.id !== userToDelete.id)
    );

    setUserToDelete(null);
  };

  // Display the Admin Management page.
  return (
    <div className="page-content admin-page">
      {/* Show the page title and the frontend demo label. */}
      <div className="page-heading admin-heading">
        <div>
          <p className="eyebrow">AUTOREACH WORKSPACE / MANAGEMENT</p>
          <h1>Admin Management</h1>
          <p className="page-subtitle">
            Manage workspace users, roles, permissions and departments.
          </p>
        </div>

        <span className="admin-demo-label">FRONTEND DEMO</span>
      </div>

      {/* Show a success or information message after an action. */}
      {adminMessage && !showUserModal && (
        <div className="admin-message">
          <span>{adminMessage}</span>
          <button onClick={() => setAdminMessage("")} aria-label="Dismiss message">
            ×
          </button>
        </div>
      )}

      {/* Display the main workspace statistics. */}
      <section className="admin-stats-grid">
        <div className="admin-stat-card">
          <div className="admin-stat-top">
            <span>Total Users</span>
            <span className="admin-stat-icon teal-icon">♙</span>
          </div>
          <strong>{totalUsers}</strong>
          <small>Registered workspace users</small>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-top">
            <span>Active Users</span>
            <span className="admin-stat-icon green-icon">✓</span>
          </div>
          <strong>{activeUsers}</strong>
          <small>Currently active accounts</small>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-top">
            <span>Inactive Users</span>
            <span className="admin-stat-icon orange-icon">◷</span>
          </div>
          <strong>{inactiveUsers}</strong>
          <small>Inactive workspace accounts</small>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-top">
            <span>Departments</span>
            <span className="admin-stat-icon purple-icon">▦</span>
          </div>
          <strong>{totalDepartments}</strong>
          <small>Departments in the workspace</small>
        </div>
      </section>

      {/* Display the departments and their current user counts. */}
      <section className="admin-section">
        <div className="admin-section-heading">
          <div>
            <h2>Department Overview</h2>
            <p>View the teams currently represented in AutoReach.</p>
          </div>
        </div>

        <div className="admin-department-grid">
          {departments.map((department) => (
            <div className="admin-department-card" key={department.name}>
              <div className={`admin-department-icon ${department.color}`}>
                {department.icon}
              </div>

              <div className="admin-department-info">
                <h3>{department.name}</h3>
                <p>{department.description}</p>
                <strong>
                  {getDepartmentCount(department.name)}{" "}
                  {getDepartmentCount(department.name) === 1 ? "User" : "Users"}
                </strong>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Explain the access level of each workspace role. */}
      <section className="admin-section">
        <div className="admin-section-heading">
          <div>
            <h2>Roles &amp; Permissions</h2>
            <p>Overview of workspace access levels.</p>
          </div>
        </div>

        <div className="admin-roles-grid">
          {rolePermissions.map((item) => (
            <div className="admin-role-card" key={item.role}>
              <div className="admin-role-heading">
                <h3>{item.role}</h3>
                <span>{item.access}</span>
              </div>
              <p>{item.permissions}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Display the user management table and its controls. */}
      <section className="admin-section admin-users-section">
        <div className="admin-section-heading">
          <div>
            <h2>User Management</h2>
            <p>Add, edit, search and manage workspace user accounts.</p>
          </div>

          {/* Open the form to add a new user. */}
          <button className="admin-add-button" onClick={handleOpenAddModal}>
            + Add User
          </button>
        </div>

        {/* Provide search and filtering options. */}
        <div className="admin-filter-bar">
          <input
            type="text"
            placeholder="Search by name, email, role or department..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            aria-label="Search workspace users"
          />

          <select
            value={departmentFilter}
            onChange={(event) => setDepartmentFilter(event.target.value)}
            aria-label="Filter by department"
          >
            <option>All Departments</option>
            {departments.map((department) => (
              <option key={department.name} value={department.name}>
                {department.name}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            aria-label="Filter by user status"
          >
            <option>All Statuses</option>
            <option>Active</option>
            <option>Inactive</option>
          </select>
        </div>

        {/* Show all matching users in a responsive table. */}
        <div className="admin-table-wrapper">
          <table className="admin-users-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Department</th>
                <th>Role</th>
                <th>Status</th>
                <th>Account Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id}>
                  <td>
                    <div className="admin-user-cell">
                      <span className="admin-user-avatar">
                        {user.name
                          .split(" ")
                          .map((part) => part[0])
                          .join("")}
                      </span>

                      <span>
                        <strong>{user.name}</strong>
                        <small>{user.email}</small>
                      </span>
                    </div>
                  </td>

                  <td>{user.department}</td>

                  <td>
                    <span className="admin-role-badge">{user.role}</span>
                  </td>

                  <td>
                    <span
                      className={`admin-status-badge ${
                        user.status === "Active" ? "active" : "inactive"
                      }`}
                    >
                      {user.status}
                    </span>
                  </td>

                  <td>
                    <button
                      className="admin-status-button"
                      onClick={() => handleToggleStatus(user.id)}
                    >
                      {user.status === "Active" ? "Deactivate" : "Activate"}
                    </button>
                  </td>

                  <td>
                    <div className="admin-action-buttons">
                      <button
                        className="admin-edit-button"
                        onClick={() => handleOpenEditModal(user)}
                      >
                        Edit
                      </button>

                      <button
                        className="admin-delete-button"
                        onClick={() => setUserToDelete(user)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {/* Display a message if no user matches the filters. */}
              {filteredUsers.length === 0 && (
                <tr>
                  <td colSpan="6" className="admin-empty-state">
                    No users found. Try a different search or filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Show the Add User or Edit User popup when requested. */}
      {showUserModal && (
        <div
          className="admin-modal-overlay"
          onClick={() => setShowUserModal(false)}
        >
          <div
            className="admin-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="admin-modal-heading">
              <div>
                <h2>{editingUserId !== null ? "Edit User" : "Add New User"}</h2>
                <p>
                  {editingUserId !== null
                    ? "Update the selected user's workspace information."
                    : "Enter the details to add a new workspace user."}
                </p>
              </div>

              <button
                className="admin-modal-close"
                onClick={() => setShowUserModal(false)}
                aria-label="Close form"
              >
                ×
              </button>
            </div>

            {/* Collect the user information through a form. */}
            <form className="admin-user-form" onSubmit={handleUserSubmit}>
              <label>
                Full Name
                <input
                  type="text"
                  name="name"
                  placeholder="Enter full name"
                  value={userForm.name}
                  onChange={handleFormChange}
                  required
                />
              </label>

              <label>
                Email Address
                <input
                  type="email"
                  name="email"
                  placeholder="Enter email address"
                  value={userForm.email}
                  onChange={handleFormChange}
                  required
                />
              </label>

              <label>
                Department
                <select
                  name="department"
                  value={userForm.department}
                  onChange={handleFormChange}
                >
                  {departments.map((department) => (
                    <option key={department.name} value={department.name}>
                      {department.name}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Role
                <select
                  name="role"
                  value={userForm.role}
                  onChange={handleFormChange}
                >
                  <option value="Administrator">Administrator</option>
                  <option value="Manager">Manager</option>
                  <option value="Executive">Executive</option>
                </select>
              </label>

              <label>
                Account Status
                <select
                  name="status"
                  value={userForm.status}
                  onChange={handleFormChange}
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </label>

              {/* Show a validation message if the email is already registered. */}
              {adminMessage && (
                <p className="admin-form-error">{adminMessage}</p>
              )}

              <div className="admin-modal-actions">
                <button
                  type="button"
                  className="admin-cancel-button"
                  onClick={() => setShowUserModal(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="admin-save-button">
                  {editingUserId !== null ? "Save Changes" : "Add User"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Ask for confirmation before deleting a user. */}
      {userToDelete && (
        <div
          className="admin-modal-overlay"
          onClick={() => setUserToDelete(null)}
        >
          <div
            className="admin-confirm-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <h2>Delete User?</h2>
            <p>
              Are you sure you want to delete{" "}
              <strong>{userToDelete.name}</strong> from the workspace?
            </p>

            <div className="admin-modal-actions">
              <button
                className="admin-cancel-button"
                onClick={() => setUserToDelete(null)}
              >
                Cancel
              </button>

              <button
                className="admin-confirm-delete-button"
                onClick={handleDeleteUser}
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Export Admin so it can be displayed through App.jsx.
export default Admin;
