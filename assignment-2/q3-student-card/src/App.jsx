import StudentCard from "./components/StudentCard";

function App() {
  return (
    <div className="page">
      <h1>Student Cards</h1>
      <p className="subtitle">Reusable StudentCard Component</p>

      <div className="cards-container">
        <StudentCard
          name="Himanshi Chauhan"
          rollNumber="2405170096"
          course="BCA"
        />

        <StudentCard
          name="Mahima Mishra"
          rollNumber="2405170094"
          course="BCA"
        />

        <StudentCard
          name="Tamanna Mavi"
          rollNumber="2405170092"
          course="BCA"
        />
      </div>
    </div>
  );
}

export default App;