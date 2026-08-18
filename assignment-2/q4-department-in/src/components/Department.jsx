function Department({ name, hod, facultyMembers }) {
  return (
    <div className="department-card">
      <div className="department-icon">🏛️</div>

      <h2>{name}</h2>

      <div className="department-details">
        <div>
          <span>HOD Name</span>
          <strong>{hod}</strong>
        </div>

        <div>
          <span>Faculty Members</span>
          <strong>{facultyMembers}</strong>
        </div>
      </div>
    </div>
  );
}

export default Department;