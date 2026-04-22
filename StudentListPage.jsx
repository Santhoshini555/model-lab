import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:5000/students";

function StudentListPage() {
  const [students, setStudents] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ name: "", email: "", course: "" });

  // Load student list when page opens
  const fetchStudents = async () => {
    try {
      const response = await axios.get(API_URL);
      setStudents(response.data);
    } catch (error) {
      console.log("Error fetching students");
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchStudents();
    } catch (error) {
      console.log("Error deleting student");
    }
  };

  const startEdit = (student) => {
    setEditingId(student._id);
    setEditForm({
      name: student.name,
      email: student.email,
      course: student.course,
    });
  };

  const handleEditChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (id) => {
    try {
      await axios.put(`${API_URL}/${id}`, editForm);
      setEditingId(null);
      fetchStudents();
    } catch (error) {
      console.log("Error updating student");
    }
  };

  return (
    <div className="card">
      <h3>Student List Page</h3>
      {students.length === 0 ? (
        <p>No students found.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Course</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student._id}>
                <td>
                  {editingId === student._id ? (
                    <input
                      type="text"
                      name="name"
                      value={editForm.name}
                      onChange={handleEditChange}
                    />
                  ) : (
                    student.name
                  )}
                </td>
                <td>
                  {editingId === student._id ? (
                    <input
                      type="email"
                      name="email"
                      value={editForm.email}
                      onChange={handleEditChange}
                    />
                  ) : (
                    student.email
                  )}
                </td>
                <td>
                  {editingId === student._id ? (
                    <input
                      type="text"
                      name="course"
                      value={editForm.course}
                      onChange={handleEditChange}
                    />
                  ) : (
                    student.course
                  )}
                </td>
                <td>
                  {editingId === student._id ? (
                    <button onClick={() => handleUpdate(student._id)}>Save</button>
                  ) : (
                    <button onClick={() => startEdit(student)}>Edit</button>
                  )}
                  <button onClick={() => handleDelete(student._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default StudentListPage;
