import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { orderService } from "../services/orderService";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function Checkout() {
  const {user}=useAuth(); const {items,clearCart,total}=useCart(); const navigate=useNavigate();
  const [form,setForm]=useState({addressId:"",deliveryMethod:"HOME_DELIVERY",paymentMethod:"COD"});
  const [error,setError]=useState(""); const [loading,setLoading]=useState(false);
  const submit=async(e)=>{e.preventDefault();setError("");setLoading(true);try{await orderService.checkout(user.userId,{...form,addressId:Number(form.addressId)});clearCart();navigate("/orders");}catch(err){setError(err.response?.data?.message||"Checkout failed. Verify your saved address and backend API.");}finally{setLoading(false);}};
  if(!items.length) return <div className="empty-state"><h2>Your bag is empty</h2><button className="btn btn-dark" onClick={()=>navigate("/products")}>Shop now</button></div>;
  return <section className="checkout-page"><span className="eyebrow">ALMOST YOURS</span><h1>Checkout</h1><form className="checkout-card" onSubmit={submit}><label>Saved address ID<input type="number" min="1" required placeholder="Enter your saved address ID" value={form.addressId} onChange={e=>setForm({...form,addressId:e.target.value})}/><small>Use an address ID already saved in your account.</small></label><label>Delivery method<select value={form.deliveryMethod} onChange={e=>setForm({...form,deliveryMethod:e.target.value})}><option value="HOME_DELIVERY">Home delivery</option><option value="STORE_PICKUP">Store pickup</option></select></label><label>Payment method<select value={form.paymentMethod} onChange={e=>setForm({...form,paymentMethod:e.target.value})}><option value="COD">Cash on delivery</option><option value="ONLINE">Online payment</option></select></label><div className="checkout-total"><span>Order total</span><b>₹{total.toLocaleString("en-IN")}</b></div>{error&&<p className="form-error">{error}</p>}<button className="btn btn-dark full-btn" disabled={loading}>{loading?"Placing order...":"Place order"}</button></form></section>;
}
