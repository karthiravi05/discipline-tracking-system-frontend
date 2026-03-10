import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

import API from "../api";

function StudentDashboard() {
  

  const [studentId, setStudentId] = useState("");
  const [incidents, setIncidents] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await API.get("/reports");
      setIncidents(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const studentRecords = incidents.filter(
    (item) => item.student === studentId
  );

  return (
    <>
      <Navbar title="Student Dashboard" />

      

      <div className="dashboard-container">
        <div className="card">
          <h3>Check Your Records</h3>

          <input
            type="text"
            placeholder="Enter Student ID"
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
          />

          {studentRecords.length > 0 && (
            <table className="incident-table">
              <thead>
                <tr>
                  <th>Violation</th>
                  <th>Severity</th>
                  <th>Alert</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {studentRecords.map((item) => (
                  <tr key={item._id}>
                    <td>{item.violation}</td>
                    <td>{item.severity}</td>
                    <td>{item.alertLevel}</td>
                    <td>{item.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </>
  );
}

export default StudentDashboard;
