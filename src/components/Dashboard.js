import React from "react";
import BookAppointment from "./BookAppointment";
import DoctorPanel from "./DoctorPanel";
import PharmacistPanel from "./PharmacistPanel";
import AdminPanel from "./AdminPanel";

export default function Dashboard({ user, onLogout }) {
  return (
    <div className="dashboard">
      <h2>Welcome, {user.name}</h2>
      <h3>Role: {user.role}</h3>

      {user.role === "patient" && <BookAppointment user={user} />}
      {user.role === "doctor" && <DoctorPanel user={user} />}
      {user.role === "pharmacist" && <PharmacistPanel />}
      {user.role === "admin" && <AdminPanel />}

      <button className="logout" onClick={onLogout}>Logout</button>
    </div>
  );
}
