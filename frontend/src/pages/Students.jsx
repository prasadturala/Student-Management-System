import React, { useMemo, useState } from 'react';

const EMPTY_FORM = {
  rollNo: '',
  name: '',
  email: '',
  department: 'Computer Science',
  year: '1st Year',
  gpa: '3.5',
  status: 'Active',
};

const DEPARTMENTS = [
  'Computer Science',
  'Electronics',
  'Mechanical',
  'Civil',
  'Mathematics',
];

function Students({ students, onAddStudent, onUpdateStudent, onDeleteStudent }) {
  const [search, setSearch] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [formError, setFormError] = useState('');

  const filteredStudents = useMemo(() => {
    const query = search.trim().toLowerCase();
    return students.filter((student) => {
      const matchesQuery =
        !query ||
        student.name.toLowerCase().includes(query) ||
        student.rollNo.toLowerCase().includes(query) ||
        student.email.toLowerCase().includes(query);
      const matchesDept =
        departmentFilter === 'All' || student.department === departmentFilter;
      const matchesStatus =
        statusFilter === 'All' || student.status === statusFilter;
      return matchesQuery && matchesDept && matchesStatus;
    });
  }, [students, search, departmentFilter, statusFilter]);

  const openAddForm = () => {
    setEditingId(null);
    setFormData(EMPTY_FORM);
    setFormError('');
    setShowForm(true);
  };

  const openEditForm = (student) => {
    setEditingId(student.id);
    setFormData({
      rollNo: student.rollNo,
      name: student.name,
      email: student.email,
      department: student.department,
      year: student.year,
      gpa: String(student.gpa),
      status: student.status,
    });
    setFormError('');
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData(EMPTY_FORM);
    setFormError('');
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedName = formData.name.trim();
    const trimmedRoll = formData.rollNo.trim();
    const trimmedEmail = formData.email.trim();
    const numericGpa = Number(formData.gpa);

    if (!trimmedRoll || !trimmedName || !trimmedEmail) {
      setFormError('Roll No, Name, and Email are required.');
      return;
    }

    if (Number.isNaN(numericGpa) || numericGpa < 0 || numericGpa > 4) {
      setFormError('GPA must be a number between 0.00 and 4.00.');
      return;
    }

    const payload = {
      rollNo: trimmedRoll,
      name: trimmedName,
      email: trimmedEmail,
      department: formData.department,
      year: formData.year,
      gpa: Number(numericGpa.toFixed(2)),
      status: formData.status,
    };

    if (editingId !== null) {
      onUpdateStudent(editingId, payload);
    } else {
      onAddStudent(payload);
    }

    closeForm();
  };

  return (
    <section>
      <div className="page-header">
        <div>
          <h1 className="page-title">Students</h1>
          <p className="page-subtitle">Add, search, update, and manage enrolled students</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={openAddForm}>
          + Add Student
        </button>
      </div>

      {showForm && (
        <div className="card" style={{ marginBottom: '20px' }}>
          <h2 className="section-title">
            {editingId !== null ? 'Edit Student' : 'Add New Student'}
          </h2>
          {formError && <div className="error-banner">{formError}</div>}
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="rollNo">Roll No</label>
                <input
                  id="rollNo"
                  type="text"
                  value={formData.rollNo}
                  onChange={(e) => handleChange('rollNo', e.target.value)}
                  placeholder="e.g. CS-106"
                />
              </div>
              <div className="form-group">
                <label htmlFor="studentName">Full Name</label>
                <input
                  id="studentName"
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  placeholder="e.g. Aarav Sharma"
                />
              </div>
              <div className="form-group">
                <label htmlFor="studentEmail">Email</label>
                <input
                  id="studentEmail"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  placeholder="student@school.edu"
                />
              </div>
              <div className="form-group">
                <label htmlFor="department">Department</label>
                <select
                  id="department"
                  value={formData.department}
                  onChange={(e) => handleChange('department', e.target.value)}
                >
                  {DEPARTMENTS.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="year">Year</label>
                <select
                  id="year"
                  value={formData.year}
                  onChange={(e) => handleChange('year', e.target.value)}
                >
                  <option value="1st Year">1st Year</option>
                  <option value="2nd Year">2nd Year</option>
                  <option value="3rd Year">3rd Year</option>
                  <option value="4th Year">4th Year</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="gpa">GPA (0 - 4)</label>
                <input
                  id="gpa"
                  type="number"
                  step="0.01"
                  min="0"
                  max="4"
                  value={formData.gpa}
                  onChange={(e) => handleChange('gpa', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label htmlFor="status">Status</label>
                <select
                  id="status"
                  value={formData.status}
                  onChange={(e) => handleChange('status', e.target.value)}
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                  <option value="Graduated">Graduated</option>
                </select>
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                {editingId !== null ? 'Save Changes' : 'Create Student'}
              </button>
              <button type="button" className="btn btn-secondary" onClick={closeForm}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="card">
        <div className="toolbar">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, roll no, or email..."
            aria-label="Search students"
          />
          <select
            value={departmentFilter}
            onChange={(e) => setDepartmentFilter(e.target.value)}
            aria-label="Filter by department"
          >
            <option value="All">All Departments</option>
            {DEPARTMENTS.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter by status"
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
            <option value="Graduated">Graduated</option>
          </select>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Roll No</th>
                <th>Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Year</th>
                <th>GPA</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.length === 0 ? (
                <tr>
                  <td colSpan="8" className="empty-state">
                    No matching students found.
                  </td>
                </tr>
              ) : (
                filteredStudents.map((student) => (
                  <tr key={student.id}>
                    <td>{student.rollNo}</td>
                    <td>{student.name}</td>
                    <td>{student.email}</td>
                    <td>{student.department}</td>
                    <td>{student.year}</td>
                    <td>{Number(student.gpa).toFixed(2)}</td>
                    <td>
                      <span className={`badge badge-${student.status.toLowerCase()}`}>
                        {student.status}
                      </span>
                    </td>
                    <td>
                      <div className="actions-cell">
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          onClick={() => openEditForm(student)}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className="btn btn-danger btn-sm"
                          onClick={() => onDeleteStudent(student.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default Students;
