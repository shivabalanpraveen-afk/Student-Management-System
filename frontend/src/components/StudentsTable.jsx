
import { useState, useEffect } from "react";
import { Search, Plus, Trash2, Pencil } from "lucide-react";
import API from "../services/api";
import StudentProfile from "./StudentProfile";
function StudentsTable() {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedStudent, setSelectedStudent] = useState(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    course: ""
  });

  // Fetch students from MySQL
  const fetchStudents = async () => {
    try {
      setLoading(true);
      const response = await API.get("/students");
      setStudents(response.data);
    } catch (error) {
      console.error("Fetch error:", error);
      alert("Unable to load students. Check your backend server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Add or update student
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const studentData = {
        name: form.name,
        email: form.email,
        phone: form.phone,
        course: form.course
      };

      if (editId !== null) {
        await API.put(`/students/${editId}`, studentData);
        alert("Student updated successfully!");
      } else {
        await API.post("/students", studentData);
        alert("Student added successfully!");
      }

      await fetchStudents();

      setForm({
        name: "",
        email: "",
        phone: "",
        course: ""
      });

      setEditId(null);
      setShowForm(false);

    } catch (error) {
      console.error("Save error:", error);
      alert(error.response?.data?.error || "Unable to save student.");
    }
  };

  // Edit student
  const editStudent = (student) => {
    setForm({
      name: student.name || "",
      email: student.email || "",
      phone: student.phone || "",
      course: student.course || ""
    });

    setEditId(student.id);
    setShowForm(true);
  };

  // Delete student
  const deleteStudent = async (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      try {
        await API.delete(`/students/${id}`);
        await fetchStudents();
        alert("Student deleted successfully!");
      } catch (error) {
        console.error("Delete error:", error);
        alert(error.response?.data?.message || "Unable to delete student.");
      }
    }
  };

  // Search and department filter
  const filteredStudents = students.filter((student) => {
    const searchText =
      `${student.id} ${student.name || ""} ${student.email || ""} ${student.phone || ""} ${student.course || ""}`
        .toLowerCase();

    const matchesSearch = searchText.includes(search.toLowerCase());

    const matchesDepartment =
      department === "All" || student.course === department;

    return matchesSearch && matchesDepartment;
  });

  return (
    <div className="students-section">

      <div className="table-header">
        <div>
          <h2>Student Details</h2>
          <p>Manage and monitor student information</p>
        </div>

        <button
          className="add-btn"
          onClick={() => {
            setForm({
              name: "",
              email: "",
              phone: "",
              course: ""
            });
            setEditId(null);
            setShowForm(!showForm);
          }}
        >
          <Plus size={18} /> Add Student
        </button>
      </div>

      {showForm && (
        <form className="student-form" onSubmit={handleSubmit}>
          <h3>{editId !== null ? "Edit Student" : "Register New Student"}</h3>

          <input
            type="text"
            placeholder="Student Name"
            required
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />

          <input
            type="email"
            placeholder="Email Address"
            required
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />

          <input
            type="tel"
            placeholder="Phone Number"
            value={form.phone}
            onChange={(e) =>
              setForm({ ...form, phone: e.target.value })
            }
          />

          <select
            required
            value={form.course}
            onChange={(e) =>
              setForm({ ...form, course: e.target.value })
            }
          >
            <option value="">Select Course</option>
            <option value="MCA">MCA</option>
            <option value="BCA">BCA</option>
            <option value="BBA">BBA</option>
            <option value="MBA">MBA</option>
          </select>

          <button type="submit" className="add-btn">
            {editId !== null ? "Update Student" : "Register Student"}
          </button>

          <button
            type="button"
            className="delete-btn"
            onClick={() => {
              setShowForm(false);
              setEditId(null);
              setForm({
                name: "",
                email: "",
                phone: "",
                course: ""
              });
            }}
          >
            Cancel
          </button>
        </form>
      )}

      <div className="table-search">
        <Search size={18} />
        <input
          placeholder="Search by name, email, phone or ID..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="department-filter">
        <select
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
        >
          <option value="All">All Courses</option>
          <option value="MCA">MCA</option>
          <option value="BCA">BCA</option>
          <option value="BBA">BBA</option>
          <option value="MBA">MBA</option>
        </select>
      </div>

      <div className="table-responsive">
        {loading ? (
          <p className="no-results">Loading students...</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Student ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Course</th>
                <th>Registration Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredStudents.map((student) => (
                <tr key={student.id}>
                  <td>{student.id}</td>
                  <td>
  <button
    className="student-name-btn"
    onClick={() => setSelectedStudent(student)}
  >
    {student.name}
  </button>
</td>
                  <td>{student.email}</td>
                  <td>{student.phone || "-"}</td>
                  <td>{student.course}</td>

                  <td>
                    {student.created_at
                      ? new Date(student.created_at).toLocaleDateString("en-IN")
                      : "-"}
                  </td>

                  <td>
                    <span className="status active">Active</span>
                  </td>

                  <td>
                    <button
                      className="edit-btn"
                      onClick={() => editStudent(student)}
                      title="Edit student"
                    >
                      <Pencil size={17} />
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => deleteStudent(student.id)}
                      title="Delete student"
                    >
                      <Trash2 size={17} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {!loading && filteredStudents.length === 0 && (
          <p className="no-results">No students found.</p>
        )}
      </div>

      {!loading && (
        <p className="students-count">
          Showing {filteredStudents.length} of {students.length} students
        </p>
      )}
<StudentProfile
  student={selectedStudent}
  onClose={() => setSelectedStudent(null)}
/>
    </div>
  );
}

export default StudentsTable;
