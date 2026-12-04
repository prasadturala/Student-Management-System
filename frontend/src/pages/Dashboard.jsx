import React from 'react';

function Dashboard({ students, onNavigate }) {
  const totalStudents = students.length;
  const activeStudents = students.filter((s) => s.status === 'Active').length;
  const averageGpa = totalStudents
    ? (students.reduce((sum, s) => sum + Number(s.gpa || 0), 0) / totalStudents).toFixed(2)
    : '0.00';

  const departmentCounts = students.reduce((acc, student) => {
    acc[student.department] = (acc[student.department] || 0) + 1;
    return acc;
  }, {});

  const departments = Object.entries(departmentCounts).sort((a, b) => b[1] - a[1]);
  const recentStudents = [...students].slice(-5).reverse();

  return (
    <section>
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">Overview of enrollment, academic performance, and departments</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={() => onNavigate('students')}>
          Manage Students
        </button>
      </div>

      <div className="stats-grid">
        <div className="card stat-card">
          <span className="stat-label">Total Students</span>
          <span className="stat-value">{totalStudents}</span>
        </div>
        <div className="card stat-card">
          <span className="stat-label">Active Students</span>
          <span className="stat-value">{activeStudents}</span>
        </div>
        <div className="card stat-card">
          <span className="stat-label">Average GPA</span>
          <span className="stat-value">{averageGpa}</span>
        </div>
        <div className="card stat-card">
          <span className="stat-label">Departments</span>
          <span className="stat-value">{departments.length}</span>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="card">
          <h2 className="section-title">Students by Department</h2>
          {departments.length === 0 ? (
            <p className="empty-state">No department data available.</p>
          ) : (
            <div className="dept-list">
              {departments.map(([dept, count]) => {
                const percent = totalStudents ? Math.round((count / totalStudents) * 100) : 0;
                return (
                  <div key={dept}>
                    <div className="dept-row-top">
                      <span>{dept}</span>
                      <strong>
                        {count} ({percent}%)
                      </strong>
                    </div>
                    <div className="progress-track">
                      <div className="progress-fill" style={{ width: `${percent}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="card">
          <h2 className="section-title">Recent Student Records</h2>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Roll No</th>
                  <th>Name</th>
                  <th>Department</th>
                  <th>GPA</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentStudents.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="empty-state">
                      No students enrolled yet.
                    </td>
                  </tr>
                ) : (
                  recentStudents.map((student) => (
                    <tr key={student.id}>
                      <td>{student.rollNo}</td>
                      <td>{student.name}</td>
                      <td>{student.department}</td>
                      <td>{Number(student.gpa).toFixed(2)}</td>
                      <td>
                        <span className={`badge badge-${student.status.toLowerCase()}`}>
                          {student.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Dashboard;
