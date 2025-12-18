import { useEffect, useState } from "react";
import axios from "axios";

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
    <div style={{ padding: 20 }}>
      <h2>Student CRUD</h2>

      <div style={{ marginBottom: 20 }}>
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ marginRight: 10 }}
        />
        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ marginRight: 10 }}
        />
        {editingId ? (
          <button onClick={updateStudent}>Update</button>
        ) : (
          <button onClick={addStudent}>Add</button>
        )}
      </div>

      <table border="1" cellPadding="10" style={{ borderCollapse: "collapse", width: "100%" }}>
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
                <button onClick={() => editStudent(s)} style={{ marginRight: 5 }}>Edit</button>
                <button onClick={() => deleteStudent(s.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;

