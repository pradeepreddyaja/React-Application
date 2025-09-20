import React, { useState } from "react";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch(`http://localhost:5000/users?email=${email}`);
    const users = await res.json();

    if (users.length === 0) {
      setMsg("User not found");
      return;
    }

    const token = Math.random().toString(36).slice(2);
    await fetch(`http://localhost:5000/users/${users[0].id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ resetToken: token }),
    });

    setMsg(`Reset link: http://localhost:3000/reset-password/${token}`);
  };

  return (
    <div className="container mt-5 d-flex justify-content-center">
      <div className="card p-4 shadow-lg" style={{ maxWidth: "400px", width: "100%" }}>
        <h2 className="text-center mb-4">Forgot Password</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <input
              type="email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>

          <button type="submit" className="btn btn-warning w-100">
            Send Reset Link
          </button>

        </form>

        {msg && <p className="mt-3 text-center text-info">{msg}</p>}
      </div>
    </div>
  );
};

export default ForgotPassword;
