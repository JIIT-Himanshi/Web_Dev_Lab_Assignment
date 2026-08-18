function StudentCard({ name, rollNumber, course }) {
  return (
    <div className="student-card">
      <div className="avatar">👤</div>

      <h2>{name}</h2>

      <div className="details">
        <p>
          <span>Roll Number</span>
          <strong>{rollNumber}</strong>
        </p>

        <p>
          <span>Course</span>
          <strong>{course}</strong>
        </p>
      </div>
    </div>
  );
}

export default StudentCard;