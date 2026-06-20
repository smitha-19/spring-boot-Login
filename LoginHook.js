import React, { useState } from 'react'

export const LoginHook = () => {
  const [user, setUser] = useState("");
  const [pswd, setPswd] = useState("");

  const myuser = "Smitha";
  const myps = "12345";

  const handleclick = () => {
    if (user === myuser && pswd === myps) {
      alert("Login Success");
    } else {
      alert("Login Fail");
    }
  };

  return (
    <div
      style={{
        width: "300px",
        margin: "20px auto",
        padding: "20px",
        border: "1px solid #ccc",
        borderRadius: "8px"
      }}
    >
      <h2>Login</h2>

      <label>Username</label>
      <br />
      <input
        type="text"
        placeholder="Enter username"
        value={user}
        onChange={(e) => setUser(e.target.value)}
        style={{
          width: "80%",
          padding: "8px",
          marginTop: "5px",
        }}
      />

      <br /><br />

      <label>Password</label>
      <br />
      <input
        type="password"
        placeholder="Enter password"
        value={pswd}
        onChange={(e) => setPswd(e.target.value)}
        style={{
          width: "80%",
          padding:"8px",
          marginTop: "5px",
        }}
      />

      <br /><br />

      <button
        onClick={handleclick}
        style={{
          padding: "8px 20px",
          cursor: "pointer"
        }}
      >
        Login
      </button>
    </div>
  );
};