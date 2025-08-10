import React, { useContext } from "react";
import Header from "../components/Header";
import ProductCard from "../components/ProductCard";
import { ProductContext } from "../context/ProductContext";

export default function Home() {
  const { products, loading, search, setSearch, addToCart } = useContext(ProductContext);

  return (
    <>
      <Header />
      <main className="container">
        <div className="search-row">
          <input placeholder="Search cosmetics (e.g. lipstick, mascara)..." value={search} onChange={e=>setSearch(e.target.value)} />
        </div>

        {loading ? <p>Loading products...</p> : (
          <div className="grid">
            {products.map(p => (
              <ProductCard key={p.id} product={p} onAdd={addToCart} />
            ))}
          </div>
        )}
      </main>
    </>
  );
}
