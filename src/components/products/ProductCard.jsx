import { Link } from "react-router-dom";
import { Heart, ShoppingBag } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { imageOf, money } from "../../utils/format";
export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  return <article className="product-card">
    <Link to={`/product/${product.id}`} className="product-image"><img src={imageOf(product)} alt={product.name} loading="lazy"/><span className="image-tag">NEW ARRIVAL</span></Link>
    <div className="product-info"><div><p className="product-category">{product.categoryName || "MAHADEV COLLECTION"}</p><Link to={`/product/${product.id}`} className="product-name">{product.name}</Link><strong>{money(product.price)}</strong></div><button className="quick-add" onClick={()=>addToCart(product)} aria-label="Add to bag"><ShoppingBag size={18}/></button></div>
  </article>;
}
