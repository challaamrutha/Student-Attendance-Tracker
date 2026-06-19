import React, { useState, useEffect } from "react";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

import Attendance from "./Attendance";
import Reports from "./Reports";
import Alerts from "./Alerts";
import ExportPage from "./Export";

function App() {
  const [page, setPage] = useState("home");
  const [user, setUser] = useState(null);
  const [registeredUser, setRegisteredUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("registeredUser");

    if (savedUser) {
      setRegisteredUser(JSON.parse(savedUser));
    }
  }, []);

  return (
    <>
      {page === "home" && (
        <Home
          setPage={setPage}
          user={user}
          setUser={setUser}
        />
      )}

      {page === "login" && (
        <Login
          setPage={setPage}
          setUser={setUser}
          registeredUser={registeredUser}
        />
      )}

      {page === "signup" && (
        <Signup
          setPage={setPage}
          setUser={setUser}
          setRegisteredUser={setRegisteredUser}
        />
      )}

      {page === "attendance" && (
        <Attendance setPage={setPage} />
      )}

      {page === "reports" && (
        <Reports setPage={setPage} />
      )}

      {page === "alerts" && (
        <Alerts setPage={setPage} />
      )}

      {page === "export" && (
        <ExportPage setPage={setPage} />
      )}
    </>
  );
}

export default App;