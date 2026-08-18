import Department from "./components/Department";

function App() {
  return (
    <div className="page">
      <h1>Department Information</h1>
      <p className="subtitle">Our Academic Departments</p>

      <div className="department-container">
        <Department
          name="Department of Computer Applications"
          hod="Dr. Sandeep Sharma"
          facultyMembers="20"
        />

        <Department
          name="Department of Computer Science and Engineering"
          hod="Dr. Neetu Singh"
          facultyMembers="35"
        />

        <Department
          name="Department of Electronics and Communication Engineering"
          hod="Dr. Akshit"
          facultyMembers="25"
        />
      </div>
    </div>
  );
}

export default App;