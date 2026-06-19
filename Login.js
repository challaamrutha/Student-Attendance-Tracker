import React, { useState } from "react";

function Login({ setPage, setUser, registeredUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (!registeredUser) {
      alert("No account found. Please sign up first.");
      return;
    }

    if (
      email === registeredUser.email &&
      password === registeredUser.password
    ) {
      setUser({
        name: registeredUser.name,
        email: registeredUser.email
      });

      alert("Login Successful!");
      setPage("home");
    } else {
      alert("Invalid Email or Password");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#eef1fb",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
      }}
    >
      <div
        style={{
          background: "white",
          padding: "40px",
          borderRadius: "15px",
          width: "400px",
          textAlign: "center",
          boxShadow: "0 4px 12px rgba(0,0,0,0.15)"
        }}
      >
        <h2 style={{ color: "#1a1a6e" }}>🔐 Login</h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "15px",
            borderRadius: "8px",
            border: "1px solid #ccc"
          }}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "20px",
            borderRadius: "8px",
            border: "1px solid #ccc"
          }}
        />

        <button
          onClick={handleLogin}
          style={{
            width: "100%",
            padding: "12px",
            background: "#1a1a6e",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer"
          }}
        >
          Login
        </button>

        <br />
        <br />

        <button
          onClick={() => setPage("home")}
          style={{
            width: "100%",
            padding: "12px",
            background: "#6c757d",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer"
          }}
        >
          🏠 Back to Home
        </button>

        <p style={{ marginTop: "20px" }}>
          Don't have an account?{" "}
          <span
            style={{
              color: "#1a1a6e",
              cursor: "pointer",
              fontWeight: "bold"
            }}
            onClick={() => setPage("signup")}
          >
            Sign Up
          </span>
        </p>
      </div>
    </div>
  );
}

export default Login;