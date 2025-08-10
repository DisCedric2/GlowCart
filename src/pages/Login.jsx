import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function Login() {
  const { login } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const nav = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    login({ name: "Demo User", email });
    nav("/home");
  };

  return (
    <div className="auth-container">
      <h2>Login</h2>
      <form onSubmit={submit}>
        <input type="email" placeholder="Email" required value={email} onChange={e=>setEmail(e.target.value)} />
        <input type="password" placeholder="Password" required value={password} onChange={e=>setPassword(e.target.value)} />
        <button className="primary" type="submit">Login</button>
      </form>
      <p>Don't have an account? <Link to="/register">Register Now</Link></p>
    </div>
  );
}
