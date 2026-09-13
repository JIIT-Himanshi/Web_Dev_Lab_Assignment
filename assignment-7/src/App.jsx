import { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [rollNumber, setRollNumber] = useState("");
  const [course, setCourse] = useState("");

  const [students, setStudents] = useState([]);

  const [editId, setEditId] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (name === "" || rollNumber === "" || course === "") {
      alert("Please fill all fields.");
      return;
    }

    if (editId !== null) {
      const updatedStudents = students.map((student) =>
        student.id === editId
          ? {
              ...student,
              name: name,
              rollNumber: rollNumber,
              course: course,
            }
          : student
      );

      setStudents(updatedStudents);
      setEditId(null);
    } else {
      const newStudent = {
        id: Date.now(),
        name: name,
        rollNumber: rollNumber,
        course: course,
      };

      setStudents([...students, newStudent]);
    }

    setName("");
    setRollNumber("");
    setCourse("");
  };

  const deleteStudent = (id) => {
    const updatedStudents = students.filter(
      (student) => student.id !== id
    );

    setStudents(updatedStudents);
  };

  const editStudent = (student) => {
    setName(student.name);
    setRollNumber(student.rollNumber);
    setCourse(student.course);
    setEditId(student.id);
  };

  return (
    <div className="page">
      <div className="container">
        <h1>Student Management System</h1>

        <form onSubmit={handleSubmit}>
          <label>Student Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter student name"
          />

          <label>Roll Number</label>
          <input
            type="text"
            value={rollNumber}
            onChange={(e) => setRollNumber(e.target.value)}
            placeholder="Enter roll number"
          />

          <label>Course</label>
          <input
            type="text"
            value={course}
            onChange={(e) => setCourse(e.target.value)}
            placeholder="Enter course"
          />

          <button type="submit" className="add-btn">
            {editId !== null ? "Update Student" : "Add Student"}
          </button>
        </form>

        <div className="total">
          Total Students: {students.length}
        </div>

        <table>
          <thead>
            <tr>
              <th>S.No.</th>
              <th>Name</th>
              <th>Roll Number</th>
              <th>Course</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student, index) => (
              <tr key={student.id}>
                <td>{index + 1}</td>
                <td>{student.name}</td>
                <td>{student.rollNumber}</td>
                <td>{student.course}</td>

                <td>
                  <button
                    className="edit-btn"
                    onClick={() => editStudent(student)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => deleteStudent(student.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {students.length === 0 && (
          <p className="empty-message">
            No student records added yet.
          </p>
        )}
      </div>
    </div>
  );
}

export default App;