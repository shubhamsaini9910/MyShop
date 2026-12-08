import { useEffect, useState } from "react";
import { productService } from "../services/productService";
import { categoryService } from "../services/categoryService";
import { money } from "../utils/format";

const initial={name:"",description:"",price:"",categoryId:"",imageUrl:""};
export default function Admin() {
  const [products,setProducts]=useState([]); const [categories,setCategories]=useState([]);
  const [form,setForm]=useState(initial); const [message,setMessage]=useState(""); const [busy,setBusy]=useState(false);
  const load=()=>{productService.getAll().then(r=>setProducts(Array.isArray(r.data)?r.data:r.data?.content||[]));categoryService.getAll().then(r=>setCategories(Array.isArray(r.data)?r.data:[]));};
  useEffect(()=>{load();},[]);
  const submit=async(e)=>{e.preventDefault();setBusy(true);setMessage("");try{await productService.create({...form,price:Number(form.price),categoryId:Number(form.categoryId)});setForm(initial);setMessage("Product added successfully.");load();}catch(err){setMessage(err.response?.data?.message||"Could not add product. Check the product request DTO.");}finally{setBusy(false);}};
  const remove=async(id)=>{if(!window.confirm("Delete this product?"))return;try{await productService.remove(id);load();}catch{setMessage("Could not delete product.");}};
  return <section className="admin-page"><span className="eyebrow">STORE MANAGEMENT</span><h1>Admin dashboard</h1><div className="admin-layout"><form className="admin-form" onSubmit={submit}><h3>Add a product</h3><label>Product name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></label><label>Description<textarea value={form.description} onChange={e=>setForm({...form,description:e.target.value})}/></label><label>Price (₹)<input type="number" min="0" required value={form.price} onChange={e=>setForm({...form,price:e.target.value})}/></label><label>Category<select required value={form.categoryId} onChange={e=>setForm({...form,categoryId:e.target.value})}><option value="">Choose category</option>{categories.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select></label><label>Image URL<input value={form.imageUrl} onChange={e=>setForm({...form,imageUrl:e.target.value})} placeholder="https://..."/></label>{message&&<p className="form-message">{message}</p>}<button className="btn btn-dark full-btn" disabled={busy}>{busy?"Saving...":"Add product"}</button></form><div className="admin-products"><h3>Products ({products.length})</h3>{products.map(p=><div className="admin-product" key={p.id}><div><b>{p.name}</b><span>{money(p.price)}</span></div><button onClick={()=>remove(p.id)}>Delete</button></div>)}</div></div></section>;
}
