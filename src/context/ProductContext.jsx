import React, { createContext, useState, useEffect } from "react";
import { api } from "../api/api";

export const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [allProducts, setAllProducts] = useState([]);
  const [products, setProducts] = useState([]); // filtered shown list
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const r = await api.get("/products?limit=100");
        const items = r.data.products || [];
        const keywords = [
          "lipstick","lip","mascara","cream","perfume","makeup","face",
          "skin","nail","eyeliner","soap","shampoo","conditioner","fragrance","beauty"
        ];
        const cosmetics = items.filter(p =>
          keywords.some(k => (p.title + " " + p.description).toLowerCase().includes(k))
        );
        const list = cosmetics.length ? cosmetics : items;
        setAllProducts(list);
        setProducts(list);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    if (!search) { setProducts(allProducts); return; }
    const q = search.toLowerCase();
    setProducts(
      allProducts.filter(p => p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q))
    );
  }, [search, allProducts]);

  const addToCart = (product) => {
    setCart(prev => {
      const exists = prev.find(x => x.id === product.id);
      if (exists) return prev.map(x => x.id === product.id ? { ...x, qty: x.qty + 1 } : x);
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const getById = (id) => allProducts.find(p => p.id === Number(id));

  return (
    <ProductContext.Provider value={{ products, loading, search, setSearch, addToCart, cart, getById }}>
      {children}
    </ProductContext.Provider>
  );
};
