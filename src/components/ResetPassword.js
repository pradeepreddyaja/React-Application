import React, { useState } from 'react'
import { useParams } from 'react-router-dom';

const ResetPassword = () => {
    const {token} = useParams();
    const [password,setPassword] = useState("");
    const [confirmPassword,setconfirmPassword] = useState("");
    const [msg, setMsg] = useState("");

    const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch(`http://localhost:5000/users?resetToken=${token}`);
    const users = await res.json();

    if (users.length === 0) {
      setMsg("Invalid or expired token");
      return;
    }

    await fetch(`http://localhost:5000/users/${users[0].id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password, resetToken: "" }),
    });

    setMsg("Password reset successful!");
  };


  return (
    <div>
      <h1>Forgot Password</h1>
      <form onSubmit={handleSubmit}>
        <input type='password' placeholder='New Password' value={password} onClick={(e)=>setPassword(e.target.value)} required/>
        <input type='password' placeholder='Confirm Password' value={confirmPassword} onClick={(e)=>setconfirmPassword(e.target.value)} required/>
        <button type='submit'>Reset</button>
      </form>
      {msg && <p>{msg}</p>}
    </div>
  )
}

export default ResetPassword
