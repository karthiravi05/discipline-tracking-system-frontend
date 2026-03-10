import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../api";

function AdminDashboard() {
  const [incidents, setIncidents] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  // Fetch all reports
  const fetchData = async () => {
    try {
      const res = await API.get("/reports");
      setIncidents(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // Update Status
  const handleAction = async (id, action) => {
    try {
      await API.put(`/reports/${id}`, {
        status: action,
      });

      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  // Delete Incident
  const handleDelete = async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this incident?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/reports/${id}`);
      fetchData(); // refresh table
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      <Navbar title="Admin Dashboard" />

      <div className="dashboard-container">
        <div className="card">
          <h3>All Incidents</h3>

          {incidents.length > 0 ? (
            <table className="incident-table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Violation</th>
                  <th>Severity</th>
                  <th>Alert</th>
                  <th>Status</th>
                  <th>Action</th>
                  <th>Delete</th>
                </tr>
              </thead>

              <tbody>
                {incidents.map((item) => (
                  <tr key={item._id}>
                    <td>{item.student}</td>
                    <td>{item.violation}</td>
                    <td>{item.severity}</td>
                    <td>{item.alertLevel}</td>
                    <td>{item.status}</td>

                    {/* Status Update */}
                    <td>
                      <select
                        value={item.status}
                        onChange={(e) =>
                          handleAction(item._id, e.target.value)
                        }
                      >
                        <option>Pending</option>
                        <option>Warning</option>
                        <option>Parent Call</option>
                        <option>Suspension</option>
                        <option>Resolved</option>
                      </select>
                    </td>

                    {/* Delete Button */}
                    <td>
                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(item._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p>No records found</p>
          )}
        </div>
      </div>
    </>
  );
}

export default AdminDashboard;