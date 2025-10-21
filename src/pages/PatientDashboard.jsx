import React, {useEffect, useState} from 'react';
import {fetchPatients} from "../api/PatientService";
import PatientTable from "../components/PatientTable.jsx";

const PatientDashboard = () => {
    const[patients, setPatients] = useState([]);
    const[loading, setLoading] = useState(true);

    useEffect(() => {
    fetchPatients()
      .then((data) => {
        setPatients(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch patients:", err);
        setLoading(false);
      });
  }, []);

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Patient Dashboard</h1>
      {loading ? (
        <p>Loading patients...</p>
      ):(
        <PatientTable patients={patients} setPatients={setPatients} />
      )}
    </div>
  );
};

export default PatientDashboard;