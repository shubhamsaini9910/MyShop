import { useEffect, useState } from "react";
import { useSearchParams, useParams } from "react-router-dom";
import { productService } from "../services/productService";
import ProductCard from "../components/products/ProductCard";
import Loader from "../components/common/Loader";

export default function Products() {
  const [params] = useSearchParams();
  const { categoryId } = useParams();
  const [products,setProducts] = useState([]);
  const [loading,setLoading] = useState(true);
  const [error,setError] = useState("");
  const search = params.get("search");
  const group = params.get("group");
  useEffect(() => {
    setLoading(true); setError("");
    const request = categoryId ? productService.getByCategory(categoryId) : search ? productService.search(search) : productService.getAll();
    request.then(r=>setProducts(Array.isArray(r.data)?r.data:r.data?.content||[])).catch(()=>setError("Could not load products. Check that your backend is running.")).finally(()=>setLoading(false));
  }, [categoryId,search,group]);
  const visible = group ? products.filter(p=>(p.categoryName||"").toLowerCase().includes(group.toLowerCase())) : products;
  return <section className="listing-page"><div className="listing-head"><div><span className="eyebrow">MAHADEV COLLECTION</span><h1>{search ? `Search: ${search}` : group ? `${group} collection` : "All products"}</h1><p>Find something you will love wearing.</p></div><span className="result-count">{visible.length} ITEMS</span></div>
    {loading ? <Loader/> : error ? <div className="error-state">{error}</div> : visible.length ? <div className="product-grid">{visible.map(p=><ProductCard key={p.id} product={p}/>)}</div> : <div className="empty-state"><h3>No products found</h3><p>Try another search or browse all products.</p></div>}
  </section>;
}
