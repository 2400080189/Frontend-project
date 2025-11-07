import React, { useState, useEffect } from "react";

function AdminPanel() {
  const [appointments, setAppointments] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  // Load appointments from localStorage
  useEffect(() => {
    const storedAppointments = JSON.parse(localStorage.getItem("appointments")) || [];
    setAppointments(storedAppointments);
  }, []);

  // Filter appointments based on search term
  const filteredAppointments = appointments.filter((a) => {
    return (
      a.doctor.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.patient.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.date.includes(searchTerm)
    );
  });

  return (
    <div className="admin-panel">
      <h2>Admin Panel - Appointments Overview</h2>

      {/* 🔍 Search Bar */}
      <input
        type="text"
        placeholder="Search by doctor, patient, or date..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-bar"
      />

      {/* Display Table */}
      <table className="appointment-table">
        <thead>
          <tr>
            <th>Doctor</th>
            <th>Patient</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {filteredAppointments.length > 0 ? (
            filteredAppointments.map((a, index) => (
              <tr key={index}>
                <td>{a.doctor}</td>
                <td>{a.patient}</td>
                <td>{a.date}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="3" style={{ textAlign: "center", color: "gray" }}>
                No results found
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Count Display */}
      <p style={{ marginTop: "10px" }}>
        Total Appointments: {filteredAppointments.length}
      </p>
    </div>
  );
}

export default AdminPanel;
