import React, { useState } from "react";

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

function Attendance({ setPage }) {
  const todayISO = new Date()
    .toISOString()
    .split("T")[0];

  const [selectedDate, setSelectedDate] =
    useState(todayISO);

  const [attendance, setAttendance] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleCheckbox = (id) => {
    setAttendance({
      ...attendance,
      [id]: !attendance[id]
    });
  };

  const handleSubmit = () => {
    const existingAttendance =
      localStorage.getItem(
        "attendance_" + selectedDate
      );

    if (existingAttendance) {
      alert(
        "Attendance for this date already exists."
      );
      return;
    }

    localStorage.setItem(
      "attendance_" + selectedDate,
      JSON.stringify(attendance)
    );

    setSubmitted(true);

    alert(
      "Attendance submitted successfully!"
    );
  };

  return (
    <div
      style={{
        padding: "30px",
        background: "#eef1fb",
        minHeight: "100vh"
      }}
    >
      <h1 style={{ textAlign: "center" }}>
        📋 Mark Attendance
      </h1>

      <div
        style={{
          textAlign: "center",
          marginBottom: "25px"
        }}
      >
        <label
          style={{
            fontWeight: "bold",
            marginRight: "10px"
          }}
        >
          Attendance Date:
        </label>

        <input
          type="date"
          value={selectedDate}
          min={todayISO}
          onChange={(e) =>
            setSelectedDate(e.target.value)
          }
        />
      </div>

      {submitted ? (
        <div style={{ textAlign: "center" }}>
          <h2 style={{ color: "green" }}>
            ✅ Attendance Marked Successfully
          </h2>

          <button
            onClick={() => setPage("home")}
            style={{
              padding: "10px 20px",
              marginTop: "20px",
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
      ) : (
        <>
          <table
            border="1"
            style={{
              margin: "20px auto",
              width: "85%",
              borderCollapse: "collapse",
              background: "white"
            }}
          >
            <thead>
              <tr>
                <th>Roll No</th>
                <th>Name</th>
                <th>Present</th>
              </tr>
            </thead>

            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td>{student.id}</td>

                  <td>{student.name}</td>

                  <td>
                    <input
                      type="checkbox"
                      checked={
                        attendance[student.id] ||
                        false
                      }
                      onChange={() =>
                        handleCheckbox(student.id)
                      }
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div
            style={{
              textAlign: "center"
            }}
          >
            <button
              onClick={handleSubmit}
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
              Submit Attendance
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
        </>
      )}
    </div>
  );
}

export default Attendance;