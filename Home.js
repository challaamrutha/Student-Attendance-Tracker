import React from "react";

const cardStyle = {
  background: "white",
  padding: "25px",
  borderRadius: "16px",
  width: "250px",
  height: "90px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "24px",
  fontWeight: "bold",
  color: "#1a1a6e",
  cursor: "pointer",
  boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
  transition: "0.3s"
};

function Home({ setPage, user, setUser }) {
  const handleProtectedClick = (page) => {
    if (!user) {
      alert("Please login first");
      return;
    }

    setPage(page);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#eef1fb",
        padding: "40px"
      }}
    >
      {/* Navbar */}

      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          gap: "15px"
        }}
      >
        {!user && (
          <>
            <button
              onClick={() => setPage("login")}
              style={{
                padding: "10px 20px",
                background: "#1a1a6e",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer"
              }}
            >
              Login
            </button>

            <button
              onClick={() => setPage("signup")}
              style={{
                padding: "10px 20px",
                background: "#28a745",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer"
              }}
            >
              Sign Up
            </button>
          </>
        )}
      </div>

      {/* Title */}

      <div style={{ textAlign: "center", marginTop: "20px" }}>
        <h1
          style={{
            color: "#1a1a6e",
            fontSize: "60px",
            marginBottom: "10px"
          }}
        >
          🎓 Student Attendance Tracker
        </h1>

        <p
          style={{
            color: "#666",
            fontSize: "22px"
          }}
        >
          KL University — Section 7
        </p>

        <p
          style={{
            fontSize: "18px",
            color: "#444"
          }}
        >
          A centralized platform to mark, track and manage student attendance
          efficiently.
        </p>
      </div>

      {/* Logged User Card */}

      {user && (
        <div
          style={{
            background: "white",
            width: "500px",
            margin: "40px auto",
            padding: "30px",
            borderRadius: "18px",
            textAlign: "center",
            boxShadow: "0 4px 15px rgba(0,0,0,0.15)"
          }}
        >
          <h2>👋 Welcome, {user.name}</h2>

          <p>{user.email}</p>

          <button
            onClick={() => setUser(null)}
            style={{
              background: "#dc3545",
              color: "white",
              border: "none",
              padding: "12px 25px",
              borderRadius: "8px",
              cursor: "pointer"
            }}
          >
            Logout
          </button>
        </div>
      )}

      {/* Cards */}

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "30px",
          flexWrap: "wrap",
          marginTop: "80px"
        }}
      >
        <div
          style={cardStyle}
          onClick={() => handleProtectedClick("attendance")}
        >
          📋 Mark Attendance
        </div>

        <div
          style={cardStyle}
          onClick={() => handleProtectedClick("reports")}
        >
          📊 View Reports
        </div>

        <div
          style={cardStyle}
          onClick={() => handleProtectedClick("alerts")}
        >
          🔔 Attendance Alerts
        </div>

        <div
          style={cardStyle}
          onClick={() => handleProtectedClick("export")}
        >
          📁 Export CSV
        </div>
      </div>
    </div>
  );
}

export default Home;