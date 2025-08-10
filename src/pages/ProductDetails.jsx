import React, { useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ProductContext } from "../context/ProductContext";
import Header from "../components/Header";

export default function ProductDetails(){
  const { id } = useParams();
  const nav = useNavigate();
  const { getById, addToCart } = useContext(ProductContext);
  const p = getById(id);
  if (!p) return <div className="container"><p>Product not found.</p></div>;
  const img = p.images?.[0] || p.thumbnail || "";

  return (
    <>
      <Header />
      <div className="container product-page">
        <button onClick={()=>nav(-1)} className="secondary">Back</button>
        <div className="product-grid">
          <img src={img} alt={p.title} className="product-image" />
          <div>
            <h2>{p.title}</h2>
            <p className="price">₹{p.price}</p>
            <p>{p.description}</p>
            <p>Rating: {p.rating || "—"}</p>
            <button className="primary" onClick={()=>addToCart(p)}>Add to Bag</button>

            <section className="highlights">
              <h4>Highlights</h4>
              <ul>
                <li>Dimensions: —</li>
                <li>Warranty: No warranty</li>
                <li>Shipping: 3–7 business days</li>
              </ul>
            </section>

            <section className="reviews">
              <h4>Reviews (mock)</h4>
              <p>“Very good quality” — A.</p>
              <p>“Came quickly, love it” — S.</p>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}
