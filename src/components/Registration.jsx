import React from "react";
import "../styles/Registration.css";

const Registration = () => {
  return (
    <div className="register-container">

      {/* Snowflakes */}
      <div className="snowflake">❄</div>
      <div className="snowflake">❄</div>
      <div className="snowflake">❄</div>
      <div className="snowflake">❄</div>
      <div className="snowflake">❄</div>
      <div className="snowflake">❄</div>
      <div className="snowflake">❄</div>
      <div className="snowflake">❄</div>

      {/* Registration Card */}
      <div className="register-box">
        <h2>Create Account</h2>

        <form>
          <input
            type="text"
            placeholder="Enter Full Name"
            required
          />

          <input
            type="email"
            placeholder="Enter Email"
            required
          />

          <input
            type="password"
            placeholder="Create Password"
            required
          />

          <input
            type="password"
            placeholder="Confirm Password"
            required
          />

          <button type="submit">Register</button>
        </form>

        <p className="login-link">
          Already have an account? <span>Login</span>
        </p>
      </div>
    </div>
  );
};

export default Registration;