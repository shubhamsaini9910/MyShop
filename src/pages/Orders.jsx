import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { orderService } from "../services/orderService";
import { useAuth } from "../context/AuthContext";
import { money } from "../utils/format";
import Loader from "../components/common/Loader";

export default function Orders() {
  const {user}=useAuth(); const [orders,setOrders]=useState([]); const [loading,setLoading]=useState(true); const [error,setError]=useState("");
  useEffect(()=>{orderService.getByUser(user.userId).then(r=>setOrders(Array.isArray(r.data)?r.data:r.data?.content||[])).catch(()=>setError("Could not load your orders.")).finally(()=>setLoading(false));},[user.userId]);
  return <section className="listing-page"><span className="eyebrow">YOUR MAHADEV ACCOUNT</span><h1>My orders</h1>{loading?<Loader/>:error?<p className="form-error">{error}</p>:orders.length?<div className="orders-list">{orders.map(o=><article className="order-card" key={o.id}><div><b>Order #{o.id}</b><span>{o.status||"Order placed"}</span></div><strong>{money(o.totalAmount||o.total)}</strong></article>)}</div>:<div className="empty-state"><h3>No orders yet</h3><Link to="/products">Start shopping</Link></div>}</section>;
}
