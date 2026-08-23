import { useState } from "react";

function App() {
  const [formData, setFormData] = useState({
    studentName: "",
    rollNumber: "",
    email: "",
    phone: "",
    gender: "",
    course: "",
    address: "",
  });

  const [submittedData, setSubmittedData] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    setErrorMessage("");
    setSuccessMessage("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.studentName ||
      !formData.rollNumber ||
      !formData.email ||
      !formData.phone ||
      !formData.gender ||
      !formData.course ||
      !formData.address
    ) {
      setErrorMessage("Please fill in all required fields.");
      setSuccessMessage("");
      return;
    }

    if (!/^\d{10}$/.test(formData.phone)) {
      setErrorMessage("Please enter a valid 10-digit phone number.");
      setSuccessMessage("");
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      setErrorMessage("Please enter a valid email address.");
      setSuccessMessage("");
      return;
    }

    setSubmittedData(formData);
    setSuccessMessage("Student registration submitted successfully!");
    setErrorMessage("");
  };

  return (
    <div className="page">
      <div className="registration-container">

        <div className="heading">
          <div className="icon">🎓</div>
          <h1>Student Registration Form</h1>
          <p>Enter your details to complete the registration.</p>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label htmlFor="studentName">Student Name</label>
            <input
              type="text"
              id="studentName"
              name="studentName"
              placeholder="Enter your name"
              value={formData.studentName}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="rollNumber">Roll Number</label>
            <input
              type="text"
              id="rollNumber"
              name="rollNumber"
              placeholder="Enter your roll number"
              value={formData.rollNumber}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone Number</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              placeholder="Enter 10-digit phone number"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Gender</label>

            <div className="radio-group">
              <label>
                <input
                  type="radio"
                  name="gender"
                  value="Male"
                  checked={formData.gender === "Male"}
                  onChange={handleChange}
                />
                Male
              </label>

              <label>
                <input
                  type="radio"
                  name="gender"
                  value="Female"
                  checked={formData.gender === "Female"}
                  onChange={handleChange}
                />
                Female
              </label>

              <label>
                <input
                  type="radio"
                  name="gender"
                  value="Other"
                  checked={formData.gender === "Other"}
                  onChange={handleChange}
                />
                Other
              </label>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="course">Course</label>

            <select
              id="course"
              name="course"
              value={formData.course}
              onChange={handleChange}
            >
              <option value="">Select Course</option>
              <option value="BCA">BCA</option>
              <option value="B.Tech">B.Tech</option>
              <option value="MCA">MCA</option>
              <option value="MBA">MBA</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="address">Address</label>

            <textarea
              id="address"
              name="address"
              rows="4"
              placeholder="Enter your address"
              value={formData.address}
              onChange={handleChange}
            ></textarea>
          </div>

          {errorMessage && (
            <p className="message error">{errorMessage}</p>
          )}

          {successMessage && (
            <p className="message success">{successMessage}</p>
          )}

          <button type="submit" className="submit-btn">
            Submit Registration
          </button>
        </form>

        {submittedData && (
          <div className="submitted-section">
            <h2>Submitted Student Information</h2>

            <div className="details-grid">
              <div>
                <span>Student Name</span>
                <strong>{submittedData.studentName}</strong>
              </div>

              <div>
                <span>Roll Number</span>
                <strong>{submittedData.rollNumber}</strong>
              </div>

              <div>
                <span>Email</span>
                <strong>{submittedData.email}</strong>
              </div>

              <div>
                <span>Phone Number</span>
                <strong>{submittedData.phone}</strong>
              </div>

              <div>
                <span>Gender</span>
                <strong>{submittedData.gender}</strong>
              </div>

              <div>
                <span>Course</span>
                <strong>{submittedData.course}</strong>
              </div>

              <div className="address-box">
                <span>Address</span>
                <strong>{submittedData.address}</strong>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default App;