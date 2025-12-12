import React, { useEffect, useState, useRef } from "react";
import image1 from "../images/search_FILL0_wght300_GRAD0_opsz24@2x.png";
import { Chart } from "chart.js/auto";

export default function BloodPressureChart() {
  const [patient, setPatient] = useState(null);
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  const username = "coalition";
  const password = "skills-test";
  const auth = btoa(`${username}:${password}`);

  useEffect(() => {
    fetch("https://fedskillstest.coalitiontechnologies.workers.dev/", {
      headers: {
        Authorization: `Basic ${auth}`,
      },
    })
      .then((response) => {
        if (!response.ok) throw new Error("Network response was not ok");
        return response.json();
      })
      .then((data) => {
        const jessica = data.find(
          (p) => p.name && p.name.toLowerCase().includes("jessica taylor")
        );
        setPatient(jessica || null);
      })
      .catch((error) => console.warn("Fetch error:", error));
  }, [auth]);

  // Draw chart once patient data is loaded
  useEffect(() => {
    if (patient && patient.diagnosis_history && chartRef.current) {
      const history = patient.diagnosis_history;

      const labels = history.map((h) => `${h.month} ${h.year}`);
      const systolic = history.map((h) => h.blood_pressure.systolic.value);
      const diastolic = history.map((h) => h.blood_pressure.diastolic.value);
         const respiratory = history.map((h) => h.respiratory_rate.value);
      const temperature = history.map((h) => h.temperature.value);
      const heartRate = history.map((h) => h.heart_rate.value);

      // Destroy existing chart if re-rendered
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }

      chartInstance.current = new Chart(chartRef.current, {
        type: "line",
        data: {
          labels,
          datasets: [
            {
              label: "Systolic",
              data: systolic,
              borderColor: "#f87171",
              backgroundColor: "rgba(248,113,113,0.3)",
              tension: 0.4,
              fill: true,
              pointRadius: 4,
            },
            {
              label: "Diastolic",
              data: diastolic,
              borderColor: "#60a5fa",
              backgroundColor: "rgba(96,165,250,0.3)",
              tension: 0.4,
              fill: true,
              pointRadius: 4,
            },
               {
              label: "Respiratory Rate (bpm)",
              data: respiratory,
              borderColor: "#34d399",
              tension: 0.4,
            },
            {
              label: "Temperature (°F)",
              data: temperature,
              borderColor: "#facc15",
              tension: 0.4,
            },
            {
              label: "Heart Rate (bpm)",
              data: heartRate,
              borderColor: "#a78bfa",
              tension: 0.4,
            },
          ],
        },
        options: {
          responsive: true,
          plugins: {
            legend: {
              position: "top",
            },
          },
          scales: {
            y: {
              beginAtZero: false,
              title: {
                display: true,
                text: "mmHg",
              },
            },
          },
        },
      });
    }
  }, [patient]);

  return (
    <div className="patient-search" style={{ textAlign: "center", marginTop: "30px", display: "flex" }}>
     

      {patient ? (
        <div className="patient-card1">
          <div className="heading">
               <h1 style={{marginLeft:"-8%"}} >Patient</h1>
           <label  style={{marginLeft: "5%", marginTop: "2%"}}><input style={{borderRadius: "10px", border: "none"}} for="top" type="text" /><img style={{marginTop: "-28%", marginLeft: "80%"}} id="top" src={image1} alt="Search Icon" width="30" /> </label> 
            </div>
          
      
          <img
            src={patient.profile_picture}
            alt={patient.name}
            className="patient-photo1"
            // width="120"
            height="26px"
           
            style={{ borderRadius: "50%", marginTop: "20px" }}
          />
          <h2>{patient.name}</h2>
          <p className="pra">
            <strong></strong> {patient.gender}
             <strong style={{marginLeft: "5%"}}></strong> {patient.age}
          </p>
         

           
        </div>
       
      ) : (
      
        <p>Loading data...</p>
        
      )}
       <div className="chart-container" style={{ maxWidth: "600px", margin: "40px auto" }}>
            <h3>Blood Pressure Over Time</h3>
            <canvas style={{height: "100vh"}} ref={chartRef} height="100"></canvas>
          </div>
            {patient ? (
           <div className="patient-card">
          <img
            src={patient.profile_picture}
            alt={patient.name}
            className="patient-photo"
            width="120"
            height="120"
            style={{ borderRadius: "50%", marginTop: "20px" }}
          />
          <h2>{patient.name}</h2>
          <p>
            <strong>Date OF Birth:</strong> {patient.date_of_birth}
          </p>
          <p>
            <strong>Gender:</strong> {patient.gender}
          </p>
           <p>
            <strong>Contact info:</strong> {patient.phone_number}
          </p>
            <p><strong>Emergency Contact:</strong> {patient.emergency_contact}</p>
             <p><strong>Insurance:</strong> {patient.insurance_type}</p>
       </div>
       ) : (
      
        <p>Loading data...</p>
        
      )}
      
    </div>
  );
}
