import React, { useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Login from './pages/Login.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Students from './pages/Students.jsx';

const INITIAL_STUDENTS = [
  {
    id: 1,
    rollNo: 'CS-101',
    name: 'Ananya Rao',
    email: 'ananya.rao@school.edu',
    department: 'Computer Science',
    year: '3rd Year',
    gpa: 3.85,
    status: 'Active',
  },
  {
    id: 2,
    rollNo: 'EC-102',
    name: 'Rohan Verma',
    email: 'rohan.verma@school.edu',
    department: 'Electronics',
    year: '2nd Year',
    gpa: 3.42,
    status: 'Active',
  },
  {
    id: 3,
    rollNo: 'ME-103',
    name: 'Meera Nair',
    email: 'meera.nair@school.edu',
    department: 'Mechanical',
    year: '4th Year',
    gpa: 3.74,
    status: 'Graduated',
  },
  {
    id: 4,
    rollNo: 'CS-104',
    name: 'Kabir Patel',
    email: 'kabir.patel@school.edu',
    department: 'Computer Science',
    year: '1st Year',
    gpa: 3.6,
    status: 'Active',
  },
  {
    id: 5,
    rollNo: 'MA-105',
    name: 'Sneha Kulkarni',
    email: 'sneha.kulkarni@school.edu',
    department: 'Mathematics',
    year: '2nd Year',
    gpa: 3.15,
    status: 'Inactive',
  },
];

function App() {
  const [user, setUser] = useState(null);
  const [activePage, setActivePage] = useState('dashboard');
  const [students, setStudents] = useState(INITIAL_STUDENTS);

  const handleLogin = (loggedInUser) => {
    setUser(loggedInUser);
    setActivePage('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setActivePage('dashboard');
  };

  const handleAddStudent = (newStudent) => {
    setStudents((prev) => [
      ...prev,
      {
        ...newStudent,
        id: prev.length > 0 ? Math.max(...prev.map((s) => s.id)) + 1 : 1,
      },
    ]);
  };

  const handleUpdateStudent = (id, updatedFields) => {
    setStudents((prev) =>
      prev.map((student) =>
        student.id === id ? { ...student, ...updatedFields } : student
      )
    );
  };

  const handleDeleteStudent = (id) => {
    setStudents((prev) => prev.filter((student) => student.id !== id));
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="app-shell">
      <Navbar
        activePage={activePage}
        onNavigate={setActivePage}
        user={user}
        onLogout={handleLogout}
      />
      <main className="main-content">
        {activePage === 'dashboard' ? (
          <Dashboard students={students} onNavigate={setActivePage} />
        ) : (
          <Students
            students={students}
            onAddStudent={handleAddStudent}
            onUpdateStudent={handleUpdateStudent}
            onDeleteStudent={handleDeleteStudent}
          />
        )}
      </main>
    </div>
  );
}

export default App;
