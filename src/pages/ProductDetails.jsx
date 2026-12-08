import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ShoppingBag, ArrowLeft } from "lucide-react";
import { productService } from "../services/productService";
import { useCart } from "../context/CartContext";
import { imageOf, money } from "../utils/format";
import Loader from "../components/common/Loader";

export default function ProductDetails() {
  const { id } = useParams();
  const [product,setProduct] = useState(null);
  const [loading,setLoading] = useState(true);
  const [selectedImage,setSelectedImage] = useState("");
  const [size,setSize] = useState("");
  const [color,setColor] = useState("");
  const { addToCart } = useCart();
  useEffect(()=>{ productService.getById(id).then(r=>{setProduct(r.data);setSelectedImage(r.data.imageUrls?.[0]||r.data.imageUrl||"");}).finally(()=>setLoading(false)); },[id]);
  if(loading) return <Loader/>;
  if(!product) return <div className="empty-state"><h2>Product not found</h2><Link to="/products">Back to shop</Link></div>;
  const variants = product.variants || [];
  const sizes = [...new Set(variants.map(v=>v.size).filter(Boolean))];
  const colors = [...new Set(variants.map(v=>v.color).filter(Boolean))];
  const chosenVariant = variants.find(v=>(!size||v.size===size)&&(!color||v.color===color));
  const images = product.imageUrls?.length ? product.imageUrls : [imageOf(product)];
  return <section className="detail-page"><Link to="/products" className="back-link"><ArrowLeft size={16}/> Back to collection</Link><div className="detail-layout"><div className="detail-gallery"><div className="detail-main-image"><img src={selectedImage||images[0]} alt={product.name}/></div><div className="thumb-row">{images.map((img,i)=><button key={i} className={selectedImage===img?"active":""} onClick={()=>setSelectedImage(img)}><img src={img} alt={`${product.name} ${i+1}`}/></button>)}</div></div>
    <div className="detail-info"><span className="eyebrow">{product.categoryName||"MAHADEV COLLECTION"}</span><h1>{product.name}</h1><strong className="detail-price">{money(product.price)}</strong><p>{product.description||"A thoughtfully selected piece from Mahadev Garments."}</p>
      {sizes.length>0&&<div className="option-group"><b>SELECT SIZE</b><div className="option-row">{sizes.map(s=><button key={s} className={size===s?"selected":""} onClick={()=>setSize(s)}>{s}</button>)}</div></div>}
      {colors.length>0&&<div className="option-group"><b>SELECT COLOUR</b><div className="option-row">{colors.map(c=><button key={c} className={color===c?"selected":""} onClick={()=>setColor(c)}>{c}</button>)}</div></div>}
      <button className="btn btn-dark add-cart-btn" disabled={variants.length>0&&!chosenVariant} onClick={()=>addToCart(product,chosenVariant)}><ShoppingBag size={18}/> Add to bag</button><div className="detail-points"><span>✓ Quality checked</span><span>✓ Local store support</span><span>✓ Easy assistance</span></div>
    </div></div></section>;
}
