
function StudentProfile({ student, onClose }) {
  if (!student) return null;

  return (
    <div className="profile-overlay">
      <div className="profile-card">
        <button className="profile-close" onClick={onClose}>
          ×
        </button>

        <h2>Student Profile</h2>

        <div className="profile-details">
          <p><strong>Student ID:</strong> {student.id}</p>
          <p><strong>Name:</strong> {student.name}</p>
          <p><strong>Email:</strong> {student.email}</p>
          <p><strong>Phone:</strong> {student.phone}</p>
          <p><strong>Course:</strong> {student.course}</p>
          <p>
            <strong>Registration Date:</strong>{" "}
            {student.created_at
              ? new Date(student.created_at).toLocaleDateString("en-IN")
              : "N/A"}
          </p>
        </div>
      </div>
    </div>
  );
}

export default StudentProfile;
