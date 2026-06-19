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

function ExportPage({ setPage }) {

  const downloadCSV = () => {
    const attendanceKeys = Object.keys(localStorage).filter(
      (key) => key.startsWith("attendance_")
    );

    const totalDays = attendanceKeys.length;

    let csv =
      "Roll No,Name,Present Days,Total Days,Attendance %,Low Attendance (<75%)\n";

    students.forEach((student) => {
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
          ? "0.00"
          : ((presentDays / totalDays) * 100).toFixed(2);

      const lowAttendance =
        Number(percentage) < 75 ? "YES" : "NO";

      csv += `"${student.id}","${student.name}","${presentDays}","${totalDays}","${percentage}%","${lowAttendance}"\n`;
    });

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "attendance_report.csv";

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  return (
  <div
    style={{
      minHeight: "100vh",
      background: "#eef1fb",
      textAlign: "center",
      padding: "50px"
    }}
  >
    <h1 style={{ color: "#1a1a6e" }}>
      📁 Export Attendance Report
    </h1>

    <p>
      Download attendance summary of all students.
    </p>

    <button
      onClick={downloadCSV}
      style={{
        padding: "12px 25px",
        background: "#28a745",
        color: "white",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer",
        marginRight: "10px"
      }}
    >
      ⬇️ Download CSV
    </button>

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

export default ExportPage;

