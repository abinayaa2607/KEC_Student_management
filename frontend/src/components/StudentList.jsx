import React, { useState, useEffect } from 'react';
import { studentAPI } from '../services/api';

const StudentList = () => {
  const [students, setStudents] = useState([
  {
    _id: "1",
    name: "Priya",
    age: 18,
    email: "priya@gmail.com",
  },
  {
    _id: "2",
    name: "Kalai",
    age: 19,
    email: "kalai@gmail.com",
  },
  {
    _id: "3",
    name: "Abi",
    age: 20,
    email: "abi@gmail.com",
  },
]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    email: '',
  });

  // Fetch all students
  //useEffect(() => {
    //fetchStudents();
  //}, []);

  const fetchStudents = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await studentAPI.getAllStudents();
      if (response.success) {
        setStudents(response.data);
      } else {
        setError('Failed to fetch students');
      }
    } catch (err) {
      setError(err.message || 'Error fetching students');
    } finally {
      setLoading(false);
    }
  };

  // Handle form input change
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle add/update student
  const handleSubmit = (e) => {
  e.preventDefault();

  if (!formData.name || !formData.age || !formData.email) {
    setError("All fields are required");
    return;
  }

  if (editingId) {
    setStudents((prevStudents) =>
      prevStudents.map((student) =>
        student._id === editingId
          ? { ...student, ...formData }
          : student
      )
    );

    alert("Student updated successfully!");
  } else {
    const newStudent = {
      _id: Date.now().toString(),
      name: formData.name,
      age: formData.age,
      email: formData.email,
    };

    setStudents((prevStudents) => [newStudent, ...prevStudents]);

    alert("Student added successfully!");
  }

  resetForm();
};

  // Handle view student
  const handleView = (id) => {
  const student = students.find((s) => s._id === id);

  if (student) {
    alert(
      `Student Details

Name: ${student.name}
Age: ${student.age}
Email: ${student.email}`
    );
  }
};

  // Handle edit student
  const handleEdit = (student) => {
    setEditingId(student._id);
    setFormData({
      name: student.name,
      age: student.age,
      email: student.email,
    });
    setShowForm(true);
  };

  // Handle delete student
  const handleDelete = (id) => {
  if (window.confirm("Are you sure you want to delete this student?")) {
    setStudents((prevStudents) =>
      prevStudents.filter((student) => student._id !== id)
    );

    alert("Student deleted successfully!");
  }
};

  // Reset form
  const resetForm = () => {
    setFormData({
      name: '',
      age: '',
      email: '',
    });
    setEditingId(null);
  };

  return (
    <div className="container">
      <header className="header">
        <h1>Student Management System</h1>
      </header>

      <div className="main-content">
        {/* Add/Edit Form Section */}
      <div className="form-section">
  <button
    className="toggle-btn"
    onClick={() => {
      setShowForm(true);
      resetForm();
    }}
  >
    + Add New Student
  </button>

          {showForm && (
            <form className="student-form" onSubmit={handleSubmit}>
              <h2>{editingId ? 'Edit Student' : 'Add New Student'}</h2>

              {error && <div className="error-message">{error}</div>}

              <div className="form-group">
                <label htmlFor="name">Name:</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter student name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="age">Age:</label>
                <input
                  type="number"
                  id="age"
                  name="age"
                  value={formData.age}
                  onChange={handleInputChange}
                  placeholder="Enter student age"
                  min="1"
                  max="120"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email:</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Enter student email"
                  required
                />
              </div>

              <div className="form-buttons">
                <button type="submit" className="btn-submit">
                  {editingId ? 'Update Student' : 'Add Student'}
                </button>
                <button
                  type="button"
                  className="btn-cancel"
                  onClick={resetForm}
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Students Table Section */}
        <div className="table-section">
          <h2>Students List</h2>

          {loading ? (
            <div className="loading">Loading students...</div>
          ) : students.length === 0 ? (
            <div className="no-data">No students found. Add one to get started!</div>
          ) : (
            <div className="table-responsive">
              <table className="students-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Age</th>
                    <th>Email</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((student, index) => (
                    <tr key={student._id}>
                      <td>{index + 1}</td>
                      <td>{student.name}</td>
                      <td>{student.age}</td>
                      <td>{student.email}</td>
                      <td className="actions-cell">
                        <button
                          className="btn-view"
                          onClick={() => handleView(student._id)}
                          title="View"
                        >
                          👁️ View
                        </button>
                        <button
                          className="btn-edit"
                          onClick={() => handleEdit(student)}
                          title="Edit"
                        >
                          ✏️ Edit
                        </button>
                        <button
                          className="btn-delete"
                          onClick={() => handleDelete(student._id)}
                          title="Delete"
                        >
                          🗑️ Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudentList;
