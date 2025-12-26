import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    const res = await axios.get("http://localhost:8080/students");
    setStudents(res.data);
  };

  const addStudent = async () => {
    if (!name || !email) return alert("Please fill all fields");
    await axios.post("http://localhost:8080/students", { name, email });
    setName("");
    setEmail("");
    loadStudents();
  };

  const editStudent = (student) => {
    setName(student.name);
    setEmail(student.email);
    setEditingId(student.id);
  };

  const updateStudent = async () => {
    if (!name || !email) return alert("Please fill all fields");
    await axios.put(`http://localhost:8080/students/${editingId}`, { name, email });
    setName("");
    setEmail("");
    setEditingId(null);
    loadStudents();
  };

  const deleteStudent = async (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      await axios.delete(`http://localhost:8080/students/${id}`);
      loadStudents();
    }
  };

  return (
    <div className="App">
      <div className="container">
        <h1 className="App-title">Student Management</h1>
        <p className="App-subtitle">Create, Read, Update, and Delete Student Records</p>

        <div className="card">
          <div style={{ display: "flex", gap: "10px", marginBottom: "20px", flexWrap: "wrap" }}>
            <input
              className="input-field"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              className="input-field"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            {editingId ? (
              <button className="btn btn-primary" onClick={updateStudent}>Update</button>
            ) : (
              <button className="btn btn-primary" onClick={addStudent}>Add Student</button>
            )}
            {editingId && (
              <button className="btn btn-secondary" onClick={() => {
                setEditingId(null);
                setName("");
                setEmail("");
              }}>Cancel</button>
            )}
          </div>
        </div>

        <div className="card">
          <table className="student-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s) => (
                <tr key={s.id}>
                  <td>{s.id}</td>
                  <td>{s.name}</td>
                  <td>{s.email}</td>
                  <td>
                    <button className="btn btn-edit" onClick={() => editStudent(s)}>Edit</button>
                    <button className="btn btn-delete" onClick={() => deleteStudent(s.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default App;

