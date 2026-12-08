import { createContext, useContext, useMemo, useState } from "react";
const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem("mahadev_cart") || "[]"); } catch { return []; }
  });
  const save = (next) => {
    setItems(next);
    localStorage.setItem("mahadev_cart", JSON.stringify(next));
  };
  const addToCart = (product, variant = null) => {
    const key = `${product.id}-${variant?.id || "default"}`;
    const found = items.find((item) => item.key === key);
    if (found) save(items.map((item) => item.key === key ? { ...item, quantity: item.quantity + 1 } : item));
    else save([...items, { key, product, variant, quantity: 1 }]);
  };
  const changeQuantity = (key, quantity) => {
    if (quantity < 1) return removeItem(key);
    save(items.map((item) => item.key === key ? { ...item, quantity } : item));
  };
  const removeItem = (key) => save(items.filter((item) => item.key !== key));
  const clearCart = () => save([]);
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const total = items.reduce((sum, item) => sum + Number(item.product.price || 0) * item.quantity, 0);
  const value = useMemo(() => ({ items, addToCart, changeQuantity, removeItem, clearCart, count, total }), [items, count, total]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
export const useCart = () => useContext(CartContext);
