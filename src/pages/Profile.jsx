import React, { useContext } from "react";
import Header from "../components/Header";
import { AuthContext } from "../context/AuthContext";

export default function Profile(){
  const { user, logout } = useContext(AuthContext);

  return (
    <>
      <Header />
      <div className="container profile-page">
        <h2>Profile</h2>
        <p><strong>Name:</strong> {user?.name || "Guest"}</p>
        <p><strong>Email:</strong> {user?.email || "—"}</p>

        <div className="profile-sections">
          <button className="secondary">Address</button>
          <button className="secondary">Order History</button>
          <button className="secondary">Language</button>
          <button className="secondary">Notifications</button>
          <button className="secondary">Contact Us</button>
          <button className="danger" onClick={logout}>Logout</button>
        </div>
      </div>
    </>
  );
}
