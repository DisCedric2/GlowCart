import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { ProductContext } from "../context/ProductContext";

export default function Header() {
  const { cart } = useContext(ProductContext);
  const count = cart.reduce((s, c) => s + (c.qty || 0), 0);
  return (
    <header className="app-header">
      <Link to="/home" className="logo">GlowCart</Link>
      <nav>
        <Link to="/profile">Profile</Link>
        <Link to="/home">Shop</Link>
        <span className="cart">Bag ({count})</span>
      </nav>
    </header>
  );
}
