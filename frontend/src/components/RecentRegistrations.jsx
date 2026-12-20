
import { useEffect, useState } from "react";
import API from "../services/api";

function RecentRegistrations() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    API.get("/students")
      .then((response) => {
        const sortedStudents = [...response.data].sort(
          (a, b) =>
            new Date(b.created_at) - new Date(a.created_at)
        );

        setStudents(sortedStudents.slice(0, 5));
      })
      .catch((error) => {
        console.error("Error loading recent registrations:", error);
      });
  }, []);

  return (
    <div className="recent-registrations">
      <h2>Recent Registrations</h2>

      <div className="recent-table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Course</th>
              <th>Registration Date</th>
            </tr>
          </thead>

          <tbody>
            {students.length > 0 ? (
              students.map((student) => (
                <tr key={student.id}>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td>{student.course}</td>
                  <td>
                    {student.created_at
                      ? new Date(student.created_at).toLocaleDateString("en-IN")
                      : "N/A"}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4">No registrations found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default RecentRegistrations;
