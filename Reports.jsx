import React from "react";

function Reports({ setPage }) {
  const totalStudents = 20;

  const attendanceRecords = [];

  Object.keys(localStorage).forEach((key) => {
    if (key.startsWith("attendance_")) {
      const attendance = JSON.parse(
        localStorage.getItem(key)
      );

      const presentCount = Object.values(attendance)
        .filter(Boolean)
        .length;

      const percentage = (
        (presentCount / totalStudents) *
        100
      ).toFixed(2);

      attendanceRecords.push({
        date: key.replace("attendance_", ""),
        presentCount,
        percentage
      });
    }
  });

  attendanceRecords.sort((a, b) =>
    b.date.localeCompare(a.date)
  );

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#eef1fb",
        padding: "40px",
        textAlign: "center"
      }}
    >
      <h1 style={{ color: "#1a1a6e" }}>
        📊 Attendance Reports
      </h1>

      <h3>Total Students: {totalStudents}</h3>

      {attendanceRecords.length === 0 ? (
        <p>No attendance records available.</p>
      ) : (
        <table
          style={{
            width: "80%",
            margin: "30px auto",
            borderCollapse: "collapse",
            background: "white",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
          }}
          border="1"
        >
          <thead>
            <tr>
              <th>Date</th>
              <th>Students Present</th>
              <th>Total Students</th>
              <th>Attendance %</th>
            </tr>
          </thead>

          <tbody>
            {attendanceRecords.map((record, index) => (
              <tr key={index}>
                <td>{record.date}</td>
                <td>{record.presentCount}</td>
                <td>{totalStudents}</td>
                <td>{record.percentage}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <button
        onClick={() => setPage("home")}
        style={{
          marginTop: "20px",
          padding: "12px 25px",
          background: "#1a1a6e",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer"
        }}
      >
        🏠 Back to Home
      </button>
    </div>
  );
}

export default Reports;