import React, { useEffect, useState } from "react";

export default function PharmacistPanel() {
  const [prescriptions, setPrescriptions] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("prescriptions")) || [];
    setPrescriptions(data);
  }, []);

  return (
    <div>
      <h3>View Prescriptions</h3>
      {prescriptions.length === 0 ? <p>No prescriptions available.</p> : (
        <ul>
          {prescriptions.map((p, i) => (
            <li key={i}>
              <strong>{p.patient}</strong> - {p.details} (by Dr. {p.doctor})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
