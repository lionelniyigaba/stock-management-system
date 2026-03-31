import React, { useState } from "react";
import "./LoginForm.css";

const LoginForm = () => {
  const [credentials, setCredentials] = useState({ name: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredentials({ ...credentials, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, password } = credentials;

    if (!name || !password) {
      setError("Please fill in both fields!");
      return;
    }

    setError("");
    console.log("Login submitted:", credentials);
    // handle login logic here (API call etc.)
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Login</h2>
        {error && <p className="error">{error}</p>}

        <label htmlFor="name">Name</label>
        <input
          type="text"
          id="name"
          name="name"
          value={credentials.name}
          onChange={handleChange}
          placeholder="Enter your name"
        />

        <label htmlFor="password">Password</label>
        <input
          type="password"
          id="password"
          name="password"
          value={credentials.password}
          onChange={handleChange}
          placeholder="Enter your password"
        />

        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default LoginForm;