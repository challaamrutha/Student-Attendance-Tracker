import React from "react";

const students = [
  { id: "22001", name: "Aarav Sharma" },
  { id: "22002", name: "Aditi Verma" },
  { id: "22003", name: "Akash Kumar" },
  { id: "22004", name: "Ananya Reddy" },
  { id: "22005", name: "Arjun Singh" },
  { id: "22006", name: "Bhavya Patel" },
  { id: "22007", name: "Charan Teja" },
  { id: "22008", name: "Deepika Rao" },
  { id: "22009", name: "Divya Sharma" },
  { id: "22010", name: "Gautham Krishna" },
  { id: "22011", name: "Harsha Vardhan" },
  { id: "22012", name: "Ishita Gupta" },
  { id: "22013", name: "Jahnavi Reddy" },
  { id: "22014", name: "Karthik Sai" },
  { id: "22015", name: "Keerthana Devi" },
  { id: "22016", name: "Lavanya Sri" },
  { id: "22017", name: "Manasa Reddy" },
  { id: "22018", name: "Mohit Kumar" },
  { id: "22019", name: "Nandini Sharma" },
  { id: "22020", name: "Nikhil Reddy" }
];

function Alerts({ setPage }) {
  const attendanceKeys = Object.keys(localStorage).filter(
    (key) => key.startsWith("attendance_")
  );

  const totalDays = attendanceKeys.length;

  const lowAttendanceStudents = students
    .map((student) => {
      let presentDays = 0;

      attendanceKeys.forEach((key) => {
        const attendance = JSON.parse(
          localStorage.getItem(key)
        );

        if (attendance[student.id]) {
          presentDays++;
        }
      });

      const percentage =
        totalDays === 0
          ? 0
          : ((presentDays / totalDays) * 100).toFixed(2);

      return {
        ...student,
        presentDays,
        percentage
      };
    })
    .filter(
      (student) =>
        totalDays > 0 && student.percentage < 75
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
      <h1 style={{ color: "#d62828" }}>
        🔔 Low Attendance Alerts
      </h1>

      <h3>
        Total Attendance Days Recorded: {totalDays}
      </h3>

      {totalDays === 0 ? (
        <p>No attendance records available.</p>
      ) : lowAttendanceStudents.length === 0 ? (
        <h2 style={{ color: "green" }}>
          ✅ No students below 75%
        </h2>
      ) : (
        <table
          border="1"
          style={{
            width: "85%",
            margin: "30px auto",
            borderCollapse: "collapse",
            background: "white",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
          }}
        >
          <thead>
            <tr>
              <th>Roll No</th>
              <th>Name</th>
              <th>Present Days</th>
              <th>Total Days</th>
              <th>Attendance %</th>
            </tr>
          </thead>

          <tbody>
            {lowAttendanceStudents.map((student) => (
              <tr key={student.id}>
                <td>{student.id}</td>
                <td>{student.name}</td>
                <td>{student.presentDays}</td>
                <td>{totalDays}</td>
                <td style={{ color: "red", fontWeight: "bold" }}>
                  {student.percentage}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <button
        onClick={() => setPage("home")}
        style={{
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

export default Alerts;