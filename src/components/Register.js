import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';

const Register = () => {
    const [email, setEmail]= useState("");
    const [password, setPassword]= useState("");
    const [msg, setMsg] = useState("");
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();

        const res = await fetch(`http://localhost:5000/users?email=${email}`);
        const users = await res.json();

        if (users.length>0) {
            setMsg("Email already registered");
            return;
        }
        await fetch("http://localhost:5000/users",{
            method: "POST",
            headers: {"Content-Type":"application/json"},
            body: JSON.stringify({email,password,resetToken:""})
        })

        setMsg("Registoration successful! Please Login");
        setTimeout(()=> navigate("/login"),1000);
    
    };

  return (
    <div className="container mt-5 d-flex justify-content-center">
      <div className="card p-4 shadow-lg" style={{ maxWidth: "400px", width: "100%" }}>
        <h2 className="text-center mb-4">Register</h2>
        <form onSubmit={handleRegister}>
          <div className="mb-3">
            <input type="email" className="form-control" placeholder="Enter Email" value={email}
              onChange={(e) => setEmail(e.target.value)} required />
          </div>

          <div className="mb-3">
            <input type="password" className="form-control" placeholder="Enter Password" value={password}
              onChange={(e) => setPassword(e.target.value)} required/>
          </div>

          <button type="submit" className="btn btn-success w-100"> Register</button>

          <div className="text-center mt-3">
            <Link to="/login" className="text-decoration-none" onClick={() => navigate("/login")}>Already have an account? Login </Link>
          </div>
        </form>

        {msg && <p className="mt-3 text-center text-info">{msg}</p>}
      </div>
    </div>
  )
}

export default Register
