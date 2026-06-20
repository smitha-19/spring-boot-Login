import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { LoginHook } from './LoginHook';
import Signin from './Signin';

const LoginRoute = () => {
  return (
    <BrowserRouter>
      <div
        style={{
          textAlign: "center",
          marginTop: "100px",
          padding: "30px",
          width: "400px",
          margin: "100px auto",
          border: "1px solid #ddd",
          borderRadius: "10px",
         // boxShadow: "0 2px 8px rgba(0,0,0,0.2)"
        }}
      >
        <h1 style={{ color: "#2c3e50" }}>User Portal</h1>

        <nav style={{ marginBottom: "20px" }}>
          <Link
            to="/login"
            style={{ textDecoration: "none", color: "blue", marginRight: "20px" }}
          >
            Login
          </Link>

          <Link
            to="/signin"
            style={{ textDecoration: "none", color: "green" }}
          >
            Signin
          </Link>
        </nav>

        <Routes>
          <Route path="/login" element={<LoginHook />} />
          <Route path="/signin" element={<Signin />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default LoginRoute;