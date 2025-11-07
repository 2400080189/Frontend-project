import React, { useState } from "react";
function BookAppointment() {
  const [doctor, setDoctor] = useState("");
  const [patient, setPatient] = useState("");
  const [date, setDate] = useState("");
  const [message, setMessage] = useState("");
  const handleSubmit = (event) => {
    event.preventDefault();
    const appointments = JSON.parse(localStorage.getItem("appointments")) || [];
    const doctorAppointments = appointments.filter(a => a.doctor === doctor);
    if (doctorAppointments.length >= 15) {
      alert(`Sorry, ${doctor} already has 15 appointments booked!`);
      return; 
    }
    const newAppointment = {
      doctor,
      patient,
      date,
    };
    appointments.push(newAppointment);
    localStorage.setItem("appointments", JSON.stringify(appointments));
    setMessage("✅ Appointment booked successfully!");
    setDoctor("");
    setPatient("");
    setDate("");
  };
  return (
    <div className="form-container">
      <h2>Book Appointment</h2>
      <form onSubmit={handleSubmit}>
        <label>Doctor Name:</label>
        <input
          type="text"
          value={doctor}
          onChange={(e) => setDoctor(e.target.value)}
          required
        />

        <label>Patient Name:</label>
        <input
          type="text"
          value={patient}
          onChange={(e) => setPatient(e.target.value)}
          required
        />

        <label>Date:</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />

        <button type="submit">Book</button>
      </form>

      {message && <p className="success">{message}</p>}
    </div>
  );
}
export default BookAppointment;
