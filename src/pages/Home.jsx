import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Truck, ShieldCheck, RefreshCw } from "lucide-react";
import { productService } from "../services/productService";
import ProductCard from "../components/products/ProductCard";
import Loader from "../components/common/Loader";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { productService.getAll().then(r=>setProducts(Array.isArray(r.data)?r.data:r.data?.content||[])).catch(()=>setProducts([])).finally(()=>setLoading(false)); }, []);
  return <>
    <section className="hero">
      <div className="hero-copy"><span className="eyebrow">THE NEW EVERYDAY</span><h1>Style that feels<br/><em>like you.</em></h1><p>Thoughtfully picked fashion for every moment, every mood and everyone in the family.</p><Link className="btn btn-light" to="/products">Explore collection <ArrowRight size={17}/></Link><div className="hero-note">MEN · WOMEN · KIDS</div></div>
      <div className="hero-photo"><img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200" alt="Fashion collection"/></div>
      <div className="hero-index">01 / 03</div>
    </section>
    <section className="category-section"><div className="section-heading"><div><span className="eyebrow">FIND YOUR FIT</span><h2>Shop by category</h2></div><Link to="/products" className="text-link">View all <ArrowRight size={16}/></Link></div>
      <div className="category-grid">
        <Link to="/products?group=Men" className="category-tile men"><img src="https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=900" alt="Men's fashion"/><span>01 / MEN</span><h3>Everyday<br/>essentials</h3><b>SHOP MEN ↗</b></Link>
        <Link to="/products?group=Women" className="category-tile women"><img src="https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=900" alt="Women's fashion"/><span>02 / WOMEN</span><h3>Made to<br/>stand out</h3><b>SHOP WOMEN ↗</b></Link>
        <Link to="/products?group=Kids" className="category-tile kids"><img src="https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=900" alt="Kids fashion"/><span>03 / KIDS</span><h3>Little looks,<br/>big moments</h3><b>SHOP KIDS ↗</b></Link>
      </div>
    </section>
    <section className="products-section"><div className="section-heading"><div><span className="eyebrow">HANDPICKED FOR YOU</span><h2>Latest arrivals</h2></div><Link to="/products" className="text-link">Shop all products <ArrowRight size={16}/></Link></div>
      {loading ? <Loader/> : products.length ? <div className="product-grid">{products.slice(0,8).map(p=><ProductCard key={p.id} product={p}/>)}</div> : <div className="empty-state"><h3>Your next favourite is coming soon.</h3><p>New products will appear here once added by the store.</p></div>}
    </section>
    <section className="benefits"><div><Truck/><b>Local delivery</b><span>Convenient delivery options</span></div><div><ShieldCheck/><b>Secure shopping</b><span>Your details stay protected</span></div><div><RefreshCw/><b>Store assistance</b><span>Here to help you find your fit</span></div></section>
    <section className="visit-banner"><div><span className="eyebrow">COME SAY HELLO</span><h2>Good style is<br/>better in person.</h2><p>Visit Mahadev Garments and explore the collection up close.</p><Link to="/products" className="btn btn-dark">Explore online <ArrowRight size={17}/></Link></div><img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1100" alt="Clothing store"/></section>
  </>;
}
