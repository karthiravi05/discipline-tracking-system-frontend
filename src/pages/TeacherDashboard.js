import { useState } from "react";
import Navbar from "../components/Navbar";

import API from "../api";

function TeacherDashboard() {
  

  const [studentId, setStudentId] = useState("");
  const [violationType, setViolationType] = useState("");
  const [severity, setSeverity] = useState("Low");

  const handleSubmit = async () => {
    if (!studentId || !violationType) {
      alert("Please fill all fields");
      return;
    }

    try {
      await API.post("/reports", {
        student: studentId,
        violation: violationType,
        severity,
        status: "Pending",
        alertLevel: "Low",
      });

      alert("Incident Saved ✅");

      setStudentId("");
      setViolationType("");
      setSeverity("Low");
    } catch (err) {
      console.error(err);
      alert("Error saving incident");
    }
  };

  return (
    <>
      <Navbar title="Teacher Dashboard" />

    
      <div className="dashboard-container">
        <div className="card">
          <h3>Record New Incident</h3>

          <input
            type="text"
            placeholder="Student ID"
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
          />

          <input
            type="text"
            placeholder="Violation Type"
            value={violationType}
            onChange={(e) => setViolationType(e.target.value)}
          />

          <select
            value={severity}
            onChange={(e) => setSeverity(e.target.value)}
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>

          <button onClick={handleSubmit}>Submit</button>
        </div>
      </div>
    </>
  );
}

export default TeacherDashboard;
