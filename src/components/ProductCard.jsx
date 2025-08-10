import React from "react";
import { useNavigate } from "react-router-dom";

export default function ProductCard({ product, onAdd }) {
  const nav = useNavigate();
  const img = product.thumbnail || (product.images && product.images[0]) || "";

  return (
    <div className="card" onClick={() => nav(`/product/${product.id}`)}>
      <div className="card-img-wrap">
        <img src={img} alt={product.title} />
      </div>
      <div className="card-body">
        <h3>{product.title}</h3>
        <p className="price">₹{product.price}</p>
        <button
          className="add-btn"
          onClick={(e) => {
            e.stopPropagation();
            onAdd(product);
          }}
        >
          Add to Bag
        </button>
      </div>
    </div>
  );
}
